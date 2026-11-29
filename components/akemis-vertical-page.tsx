'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ROI_MAGNET_COPY, V4_DICT, type V4Locale } from '@/lib/v4-i18n'
import {
  VERTICAL_CHROME,
  VERTICAL_COPY,
  VERTICAL_SLUGS,
  type VerticalSlug,
} from '@/lib/v4-verticals'
import {
  canTrackCookielessPageview,
  CONSENT_CHANGE_EVENT,
  hasAnalyticsConsent,
} from '@/lib/consent'
import { AkemisFooter } from './akemis-footer'
import { AkemisPrivacyBanner } from './akemis-privacy-banner'

interface UtmAttribution {
  utmSource?: string
  utmMedium?: string
  utmCampaign?: string
  utmContent?: string
  landingPath?: string
}

const UTM_STORAGE_KEY = 'akemis_utm_attribution_v1'
const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL || ''

const LANG_OPTIONS: Array<{ value: V4Locale; label: string }> = [
  { value: 'en', label: 'EN · English' },
  { value: 'fr', label: 'FR · Français' },
  { value: 'es', label: 'ES · Español' },
  { value: 'de', label: 'DE · Deutsch' },
  { value: 'zh-Hans', label: '简中 · 简体中文' },
  { value: 'zh-Hant', label: '繁中 · 繁體中文' },
]

