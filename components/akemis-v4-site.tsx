'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Script from 'next/script'
import { ROI_MAGNET_COPY, V4_DICT, type ProcessStepCopy, type V4Locale } from '@/lib/v4-i18n'
import { VERTICAL_CHROME, type VerticalSlug } from '@/lib/v4-verticals'
import { PLAYBOOKS_BUNDLE } from '@/lib/v5-playbooks'
import {
  canTrackCookielessPageview,
  CONSENT_CHANGE_EVENT,
  hasAnalyticsConsent,
} from '@/lib/consent'
import { AkemisFieldProof } from './akemis-field-proof'
import { AkemisFooter } from './akemis-footer'
import { AkemisPrivacyBanner } from './akemis-privacy-banner'

const CASE_CARD_SLUGS: VerticalSlug[] = ['ai-quoting', 'saas-replacement', 'finance-ai-workflows']

interface UtmAttribution {
  utmSource?: string
  utmMedium?: string
  utmCampaign?: string
  utmContent?: string
  landingPath?: string
}

const UTM_STORAGE_KEY = 'akemis_utm_attribution_v1'
const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL || ''

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

interface HarbourController {
  triggerScenario: (hex?: number) => void
  setPaused?: (paused: boolean) => void
  dispose?: () => void
}

interface ProcessController {
  setStep: (idx: number) => void
  updateLocale: (steps: ProcessStepCopy[]) => void
  getActiveIndex?: () => number
  next: () => void
  prev: () => void
  setPaused?: (paused: boolean) => void
  dispose?: () => void
}

interface Akemis3DWindow extends Window {
  THREE?: unknown
  AkemisSignature3D?: {
    initHarbourFlow3D: (canvasId: string) => HarbourController
    initDeliveryProcess3D: (
      canvasId: string,
      overlayId: string,
      connectorId: string,
      onStepChange?: (step: ProcessStepCopy & { index: number }) => void
    ) => ProcessController
  }
}

interface ChatMessage {
  role: 'user' | 'bot'
  text: string
  at: string
}

const SCENARIO_COLORS: Record<'devis' | 'saas' | 'finance', number> = {
  devis: 0x2554e8,
  saas: 0x121c42,
  finance: 0xc8643c,
}

const LANG_OPTIONS: Array<{ value: V4Locale; label: string }> = [
  { value: 'en', label: 'EN · English' },
  { value: 'fr', label: 'FR · Français' },
  { value: 'es', label: 'ES · Español' },
  { value: 'de', label: 'DE · Deutsch' },
  { value: 'zh-Hans', label: '简中 · 简体中文' },
  { value: 'zh-Hant', label: '繁中 · 繁體中文' },
]

