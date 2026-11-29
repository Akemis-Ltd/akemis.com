'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import type { V4Locale } from '@/lib/v4-i18n'
import {
  CONSENT_OPEN_EVENT,
  readConsent,
  saveConsent,
  type ConsentState,
} from '@/lib/consent'

interface BannerCopy {
  title: string
  text: string
  accept: string
  decline: string
  privacy: string
  cookies: string
}

const BANNER_COPY: Record<V4Locale, BannerCopy> = {
  en: {
    title: 'Privacy & First-Party Measurement',
    text: 'We use zero ad cookies and anonymous cookieless page counts (opt-out below). May we also enable tab-only campaign attribution & interaction metrics to improve akemis.com?',
    accept: 'Accept optional metrics',
    decline: 'Opt out (strictly necessary only)',
    privacy: 'Privacy Policy',
    cookies: 'Cookie Notice',
  },
  fr: {
    title: 'Confidentialité & mesure d’audience interne',
    text: 'Aucun cookie publicitaire. Nous mesurons la fréquentation de façon anonyme sans cookie (refus possible ci-dessous). Autorisez-vous aussi l’attribution de campagne sur l’onglet actif ?',
    accept: 'Accepter les mesures optionnelles',
    decline: 'Tout refuser (nécessaire uniquement)',
    privacy: 'Confidentialité',
    cookies: 'Cookies',
  },
  es: {
    title: 'Privacidad y medición propia',
    text: 'Sin cookies publicitarias y con conteo anónimo sin cookies (puede oponerse abajo). ¿Permite también atribución de campaña en la pestaña actual?',
    accept: 'Aceptar métricas opcionales',
    decline: 'Rechazar todo (solo necesario)',
    privacy: 'Privacidad',
    cookies: 'Cookies',
  },
  de: {
    title: 'Datenschutz & First-Party-Messung',
    text: 'Keine Werbe-Cookies und anonyme, cookie-freie Seitenaufrufe (Widerspruch unten). Dürfen wir zusätzlich tab-gebundene Kampagnen- und Interaktionsmetriken erfassen?',
    accept: 'Optionale Metriken akzeptieren',
    decline: 'Alles ablehnen (nur notwendig)',
    privacy: 'Datenschutz',
    cookies: 'Cookie-Hinweis',
  },
  'zh-Hans': {
    title: '隐私与第一方统计',
    text: '本站不使用任何广告 Cookie，仅进行匿名无 Cookie 访问计数（可随时拒绝）。您是否同时允许当前标签页的来源归因与交互统计？',
    accept: '同意可选统计',
    decline: '全部拒绝（仅必要存储）',
    privacy: '隐私政策',
    cookies: 'Cookie 说明',
  },
  'zh-Hant': {
    title: '隱私權與第一方統計',
    text: '本站不使用任何廣告 Cookie，僅進行匿名無 Cookie 存取計數（可隨時拒絕）。您是否同時允許目前分頁的來源歸因與互動統計？',
    accept: '同意可選統計',
    decline: '全部拒絕（僅必要儲存）',
    privacy: '隱私權政策',
    cookies: 'Cookie 說明',
  },
}

export function AkemisPrivacyBanner({ lang }: { lang: V4Locale }) {
  const [visible, setVisible] = useState(false)
  const copy = BANNER_COPY[lang]

  useEffect(() => {
    const existing = readConsent()
    if (!existing) {
      const timer = setTimeout(() => setVisible(true), 250)
      return () => clearTimeout(timer)
    }
    return undefined
  }, [])

  useEffect(() => {
    const handleOpen = () => setVisible(true)
    window.addEventListener(CONSENT_OPEN_EVENT, handleOpen)
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, handleOpen)
  }, [])

  const choose = (choice: ConsentState) => {
    saveConsent(choice)
    setVisible(false)
  }

  if (!visible) return null

  return (
    <aside
      className="privacy-banner"
      role="dialog"
      aria-label={copy.title}
      aria-live="polite"
    >
      <div className="privacy-banner-body">
        <strong>{copy.title}</strong>
        <p>
          {copy.text}{' '}
          <Link href={`/${lang}/privacy`}>{copy.privacy}</Link> ·{' '}
          <Link href={`/${lang}/cookies`}>{copy.cookies}</Link>
        </p>
      </div>
      <div className="privacy-banner-actions">
        <button
          type="button"
          className="privacy-btn"
          onClick={() => choose('declined')}
        >
          {copy.decline}
        </button>
        <button
          type="button"
          className="privacy-btn privacy-btn-accept"
          onClick={() => choose('accepted')}
        >
          {copy.accept}
        </button>
      </div>
    </aside>
  )
}
