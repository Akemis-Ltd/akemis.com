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
    title: 'Privacy & First-Party Telemetry',
    text: 'We use strictly necessary storage for language preferences and zero third-party ad cookies. May we measure first-party page visits and campaign attribution to improve akemis.com?',
    accept: 'Accept first-party analytics',
    decline: 'Decline (necessary only)',
    privacy: 'Privacy Policy',
    cookies: 'Cookie Notice',
  },
  fr: {
    title: 'Confidentialité & mesure d’audience interne',
    text: 'Nous utilisons uniquement le stockage strictement nécessaire pour votre langue et aucun cookie publicitaire tiers. Autorisez-vous la mesure interne de fréquentation pour améliorer akemis.com ?',
    accept: 'Accepter la mesure interne',
    decline: 'Refuser (nécessaire uniquement)',
    privacy: 'Confidentialité',
    cookies: 'Cookies',
  },
  es: {
    title: 'Privacidad y analítica propia',
    text: 'Solo utilizamos almacenamiento estrictamente necesario para su idioma y ninguna cookie publicitaria de terceros. ¿Permite analítica propia de visitas para mejorar akemis.com?',
    accept: 'Aceptar analítica propia',
    decline: 'Rechazar (solo necesario)',
    privacy: 'Privacidad',
    cookies: 'Cookies',
  },
  de: {
    title: 'Datenschutz & First-Party-Analyse',
    text: 'Wir nutzen technisch notwendigen Speicher für Ihre Sprache und keinerlei Werbe-Cookies Dritter. Dürfen wir datensparsame First-Party-Besuchsstatistiken zur Verbesserung von akemis.com erfassen?',
    accept: 'First-Party-Analyse akzeptieren',
    decline: 'Ablehnen (nur notwendig)',
    privacy: 'Datenschutz',
    cookies: 'Cookie-Hinweis',
  },
  'zh-Hans': {
    title: '隐私与第一方访问统计',
    text: '我们仅使用语言偏好所需的必要存储，绝不使用任何第三方广告 Cookie。您是否允许我们记录第一方访问统计以持续改进 akemis.com？',
    accept: '同意第一方统计',
    decline: '拒绝（仅必要存储）',
    privacy: '隐私政策',
    cookies: 'Cookie 说明',
  },
  'zh-Hant': {
    title: '隱私權與第一方存取統計',
    text: '我們僅使用語言偏好所需的必要儲存，絕不使用任何第三方廣告 Cookie。您是否同意我們記錄第一方存取統計以改進 akemis.com？',
    accept: '同意第一方統計',
    decline: '拒絕（僅必要儲存）',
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