export function AkemisV4Site({
  lang,
  initialSection,
}: {
  lang: V4Locale
  initialSection?: string
}) {
  const router = useRouter()
  const t = V4_DICT[lang]
  const playbooksCopy = PLAYBOOKS_BUNDLE[lang]

  // Hero scenario switcher
  const [scenario, setScenario] = useState<'devis' | 'saas' | 'finance'>('devis')

  // 5-Step 3D process
  const [activeStepIdx, setActiveStepIdx] = useState(0)
  const activeStep = t.steps[activeStepIdx] ?? t.steps[0]

  // ROI Calculator state
  const [users, setUsers] = useState(30)
  const [seatCost, setSeatCost] = useState(95)
  const [hoursSaved, setHoursSaved] = useState(15)
  const [roiMagnetOpen, setRoiMagnetOpen] = useState(false)
  const [roiEmail, setRoiEmail] = useState('')
  const [roiCompany, setRoiCompany] = useState('')
  const [roiSending, setRoiSending] = useState(false)
  const [roiSent, setRoiSent] = useState(false)
  const roiMagnet = ROI_MAGNET_COPY[lang]
  const utmRef = useRef<UtmAttribution>({})

  // Contact form state
  const [topicIdx, setTopicIdx] = useState(() => (initialSection === 'freelancers' ? 3 : 0))
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [horizonIdx, setHorizonIdx] = useState(1)
  const [message, setMessage] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitState, setSubmitState] = useState<{
    status: 'idle' | 'delivered' | 'fallback' | 'error'
    mailtoHref?: string
  }>({ status: 'idle' })

  // Agentic Scoping Assistant (<dialog>) state
  const dialogRef = useRef<HTMLDialogElement | null>(null)
  const scBodyRef = useRef<HTMLDivElement | null>(null)
  const nameInputRef = useRef<HTMLInputElement | null>(null)
  const [chatTopicId, setChatTopicId] = useState<string | null>(null)
  const [chatTopicLabel, setChatTopicLabel] = useState<string | null>(null)
  const [chatSizeLabel, setChatSizeLabel] = useState<string | null>(null)
  const [chatFreeNote, setChatFreeNote] = useState('')
  const [chatInput, setChatInput] = useState('')
  const [chatTranscript, setChatTranscript] = useState<ChatMessage[]>([])
  const conversationIdRef = useRef<string>('')

  // 3D engine refs & readiness
  const [scriptsTick, setScriptsTick] = useState(0)
  const harbourRef = useRef<HarbourController | null>(null)
  const processRef = useRef<ProcessController | null>(null)
  const trackedRef = useRef({ pageview: false, engage3d: false, engageRoi: false })

  const sendTrack = useCallback(
    (eventType: string, detail?: string) => {
      if (typeof window === 'undefined') return
      const fullConsent = hasAnalyticsConsent()
      if (eventType === 'pageview') {
        if (!canTrackCookielessPageview()) return
      } else if (!fullConsent) {
        return
      }
      const utm = fullConsent ? utmRef.current : {}
      fetch('/api/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventType,
          lang,
          path: window.location.pathname,
          referrer: document.referrer || undefined,
          detail: fullConsent ? detail : undefined,
          ...(utm.utmSource ? { utmSource: utm.utmSource } : {}),
          ...(utm.utmMedium ? { utmMedium: utm.utmMedium } : {}),
          ...(utm.utmCampaign ? { utmCampaign: utm.utmCampaign } : {}),
          ...(utm.utmContent ? { utmContent: utm.utmContent } : {}),
        }),
        keepalive: true,
      }).catch(() => {})
    },
    [lang]
  )

  const syncConversation = useCallback(
    (messages: ChatMessage[]) => {
      if (!messages.length || typeof window === 'undefined') return
      if (!conversationIdRef.current) {
        conversationIdRef.current = `conv_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
      }
      fetch('/api/conversations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          externalId: conversationIdRef.current,
          lang,
          referrer: document.referrer || undefined,
          messages,
        }),
      }).catch(() => {})
    },
    [lang]
  )

  // Capture UTM attribution (only persisted when analytics consent is granted), track pageview, & handle legacy routing
  useEffect(() => {
    const syncUtmAndPageview = () => {
      if (typeof window === 'undefined') return
      const allowed = hasAnalyticsConsent()
      if (allowed) {
        try {
          const params = new URLSearchParams(window.location.search)
          const storedRaw = window.sessionStorage.getItem(UTM_STORAGE_KEY)
          const stored: UtmAttribution = storedRaw ? JSON.parse(storedRaw) : {}
          const fromUrl: UtmAttribution = {
            utmSource: params.get('utm_source')?.trim() || undefined,
            utmMedium: params.get('utm_medium')?.trim() || undefined,
            utmCampaign: params.get('utm_campaign')?.trim() || undefined,
            utmContent: params.get('utm_content')?.trim() || undefined,
          }
          const merged: UtmAttribution = {
            utmSource: fromUrl.utmSource || stored.utmSource,
            utmMedium: fromUrl.utmMedium || stored.utmMedium,
            utmCampaign: fromUrl.utmCampaign || stored.utmCampaign,
            utmContent: fromUrl.utmContent || stored.utmContent,
            landingPath:
              stored.landingPath || `${window.location.pathname}${window.location.hash || ''}`,
          }
          utmRef.current = merged
          window.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(merged))
        } catch {
          // ignore storage errors
        }
      } else {
        utmRef.current = {}
      }

      if (!trackedRef.current.pageview && canTrackCookielessPageview()) {
        trackedRef.current.pageview = true
        sendTrack('pageview')
      }
    }

    if (!conversationIdRef.current) {
      conversationIdRef.current = `conv_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
    }
    syncUtmAndPageview()
    window.addEventListener(CONSENT_CHANGE_EVENT, syncUtmAndPageview)
    if (initialSection) {
      const targetMap: Record<string, string> = {
        contact: 'contact',
        freelancers: 'contact',
        'saas-replacement': 'roi',
        ai: 'cas-usage',
        consulting: 'processus',
        about: 'comparatif',
      }
      const targetId = targetMap[initialSection]
      if (targetId) {
        const el = document.getElementById(targetId)
        if (el) {
          setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 150)
        }
      }
    }
    return () => window.removeEventListener(CONSENT_CHANGE_EVENT, syncUtmAndPageview)
  }, [initialSection, sendTrack])

  // Initialize Three.js scenes once scripts are available
  useEffect(() => {
    const win = window as Akemis3DWindow
    if (!win.THREE || !win.AkemisSignature3D) return

    const harbour = win.AkemisSignature3D.initHarbourFlow3D('hero-canvas')
    harbourRef.current = harbour

    const proc = win.AkemisSignature3D.initDeliveryProcess3D(
      'process-canvas',
      'process-overlay',
      'process-connector',
      (st) => {
        setActiveStepIdx(st.index)
        if (st.index > 0 && !trackedRef.current.engage3d) {
          trackedRef.current.engage3d = true
          sendTrack('engage_3d', st.short)
        }
      }
    )
    proc.updateLocale(t.steps)
    processRef.current = proc

    return () => {
      harbour.dispose?.()
      proc.dispose?.()
      harbourRef.current = null
      processRef.current = null
    }
  }, [scriptsTick, sendTrack, t.steps])

  // Keep dialog scroll pinned to bottom when messages arrive
  useEffect(() => {
    if (scBodyRef.current) {
      scBodyRef.current.scrollTop = scBodyRef.current.scrollHeight
    }
  }, [chatTopicLabel, chatSizeLabel, chatTranscript.length])

  // ROI calculations
  const roi = useMemo(() => {
    const numLoc = lang.startsWith('zh')
      ? 'en-US'
      : lang === 'fr'
        ? 'fr-FR'
        : lang === 'de'
          ? 'de-DE'
          : lang === 'es'
            ? 'es-ES'
            : 'en-US'
    const fmt = new Intl.NumberFormat(numLoc)
    const saasMonthly = users * seatCost
    const saas3y = saasMonthly * 36
    const akBuild = 23000
    const ak3y = akBuild + 350 * 36
    const net = Math.max(0, saas3y - ak3y)
    const payback = Math.max(3, Math.round(akBuild / Math.max(1, saasMonthly - 350)))
    const maxV = Math.max(saas3y, ak3y)

    return {
      saas3y,
      ak3y,
      net,
      saas3yFmt: `€${fmt.format(saas3y)}`,
      ak3yFmt: `€${fmt.format(ak3y)}`,
      saasPct: Math.round((saas3y / maxV) * 100),
      akPct: Math.round((ak3y / maxV) * 100),
      saveLabel: net > 0 ? `+ €${fmt.format(net)}` : t.roiUnits.timeRoi,
      paybackLabel: payback <= 36 ? `${payback} ${t.roiUnits.months}` : t.roiUnits.viaAi,
      hoursYearFmt: fmt.format(hoursSaved * 48),
    }
  }, [hoursSaved, lang, seatCost, t.roiUnits.months, t.roiUnits.timeRoi, t.roiUnits.viaAi, users])

  const handleLanguageChange = (nextLang: V4Locale) => {
    try {
      window.localStorage.setItem('akemis_lang', nextLang)
      document.cookie = `akemis_lang=${nextLang}; path=/; max-age=31536000; samesite=lax`
    } catch {
      // ignore storage errors
    }
    router.push(`/${nextLang}`)
  }

  const handleScenarioClick = (key: 'devis' | 'saas' | 'finance') => {
    setScenario(key)
    harbourRef.current?.triggerScenario(SCENARIO_COLORS[key])
  }

  const handleStepPrev = () => {
    if (processRef.current) {
      processRef.current.prev()
    } else {
      setActiveStepIdx((i) => (i - 1 + t.steps.length) % t.steps.length)
    }
    if (!trackedRef.current.engage3d) {
      trackedRef.current.engage3d = true
      sendTrack('engage_3d')
    }
  }

  const handleStepNext = () => {
    if (processRef.current) {
      processRef.current.next()
    } else {
      setActiveStepIdx((i) => (i + 1) % t.steps.length)
    }
    if (!trackedRef.current.engage3d) {
      trackedRef.current.engage3d = true
      sendTrack('engage_3d')
    }
  }

  const markRoiEngaged = (nextUsers = users, nextSeat = seatCost, nextHours = hoursSaved) => {
    if (!trackedRef.current.engageRoi) {
      trackedRef.current.engageRoi = true
      const net3y = Math.max(0, nextUsers * nextSeat * 36 - (23000 + 350 * 36))
      sendTrack('engage_roi', `users=${nextUsers};seat=${nextSeat};hours=${nextHours};net3y=${net3y}`)
    }
  }

  const openPrintableRoiCase = () => {
    if (typeof window === 'undefined') return
    const org = roiCompany.trim() || 'Executive Summary'
    const docHtml = `<!doctype html><html lang="${escapeHtml(lang)}"><head><meta charset="utf-8"/><title>${escapeHtml(roiMagnet.docTitle)}</title><style>body{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;color:#0f172a;max-width:760px;margin:40px auto;padding:0 24px;line-height:1.55}header{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #121c42;padding-bottom:16px;margin-bottom:24px}h1{font-size:22px;color:#121c42;margin:0}small{color:#64748b}.grid{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:20px 0}.card{border:1px solid #e2e8f0;border-radius:12px;padding:16px;background:#faf9f6}.big{font-size:28px;font-weight:800;color:#115e43;margin-top:4px}.bar{background:#f1f5f9;border-radius:8px;padding:12px 16px;margin-bottom:10px;display:flex;justify-content:space-between}footer{margin-top:32px;padding-top:16px;border-top:1px solid #e2e8f0;font-size:12px;color:#64748b;display:flex;justify-content:space-between}@media print{.noprint{display:none}}</style></head><body><header><div><small>AKEMIS LIMITED · SINCE 2003</small><h1>${escapeHtml(roiMagnet.docTitle)}</h1></div><button class="noprint" onclick="window.print()" style="background:#121c42;color:#fff;border:0;padding:10px 16px;border-radius:8px;font-weight:700;cursor:pointer">Print / Save PDF</button></header><p><strong>Prepared for:</strong> ${escapeHtml(org)} (${escapeHtml(roiEmail.trim() || 'Internal review')}) · <strong>Date:</strong> ${new Date().toISOString().slice(0, 10)}</p><div class="grid"><div class="card"><small>${escapeHtml(t.roiNetLabel)}</small><div class="big">${escapeHtml(roi.saveLabel)}</div></div><div class="card"><small>${escapeHtml(t.roiPaybackLabel)} · ${escapeHtml(t.roiNewHireLabel)}</small><div class="big" style="color:#121c42">${escapeHtml(roi.paybackLabel)} · ${escapeHtml(t.roiNewHireVal)}</div></div></div><div class="bar"><span>${escapeHtml(t.roiUsers)}: <strong>${users}</strong> · ${escapeHtml(t.roiSeat)}: <strong>€${seatCost}</strong></span><span>${escapeHtml(t.roiHours)}: <strong>${hoursSaved}h</strong> (~${escapeHtml(roi.hoursYearFmt)} h/yr)</span></div><div class="bar"><span>${escapeHtml(t.roiBarSaas)}</span><strong>${escapeHtml(roi.saas3yFmt)}</strong></div><div class="bar"><span>${escapeHtml(t.roiBarAk)}</span><strong>${escapeHtml(roi.ak3yFmt)}</strong></div><p style="margin-top:20px;font-size:14px;color:#334155"><strong>5-Step Method:</strong> Your Files (Days 1–2) → Your Rules (Days 3–4) → Working Preview on Your Files (Day 10) → Team Test (Weeks 3–4) → Launch &amp; Full Ownership (Weeks 5–6). Zero monthly per-employee fees, hosted where you choose.</p><footer><span>https://akemis.com · contact@akemis.com</span><span>100% Owned Software · No Vendor Lock-In</span></footer></body></html>`
    const blob = new Blob([docHtml], { type: 'text/html;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    window.open(url, '_blank', 'noopener,noreferrer')
    setTimeout(() => URL.revokeObjectURL(url), 60_000)
  }

  const handleRoiMagnetSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const cleanEmail = roiEmail.trim()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) return
    setRoiSending(true)
    const detail = `users=${users};seat=${seatCost};hours=${hoursSaved};net3y=${roi.net}`
    sendTrack('roi_pdf_requested', detail)
    try {
      const utm = utmRef.current
      await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: roiCompany.trim() || cleanEmail.split('@')[0],
          email: cleanEmail,
          company: roiCompany.trim() || undefined,
          topic: 'ROI Business Case (SaaS Replacement)',
          horizon: t.formHorizons[2] ?? 'ROI Study',
          message: `Requested 1-page 36-Month ROI Business Case:\n- Team size: ${users} users\n- Monthly SaaS spend: €${seatCost}/user/mo (${roi.saas3yFmt} over 36m)\n- Owned Akemis app (36m): ${roi.ak3yFmt}\n- Estimated 3-year net license savings: ${roi.saveLabel}\n- Estimated payback: ${roi.paybackLabel}\n- AI agent hours freed: ${hoursSaved}h/week (~${roi.hoursYearFmt}h/year)`,
          lang,
          referrer: typeof document !== 'undefined' ? document.referrer || undefined : undefined,
          ...(utm.landingPath ? { landingPath: utm.landingPath } : {}),
          ...(utm.utmSource ? { utmSource: utm.utmSource } : {}),
          ...(utm.utmMedium ? { utmMedium: utm.utmMedium } : {}),
          ...(utm.utmCampaign ? { utmCampaign: utm.utmCampaign } : {}),
          ...(utm.utmContent ? { utmContent: utm.utmContent } : {}),
        }),
      })
    } catch {
      // still let visitor open their 1-page PDF summary
    } finally {
      setRoiSending(false)
      setRoiSent(true)
      openPrintableRoiCase()
    }
  }

  const openScoper = () => {
    const dlg = dialogRef.current
    if (!dlg || dlg.open) return
    harbourRef.current?.setPaused?.(true)
    processRef.current?.setPaused?.(true)
    dlg.showModal()
    sendTrack('chatbot_open')
  }

  const closeScoper = () => {
    dialogRef.current?.close()
  }

  const handleScoperClose = () => {
    harbourRef.current?.setPaused?.(false)
    processRef.current?.setPaused?.(false)
  }

  const pressedOutsideDialogRef = useRef(false)

  const isOutsideDialog = (e: React.PointerEvent<HTMLDialogElement>, dlg: HTMLDialogElement) => {
    const r = dlg.getBoundingClientRect()
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
  }

  const pickChatTopic = (id: string, label: string) => {
    setChatTopicId(id)
    setChatTopicLabel(label)
    const nextMsgs: ChatMessage[] = [
      ...chatTranscript,
      { role: 'user', text: label, at: new Date().toISOString() },
      { role: 'bot', text: t.chatAskSize, at: new Date().toISOString() },
    ]
    setChatTranscript(nextMsgs)
    syncConversation(nextMsgs)
  }

  const pickChatSize = (size: string) => {
    setChatSizeLabel(size)
    const planSummary = `${t.chatReplyTpl.header}: ${chatTopicLabel ?? ''} (${size}) — ${t.chatReplyTpl.line1}; ${t.chatReplyTpl.line2}`
    const nextMsgs: ChatMessage[] = [
      ...chatTranscript,
      { role: 'user', text: size, at: new Date().toISOString() },
      { role: 'bot', text: planSummary, at: new Date().toISOString() },
    ]
    setChatTranscript(nextMsgs)
    syncConversation(nextMsgs)
  }

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const val = chatInput.trim()
    if (!val) return
    setChatInput('')
    const nextMsgs: ChatMessage[] = [
      ...chatTranscript,
      { role: 'user', text: val, at: new Date().toISOString() },
    ]
    if (!chatTopicLabel) {
      setChatTopicId('custom')
      setChatTopicLabel(val)
      setChatFreeNote(val)
      nextMsgs.push({ role: 'bot', text: t.chatAskSize, at: new Date().toISOString() })
    } else if (!chatSizeLabel) {
      setChatSizeLabel(val)
      nextMsgs.push({
        role: 'bot',
        text: `${t.chatReplyTpl.header}: ${chatTopicLabel} (${val})`,
        at: new Date().toISOString(),
      })
    } else {
      setChatFreeNote((prev) => (prev ? `${prev}\n${val}` : val))
    }
    setChatTranscript(nextMsgs)
    syncConversation(nextMsgs)
  }

  const prefillFromChat = () => {
    const topicMap: Record<string, number> = { devis: 2, saas: 1, finance: 0, custom: 0 }
    setTopicIdx(chatTopicId ? (topicMap[chatTopicId] ?? 0) : 0)
    const noteLine = chatFreeNote ? `\n${chatFreeNote}` : ''
    setMessage(`[${chatTopicLabel ?? ''} · ${chatSizeLabel ?? ''}]${noteLine}\n`)
    closeScoper()
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
    setTimeout(() => nameInputRef.current?.focus(), 350)
  }

  const resetChat = () => {
    setChatTopicId(null)
    setChatTopicLabel(null)
    setChatSizeLabel(null)
    setChatFreeNote('')
    setChatTranscript([])
  }

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const cleanName = name.trim()
    const cleanEmail = email.trim()
    const cleanMessage = message.trim()
    if (!cleanName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail) || cleanMessage.length < 3) {
      setSubmitState({ status: 'error' })
      return
    }

    setSubmitting(true)
    const selectedTopic = t.formTopics[topicIdx] ?? t.formTopics[0]
    const selectedHorizon = t.formHorizons[horizonIdx] ?? t.formHorizons[1]

    const sub = encodeURIComponent(
      `[Akemis · ${lang.toUpperCase()}] ${selectedTopic} — ${company.trim() || cleanName}`
    )
    const body = encodeURIComponent(
      `Name: ${cleanName}\nEmail: ${cleanEmail}\nCompany: ${company.trim()}\nTopic: ${selectedTopic}\nTimeline: ${selectedHorizon}\n\nBrief:\n${cleanMessage}`
    )
    const mailtoHref = `mailto:contact@akemis.com?subject=${sub}&body=${body}`

    try {
      const utm = utmRef.current
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          company: company.trim() || undefined,
          topic: selectedTopic,
          horizon: selectedHorizon,
          message: cleanMessage,
          lang,
          referrer: typeof document !== 'undefined' ? document.referrer || undefined : undefined,
          ...(utm.landingPath ? { landingPath: utm.landingPath } : {}),
          ...(utm.utmSource ? { utmSource: utm.utmSource } : {}),
          ...(utm.utmMedium ? { utmMedium: utm.utmMedium } : {}),
          ...(utm.utmCampaign ? { utmCampaign: utm.utmCampaign } : {}),
          ...(utm.utmContent ? { utmContent: utm.utmContent } : {}),
          conversationId: conversationIdRef.current || undefined,
          conversation: chatTranscript.length ? chatTranscript : undefined,
          website: honeypot,
        }),
      })

      const data = (await res.json().catch(() => null)) as { ok?: boolean; delivered?: boolean } | null
      if (res.ok && data?.ok) {
        setSubmitState({
          status: data.delivered ? 'delivered' : 'fallback',
          mailtoHref,
        })
      } else {
        setSubmitState({ status: 'fallback', mailtoHref })
      }
    } catch {
      setSubmitState({ status: 'fallback', mailtoHref })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <Script
        src="/vendor/three.min.js"
        strategy="afterInteractive"
        onLoad={() => setScriptsTick((n) => n + 1)}
      />
      <Script
        src="/scripts/akemis-signature-3d.js"
        strategy="afterInteractive"
        onLoad={() => setScriptsTick((n) => n + 1)}
      />

      {/* HEADER */}
      <header className="site-header">
        <div className="container header-inner">
          <Link href={`/${lang}`} className="brand-link" aria-label="Akemis">
            <Image
              src="/images/logo.png"
              alt="Akemis"
              width={140}
              height={34}
              priority
              style={{ height: 34, width: 'auto' }}
            />
            <span className="brand-divider" aria-hidden="true" />
            <span className="brand-loc">{t.brandSub}</span>
          </Link>

          <nav className="nav" aria-label="Primary navigation">
            <a href="#cas-usage">{t.navApps}</a>
            {lang === 'en' || lang === 'fr' ? (
              <>
                <a href="#realisations">{playbooksCopy.navMcp}</a>
                <a href="#processus">{t.navProcess}</a>
              </>
            ) : (
              <>
                <a href="#mcp">{playbooksCopy.navMcp}</a>
                <Link href={`/${lang}/playbooks`}>{playbooksCopy.navPlaybooks}</Link>
              </>
            )}
            <a href="#roi">{t.navRoi}</a>
            <a href="#faq">{t.navFaq}</a>
          </nav>

          <div className="header-right">
            <div className="lang-picker" title="Language / Langue">
              <span aria-hidden="true">🌐</span>
              <label htmlFor="lang-select" className="sr-only">
                Language
              </label>
              <select
                id="lang-select"
                aria-label="Language"
                value={lang}
                onChange={(e) => handleLanguageChange(e.target.value as V4Locale)}
              >
                {LANG_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            {BOOKING_URL && (
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-booking-header"
                onClick={() => sendTrack('engage_3d', 'booking_click:header')}
              >
                {roiMagnet.bookingShort}
              </a>
            )}
            <a href="#contact" className="btn btn-primary">
              {t.navCta}
            </a>
          </div>
        </div>
      </header>

      <main id="main">
        {/* HERO */}
        <section className="hero-stage">
          <canvas id="hero-canvas" aria-hidden="true" />
          <div className="container hero-grid">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                <span>{t.eyebrow}</span>
              </span>
              <h1>
                {t.heroH1Prefix}
                <em>{t.heroH1Em}</em>
                {t.heroH1Suffix}
              </h1>
              <p className="hero-sub">{t.heroSub}</p>
              <div className="hero-ctas">
                <a href="#contact" className="btn btn-primary">
                  {t.ctaPrimary}
                </a>
                {BOOKING_URL && (
                  <a
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-glass"
                    onClick={() => sendTrack('engage_3d', 'booking_click:hero')}
                  >
                    {roiMagnet.bookingShort}
                  </a>
                )}
                <a href="#processus" className="btn btn-glass">
                  {t.ctaSecondary}
                </a>
              </div>
              <div className="hk-coords">{t.coords}</div>
            </div>

            <aside className="hero-card" aria-label={t.hcTitle}>
              <div className="hc-top">
                <small>{t.hcTitle}</small>
                <span className="hc-badge">{t.hcBadge}</span>
              </div>
              <div className="seg-tabs" role="group" aria-label={t.hcTitle}>
                {(['devis', 'saas', 'finance'] as const).map((key) => (
                  <button
                    key={key}
                    type="button"
                    className="seg-tab"
                    aria-pressed={scenario === key}
                    onClick={() => handleScenarioClick(key)}
                  >
                    {t.hcTabs[key]}
                  </button>
                ))}
              </div>
              <div aria-live="polite">
                {t.scenarios[scenario].map((row) => (
                  <div className="hc-row" key={row.t}>
                    <div>
                      <strong>{row.t}</strong>
                      <span>{row.s}</span>
                    </div>
                    <span className="hc-pill">{row.b}</span>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </section>

        {/* METRICS RIBBON */}
        <div className="metrics-bar">
          <div className="container metrics-grid">
            {t.metrics.map((m) => (
              <div className="metric-cell" key={m.v}>
                <strong>{m.v}</strong>
                <span>{m.l}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 3 USE CASES */}
        <section id="cas-usage" className="section">
          <div className="container">
            <div className="section-head">
              <span className="kicker">{t.casesKicker}</span>
              <h2>{t.casesH2}</h2>
              <p>{t.casesP}</p>
            </div>
            <div className="cases-grid">
              {t.cases.map((c, idx) => {
                const targetSlug = CASE_CARD_SLUGS[idx]
                return (
                  <article className="case-card" key={c.h}>
                    <div className="mini-ui" aria-hidden="true">
                      {c.bars.map(([txt, badge, cls], bi) => (
                        <div className="mini-bar" key={txt}>
                          {bi === 1 ? <strong>{txt}</strong> : <span>{txt}</span>}
                          <span className={`mini-chip ${cls}`}>{badge}</span>
                        </div>
                      ))}
                    </div>
                    <div className="case-body">
                      <h3>{c.h}</h3>
                      <p>{c.p}</p>
                      {targetSlug && (
                        <Link href={`/${lang}/${targetSlug}`} className="case-more">
                          {VERTICAL_CHROME[lang].exploreBtn}
                        </Link>
                      )}
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* V5 FIELD PROOF, NATIVE MCP & REAL DELIVERY METHODOLOGY */}
        <AkemisFieldProof lang={lang} />

        {/* UNIFIED 5-STEP 3D DELIVERY PROCESS */}
        <section id="processus" className="section process-section">
          <div className="container">
            <div className="section-head">
              <span className="kicker">{t.procKicker}</span>
              <h2>{t.procH2}</h2>
              <p>{t.procP}</p>
            </div>

            <div className="process-shell">
              <div className="process-stage">
                <span className="process-hint">{t.procHint}</span>
                <canvas
                  id="process-canvas"
                  aria-label="Interactive 3D 5-step delivery process"
                />
                <div id="process-overlay" />
                <div id="process-connector" className="process-connector" aria-hidden="true" />

                <div className="process-detail" aria-live="polite">
                  <div>
                    <div className="step-meta">
                      <span className="step-num-badge">
                        {t.lblStep} {activeStep.num} / 05
                      </span>
                      <span className="step-duration">{activeStep.duration}</span>
                    </div>
                    <h3>{activeStep.title}</h3>
                    <div className="step-tags">
                      {activeStep.tags.map((tag) => (
                        <span className="step-tag" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                    <p className="step-summary">{activeStep.summary}</p>
                    <div className="step-nav">
                      <button type="button" onClick={handleStepPrev}>
                        {t.lblPrev}
                      </button>
                      <button type="button" className="next-btn" onClick={handleStepNext}>
                        {t.lblNext}
                      </button>
                    </div>
                  </div>

                  <div>
                    <div className="role-card">
                      <small>{t.lblAkemisDoes}</small>
                      <p>{activeStep.akemisDoes}</p>
                    </div>
                    <div className="role-card">
                      <small>{t.lblClientDoes}</small>
                      <p>{activeStep.clientDoes}</p>
                    </div>
                  </div>

                  <div>
                    <div className="deliverable-card">
                      <small>{t.lblDeliverable}</small>
                      <strong>{activeStep.deliverable}</strong>
                    </div>
                    <div className="guarantee-card">
                      <strong>{t.lblGuarantee}</strong>
                      <span>{activeStep.guarantee}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ROI SIMULATOR */}
        <section id="roi" className="section roi-band">
          <div className="container">
            <div className="section-head">
              <span className="kicker">{t.roiKicker}</span>
              <h2>{t.roiH2}</h2>
              <p>{t.roiP}</p>
            </div>

            <div className="roi-card">
              <div>
                <div className="slider-block">
                  <div className="slider-label">
                    <label htmlFor="r-users">{t.roiUsers}</label>
                    <strong>
                      {users} {t.roiUnits.users}
                    </strong>
                  </div>
                  <input
                    id="r-users"
                    type="range"
                    min={5}
                    max={150}
                    step={5}
                    value={users}
                    onChange={(e) => {
                      const v = Number(e.target.value)
                      setUsers(v)
                      markRoiEngaged(v, seatCost, hoursSaved)
                    }}
                  />
                </div>

                <div className="slider-block">
                  <div className="slider-label">
                    <label htmlFor="r-seat">{t.roiSeat}</label>
                    <strong>
                      €{seatCost} {t.roiUnits.month}
                    </strong>
                  </div>
                  <input
                    id="r-seat"
                    type="range"
                    min={30}
                    max={250}
                    step={5}
                    value={seatCost}
                    onChange={(e) => {
                      const v = Number(e.target.value)
                      setSeatCost(v)
                      markRoiEngaged(users, v, hoursSaved)
                    }}
                  />
                </div>

                <div className="slider-block">
                  <div className="slider-label">
                    <label htmlFor="r-hours">{t.roiHours}</label>
                    <strong>
                      {hoursSaved} {t.roiUnits.week}
                    </strong>
                  </div>
                  <input
                    id="r-hours"
                    type="range"
                    min={5}
                    max={60}
                    step={5}
                    value={hoursSaved}
                    onChange={(e) => {
                      const v = Number(e.target.value)
                      setHoursSaved(v)
                      markRoiEngaged(users, seatCost, v)
                    }}
                  />
                </div>

                <div className="roi-bars">
                  <div className="bar-item">
                    <small>
                      <span>{t.roiBarSaas}</span>
                      <strong>{roi.saas3yFmt}</strong>
                    </small>
                    <div className="bar-track">
                      <div className="bar-fill bar-saas" style={{ width: `${roi.saasPct}%` }} />
                    </div>
                  </div>
                  <div className="bar-item">
                    <small>
                      <span>{t.roiBarAk}</span>
                      <strong>{roi.ak3yFmt}</strong>
                    </small>
                    <div className="bar-track">
                      <div className="bar-fill bar-akemis" style={{ width: `${roi.akPct}%` }} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="roi-output" aria-live="polite">
                <small>{t.roiNetLabel}</small>
                <div className="roi-big">{roi.saveLabel}</div>
                <p style={{ margin: 0, color: '#cbd5e1', fontSize: 14.5 }}>
                  {t.roiNotePrefix}
                  {roi.hoursYearFmt}
                  {t.roiNoteSuffix}
                </p>
                <div className="roi-sub-grid">
                  <div>
                    <small>{t.roiPaybackLabel}</small>
                    <strong>{roi.paybackLabel}</strong>
                  </div>
                  <div>
                    <small>{t.roiNewHireLabel}</small>
                    <strong>{t.roiNewHireVal}</strong>
                  </div>
                </div>
                <a
                  href="#contact"
                  className="btn btn-primary"
                  style={{ width: '100%', background: '#2554e8' }}
                >
                  {t.roiCta}
                </a>

                <button
                  type="button"
                  className="roi-magnet-toggle"
                  aria-expanded={roiMagnetOpen}
                  onClick={() => setRoiMagnetOpen((open) => !open)}
                >
                  {roiMagnet.toggleBtn}
                </button>

                {roiMagnetOpen && (
                  <div className="roi-magnet-box">
                    {roiSent ? (
                      <div className="roi-magnet-done">
                        <span>✓ {roiMagnet.doneMsg}</span>
                        <button
                          type="button"
                          className="roi-magnet-toggle"
                          style={{ marginTop: 0 }}
                          onClick={openPrintableRoiCase}
                        >
                          {roiMagnet.printBtn}
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleRoiMagnetSubmit} style={{ display: 'grid', gap: 8 }}>
                        <p>{roiMagnet.hint}</p>
                        <input
                          type="email"
                          required
                          placeholder={roiMagnet.emailPh}
                          value={roiEmail}
                          onChange={(e) => setRoiEmail(e.target.value)}
                        />
                        <input
                          type="text"
                          placeholder={roiMagnet.companyPh}
                          value={roiCompany}
                          onChange={(e) => setRoiCompany(e.target.value)}
                        />
                        <button
                          type="submit"
                          className="btn btn-primary"
                          disabled={roiSending}
                          style={{ width: '100%', padding: '10px 14px', fontSize: 13 }}
                        >
                          {roiSending ? t.formSending : roiMagnet.submitBtn}
                        </button>
                      </form>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* COMPARISON + AKEMIS LEDGER / INDEPENDENTS */}
        <section id="comparatif" className="section">
          <div className="container">
            <div className="section-head">
              <span className="kicker">{t.cmpKicker}</span>
              <h2>{t.cmpH2}</h2>
            </div>

            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    {t.cmpHeaders.map((h, i) => (
                      <th key={h} className={i === 1 ? 'col-akemis' : undefined}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {t.cmpRows.map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell, i) => (
                        <td key={`${row[0]}-${i}`} className={i === 1 ? 'col-akemis' : undefined}>
                          {i === 0 ? <strong>{cell}</strong> : cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="dual-proof">
              <article className="proof-card">
                <span className="kicker" style={{ marginBottom: 8 }}>
                  {t.ledgerKicker}
                </span>
                <h3>{t.ledgerH3}</h3>
                <p>
                  <strong>{t.ledgerPBold}</strong>
                  {t.ledgerPRest}
                </p>
              </article>

              <article className="proof-card muted-bg">
                <span className="kicker" style={{ marginBottom: 8 }}>
                  {t.indepKicker}
                </span>
                <h3>{t.indepH3}</h3>
                <p style={{ marginBottom: 18 }}>{t.indepP}</p>
                <a
                  href="#contact"
                  className="btn btn-glass"
                  onClick={() => setTopicIdx(3)}
                >
                  {t.indepCta}
                </a>
              </article>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="section" style={{ paddingTop: 10 }}>
          <div className="container faq-grid">
            <div>
              <span className="kicker">{t.faqKicker}</span>
              <h2>{t.faqH2}</h2>
              <p style={{ color: 'var(--ink-soft)', marginTop: 12 }}>{t.faqP}</p>
            </div>
            <div>
              {t.faqs.map(([q, a], idx) => (
                <details key={q} open={idx === 0}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section contact-section">
          <div className="container contact-grid">
            <div>
              <span className="kicker">{t.contactKicker}</span>
              <h2>{t.contactH2}</h2>
              <p style={{ color: 'var(--ink-soft)', fontSize: 17, marginTop: 14 }}>
                {t.contactP}
              </p>
              <ul className="commit-list">
                {t.commits.map((c) => (
                  <li key={c}>{c}</li>
                ))}
                <li>
                  {t.directEmail}{' '}
                  <a
                    href="mailto:contact@akemis.com"
                    style={{
                      color: 'var(--accent)',
                      fontWeight: 700,
                      textDecoration: 'underline',
                      marginLeft: 4,
                    }}
                  >
                    contact@akemis.com
                  </a>
                </li>
              </ul>

              {BOOKING_URL && (
                <div className="direct-booking-card">
                  <h3>{roiMagnet.bookingDirectTitle}</h3>
                  <p>{roiMagnet.bookingDirectSub}</p>
                  <a
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="booking-cta"
                    onClick={() => sendTrack('engage_3d', 'booking_click:contact')}
                  >
                    {roiMagnet.bookingBtn}
                  </a>
                </div>
              )}
            </div>

            <div className="contact-card">
              <form onSubmit={handleContactSubmit} noValidate>
                <div className="hp-field" aria-hidden="true">
                  <label htmlFor="website-hp">Website</label>
                  <input
                    id="website-hp"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="field">
                  <label>{t.formTopicLbl}</label>
                  <div className="chip-group" role="group" aria-label={t.formTopicLbl}>
                    {t.formTopics.map((tp, i) => (
                      <button
                        key={tp}
                        type="button"
                        className="chip"
                        aria-pressed={i === topicIdx}
                        onClick={() => setTopicIdx(i)}
                      >
                        {tp}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-row">
                  <div className="field">
                    <label htmlFor="name">{t.formName}</label>
                    <input
                      ref={nameInputRef}
                      id="name"
                      name="name"
                      required
                      placeholder="Alex Morgan"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="email">{t.formEmail}</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="alex@company.com"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="field">
                    <label htmlFor="company">{t.formCompany}</label>
                    <input
                      id="company"
                      name="company"
                      autoComplete="organization"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="horizon">{t.formHorizon}</label>
                    <select
                      id="horizon"
                      name="horizon"
                      value={horizonIdx}
                      onChange={(e) => setHorizonIdx(Number(e.target.value))}
                    >
                      {t.formHorizons.map((h, i) => (
                        <option key={h} value={i}>
                          {h}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="message">{t.formMsg}</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    placeholder={t.formMsgPh}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ width: '100%' }}
                  disabled={submitting}
                >
                  {submitting ? t.formSending : t.formSubmit}
                </button>

                {submitState.status === 'delivered' && (
                  <div className="form-feedback" role="status" aria-live="polite">
                    <strong>✓ {t.formSuccess}</strong>
                    {BOOKING_URL && (
                      <div>
                        <a
                          href={BOOKING_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="booking-cta"
                          onClick={() => sendTrack('engage_3d', 'booking_click:post_submit')}
                        >
                          {roiMagnet.bookingBtn}
                        </a>
                      </div>
                    )}
                  </div>
                )}

                {submitState.status === 'fallback' && (
                  <div className="form-feedback" role="status" aria-live="polite">
                    <strong>{t.formSuccess}</strong>{' '}
                    {submitState.mailtoHref && (
                      <a
                        href={submitState.mailtoHref}
                        style={{ textDecoration: 'underline', fontWeight: 700, marginLeft: 4 }}
                      >
                        {t.formFallbackMail}
                      </a>
                    )}
                  </div>
                )}

                {submitState.status === 'error' && (
                  <div className="form-feedback error" role="alert">
                    {t.formName} / {t.formEmail} / {t.formMsg}
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      <AkemisFooter lang={lang} />
      <AkemisPrivacyBanner lang={lang} />

      {/* REDESIGNED AGENTIC SCOPING CHATBOT (Zero DeepSeek · Zero Data Retention) */}
      <button
        type="button"
        className="chat-launcher"
        aria-haspopup="dialog"
        aria-controls="scoper-dialog"
        onClick={openScoper}
      >
        <span className="chat-dot" aria-hidden="true" />
        <span>{t.chatLauncher}</span>
      </button>

      <dialog
        ref={dialogRef}
        id="scoper-dialog"
        className="scoper-dialog"
        aria-labelledby="sc-title"
        {...({ closedby: 'any' } as Record<string, string>)}
        onClose={handleScoperClose}
        onPointerDown={(e) => {
          if (typeof HTMLDialogElement !== 'undefined' && 'closedBy' in HTMLDialogElement.prototype) return
          const dlg = dialogRef.current
          pressedOutsideDialogRef.current = dlg ? isOutsideDialog(e, dlg) : false
        }}
        onPointerUp={(e) => {
          if (typeof HTMLDialogElement !== 'undefined' && 'closedBy' in HTMLDialogElement.prototype) return
          const dlg = dialogRef.current
          if (dlg && pressedOutsideDialogRef.current && isOutsideDialog(e, dlg)) {
            dlg.close()
          }
          pressedOutsideDialogRef.current = false
        }}
      >
        <header className="sc-head">
          <div>
            <small>{t.chatBadge}</small>
            <h2 id="sc-title">{t.chatTitle}</h2>
          </div>
          <button
            type="button"
            className="sc-close"
            aria-label="Close"
            onClick={closeScoper}
          >
            ×
          </button>
        </header>

        <div ref={scBodyRef} className="sc-body" role="log" aria-live="polite">
          <p className="sc-notice">{t.chatNotice}</p>
          <div className="sc-msg bot">{t.chatWelcome}</div>

          {!chatTopicLabel ? (
            <div className="sc-choices">
              {t.chatQuick.map((q) => (
                <button
                  key={q.id}
                  type="button"
                  className="sc-choice"
                  onClick={() => pickChatTopic(q.id, q.label)}
                >
                  {q.label}
                </button>
              ))}
            </div>
          ) : (
            <>
              <div className="sc-msg user">{chatTopicLabel}</div>
              {!chatSizeLabel ? (
                <>
                  <div className="sc-msg bot">{t.chatAskSize}</div>
                  <div className="sc-choices">
                    {t.chatSizes.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        className="sc-choice"
                        onClick={() => pickChatSize(sz)}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <div className="sc-msg user">{chatSizeLabel}</div>
                  <div className="sc-msg bot">
                    <strong>
                      {t.chatReplyTpl.header} — {chatTopicLabel} ({chatSizeLabel})
                    </strong>
                    <br />• {t.chatReplyTpl.line1}
                    <br />• {t.chatReplyTpl.line2}
                    <br />• {t.chatReplyTpl.line3}
                    <br />
                    <br />
                    {t.chatReplyTpl.cta}
                  </div>
                  <button type="button" className="sc-prefill-btn" onClick={prefillFromChat}>
                    {t.chatPrefillBtn}
                  </button>
                  <button
                    type="button"
                    className="sc-choice"
                    style={{ alignSelf: 'flex-start' }}
                    onClick={resetChat}
                  >
                    ↺ {t.chatReset}
                  </button>
                </>
              )}
            </>
          )}
        </div>

        <form className="sc-foot" onSubmit={handleChatSubmit}>
          <input
            type="text"
            autoComplete="off"
            placeholder={t.chatPlaceholder}
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
          />
          <button type="submit">{t.chatSend}</button>
        </form>
      </dialog>
    </>
  )
}