export function AkemisVerticalPage({
  lang,
  slug,
}: {
  lang: V4Locale
  slug: VerticalSlug
}) {
  const router = useRouter()
  const base = V4_DICT[lang]
  const chrome = VERTICAL_CHROME[lang]
  const v = VERTICAL_COPY[slug][lang]
  const magnet = ROI_MAGNET_COPY[lang]

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [horizonIdx, setHorizonIdx] = useState(0)
  const [message, setMessage] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitState, setSubmitState] = useState<{
    status: 'idle' | 'delivered' | 'fallback' | 'error'
    mailtoHref?: string
  }>({ status: 'idle' })

  const utmRef = useRef<UtmAttribution>({})
  const trackedRef = useRef(false)

  useEffect(() => {
    const syncAndTrack = () => {
      if (typeof window === 'undefined') return
      const fullConsent = hasAnalyticsConsent()
      if (fullConsent) {
        try {
          const params = new URLSearchParams(window.location.search)
          const storedRaw = window.sessionStorage.getItem(UTM_STORAGE_KEY)
          const stored: UtmAttribution = storedRaw ? JSON.parse(storedRaw) : {}
          const merged: UtmAttribution = {
            utmSource: params.get('utm_source')?.trim() || stored.utmSource,
            utmMedium: params.get('utm_medium')?.trim() || stored.utmMedium,
            utmCampaign: params.get('utm_campaign')?.trim() || stored.utmCampaign,
            utmContent: params.get('utm_content')?.trim() || stored.utmContent,
            landingPath: stored.landingPath || window.location.pathname,
          }
          utmRef.current = merged
          window.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(merged))
        } catch {
          // ignore storage errors
        }
      } else {
        utmRef.current = {}
      }

      if (!trackedRef.current && canTrackCookielessPageview()) {
        trackedRef.current = true
        const utm = fullConsent ? utmRef.current : {}
        fetch('/api/track', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            eventType: 'pageview',
            lang,
            path: `/${lang}/${slug}`,
            referrer: document.referrer || undefined,
            ...(utm.utmSource ? { utmSource: utm.utmSource } : {}),
            ...(utm.utmMedium ? { utmMedium: utm.utmMedium } : {}),
            ...(utm.utmCampaign ? { utmCampaign: utm.utmCampaign } : {}),
            ...(utm.utmContent ? { utmContent: utm.utmContent } : {}),
          }),
          keepalive: true,
        }).catch(() => {})
      }
    }

    syncAndTrack()
    window.addEventListener(CONSENT_CHANGE_EVENT, syncAndTrack)
    return () => window.removeEventListener(CONSENT_CHANGE_EVENT, syncAndTrack)
  }, [lang, slug])

  const trackBookingClick = (placement: string) => {
    if (typeof window === 'undefined' || !hasAnalyticsConsent()) return
    const utm = utmRef.current
    fetch('/api/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        eventType: 'engage_3d',
        lang,
        path: `/${lang}/${slug}`,
        referrer: document.referrer || undefined,
        detail: `booking_click:${slug}:${placement}`,
        ...(utm.utmSource ? { utmSource: utm.utmSource } : {}),
        ...(utm.utmMedium ? { utmMedium: utm.utmMedium } : {}),
        ...(utm.utmCampaign ? { utmCampaign: utm.utmCampaign } : {}),
        ...(utm.utmContent ? { utmContent: utm.utmContent } : {}),
      }),
      keepalive: true,
    }).catch(() => {})
  }

  const handleLanguageChange = (nextLang: V4Locale) => {
    try {
      window.localStorage.setItem('akemis_lang', nextLang)
      document.cookie = `akemis_lang=${nextLang}; path=/; max-age=31536000; samesite=lax`
    } catch {
      // ignore
    }
    router.push(`/${nextLang}/${slug}`)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const cleanName = name.trim()
    const cleanEmail = email.trim()
    const cleanMessage = message.trim()
    if (!cleanName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail) || cleanMessage.length < 3) {
      setSubmitState({ status: 'error' })
      return
    }
    setSubmitting(true)
    const selectedHorizon = base.formHorizons[horizonIdx] ?? base.formHorizons[0]
    const sub = encodeURIComponent(
      `[Akemis · ${lang.toUpperCase()}] ${v.formTopic} — ${company.trim() || cleanName}`
    )
    const body = encodeURIComponent(
      `Name: ${cleanName}\nEmail: ${cleanEmail}\nCompany: ${company.trim()}\nPage: /${lang}/${slug}\nTimeline: ${selectedHorizon}\n\nBrief:\n${cleanMessage}`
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
          topic: v.formTopic,
          horizon: selectedHorizon,
          message: cleanMessage,
          lang,
          referrer: typeof document !== 'undefined' ? document.referrer || undefined : undefined,
          landingPath: utm.landingPath || `/${lang}/${slug}`,
          ...(utm.utmSource ? { utmSource: utm.utmSource } : {}),
          ...(utm.utmMedium ? { utmMedium: utm.utmMedium } : {}),
          ...(utm.utmCampaign ? { utmCampaign: utm.utmCampaign } : {}),
          ...(utm.utmContent ? { utmContent: utm.utmContent } : {}),
          website: honeypot,
        }),
      })
      const data = (await res.json().catch(() => null)) as { ok?: boolean; delivered?: boolean } | null
      if (res.ok && data?.ok) {
        setSubmitState({ status: data.delivered ? 'delivered' : 'fallback', mailtoHref })
      } else {
        setSubmitState({ status: 'fallback', mailtoHref })
      }
    } catch {
      setSubmitState({ status: 'fallback', mailtoHref })
    } finally {
      setSubmitting(false)
    }
  }

  const otherSlugs = VERTICAL_SLUGS.filter((s) => s !== slug)

  return (
    <>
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
            <span className="brand-loc">{base.brandSub}</span>
          </Link>

          <nav className="nav" aria-label="Solution navigation">
            <Link href={`/${lang}`}>{chrome.backHome}</Link>
            <a href="#before-after">{chrome.navSolutions}</a>
            <a href="#case-study">{chrome.navProof}</a>
            <Link href={`/${lang}#roi`}>{chrome.navRoi}</Link>
          </nav>

          <div className="header-right">
            <div className="lang-picker" title="Language / Langue">
              <span aria-hidden="true">🌐</span>
              <label htmlFor="vert-lang-select" className="sr-only">
                Language
              </label>
              <select
                id="vert-lang-select"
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
                onClick={() => trackBookingClick('header')}
              >
                {magnet.bookingShort}
              </a>
            )}
            <a href="#contact" className="btn btn-primary">
              {chrome.navContact}
            </a>
          </div>
        </div>
      </header>

      <main id="main">
        {/* VERTICAL HERO */}
        <section className="vert-hero">
          <div className="container">
            <Link href={`/${lang}`} className="vert-breadcrumb">
              {chrome.backHome}
            </Link>
            <div style={{ marginTop: 18 }}>
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                <span>{v.eyebrow}</span>
              </span>
            </div>
            <h1 style={{ maxWidth: 840 }}>{v.h1}</h1>
            <p className="hero-sub" style={{ maxWidth: 720 }}>
              {v.sub}
            </p>
            <div className="hero-ctas">
              <a href="#contact" className="btn btn-primary">
                {v.ctaPrimary}
              </a>
              {BOOKING_URL && (
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-glass"
                  onClick={() => trackBookingClick('hero')}
                >
                  {magnet.bookingShort}
                </a>
              )}
              <Link href={`/${lang}#roi`} className="btn btn-glass">
                {v.ctaSecondary}
              </Link>
            </div>
          </div>
        </section>

        {/* METRICS */}
        <div className="metrics-bar">
          <div className="container metrics-grid">
            {v.metrics.map((m) => (
              <div className="metric-cell" key={m.value}>
                <strong>{m.value}</strong>
                <span>{m.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* BEFORE / AFTER */}
        <section id="before-after" className="section">
          <div className="container">
            <div className="ba-grid">
              <article className="ba-card ba-before">
                <h3>{v.beforeTitle}</h3>
                <ul>
                  {v.beforePoints.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </article>
              <article className="ba-card ba-after">
                <h3>{v.afterTitle}</h3>
                <ul>
                  {v.afterPoints.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>

        {/* REAL PROOF / CASE STUDY BAND */}
        <section id="case-study" className="section roi-band">
          <div className="container">
            <div className="vert-case-box">
              <div>
                <span className="kicker">{v.caseKicker}</span>
                <h2 style={{ color: '#fff', fontSize: 'clamp(26px, 3vw, 38px)' }}>{v.caseTitle}</h2>
                <p style={{ color: '#cbd5e1', fontSize: 16.5, marginTop: 14, maxWidth: 680 }}>
                  {v.caseBody}
                </p>
              </div>
              <div className="vert-case-stats">
                {v.caseStats.map((st) => (
                  <div className="vert-stat-tile" key={st.value}>
                    <strong>{st.value}</strong>
                    <span>{st.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3-PHASE TIMELINE */}
        <section className="section">
          <div className="container">
            <div className="section-head">
              <span className="kicker">{base.procKicker}</span>
              <h2>{v.deliverablesTitle}</h2>
            </div>
            <div className="cases-grid">
              {v.deliverables.map((d) => (
                <article className="proof-card" key={d.step}>
                  <span className="kicker" style={{ marginBottom: 8 }}>
                    {d.step}
                  </span>
                  <h3>{d.title}</h3>
                  <p>{d.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section" style={{ paddingTop: 10 }}>
          <div className="container faq-grid">
            <div>
              <span className="kicker">{base.faqKicker}</span>
              <h2>{base.faqH2}</h2>
            </div>
            <div>
              {v.faqs.map(([q, a], idx) => (
                <details key={q} open={idx === 0}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* SCOPED CONTACT FORM */}
        <section id="contact" className="section contact-section">
          <div className="container contact-grid">
            <div>
              <span className="kicker">{base.contactKicker}</span>
              <h2>{v.formTitle}</h2>
              <p style={{ color: 'var(--ink-soft)', fontSize: 17, marginTop: 14 }}>{v.formSub}</p>
              <ul className="commit-list">
                {base.commits.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>

              {BOOKING_URL && (
                <div className="direct-booking-card">
                  <h3>{magnet.bookingDirectTitle}</h3>
                  <p>{magnet.bookingDirectSub}</p>
                  <a
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="booking-cta"
                    onClick={() => trackBookingClick('contact')}
                  >
                    {magnet.bookingBtn}
                  </a>
                </div>
              )}
            </div>

            <div className="contact-card">
              <form onSubmit={handleSubmit} noValidate>
                <div className="hp-field" aria-hidden="true">
                  <label htmlFor="vert-website-hp">Website</label>
                  <input
                    id="vert-website-hp"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="form-row">
                  <div className="field">
                    <label htmlFor="v-name">{base.formName}</label>
                    <input
                      id="v-name"
                      required
                      placeholder="Alex Morgan"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="v-email">{base.formEmail}</label>
                    <input
                      id="v-email"
                      type="email"
                      required
                      placeholder="alex@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="field">
                    <label htmlFor="v-company">{base.formCompany}</label>
                    <input
                      id="v-company"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="v-horizon">{base.formHorizon}</label>
                    <select
                      id="v-horizon"
                      value={horizonIdx}
                      onChange={(e) => setHorizonIdx(Number(e.target.value))}
                    >
                      {base.formHorizons.map((h, i) => (
                        <option key={h} value={i}>
                          {h}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="v-message">{base.formMsg}</label>
                  <textarea
                    id="v-message"
                    required
                    placeholder={v.formPlaceholder}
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
                  {submitting ? base.formSending : base.formSubmit}
                </button>

                {submitState.status === 'delivered' && (
                  <div className="form-feedback" role="status" aria-live="polite">
                    <strong>✓ {base.formSuccess}</strong>
                    {BOOKING_URL && (
                      <div>
                        <a
                          href={BOOKING_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="booking-cta"
                          onClick={() => trackBookingClick('post_submit')}
                        >
                          {magnet.bookingBtn}
                        </a>
                      </div>
                    )}
                  </div>
                )}

                {submitState.status === 'fallback' && (
                  <div className="form-feedback" role="status" aria-live="polite">
                    <strong>{base.formSuccess}</strong>{' '}
                    {submitState.mailtoHref && (
                      <a
                        href={submitState.mailtoHref}
                        style={{ textDecoration: 'underline', fontWeight: 700, marginLeft: 4 }}
                      >
                        {base.formFallbackMail}
                      </a>
                    )}
                  </div>
                )}

                {submitState.status === 'error' && (
                  <div className="form-feedback error" role="alert">
                    {base.formName} / {base.formEmail} / {base.formMsg}
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>

        {/* OTHER SOLUTIONS */}
        <section className="section" style={{ paddingBlock: 60 }}>
          <div className="container">
            <h2 style={{ fontSize: 24, marginBottom: 22 }}>{chrome.otherSolutions}</h2>
            <div className="dual-proof" style={{ marginTop: 0, gridTemplateColumns: '1fr 1fr' }}>
              {otherSlugs.map((other) => {
                const oc = VERTICAL_COPY[other][lang]
                return (
                  <Link key={other} href={`/${lang}/${other}`} className="proof-card vert-other-card">
                    <span className="kicker" style={{ marginBottom: 6 }}>
                      {oc.formTopic}
                    </span>
                    <h3>{oc.h1}</h3>
                    <p style={{ marginBottom: 14 }}>{oc.sub}</p>
                    <strong style={{ color: 'var(--accent)', fontSize: 13.5 }}>{oc.cardCta}</strong>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>
      </main>

      <AkemisFooter lang={lang} />
      <AkemisPrivacyBanner lang={lang} />
    </>
  )
}
