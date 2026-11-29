'use client'

import Image from 'next/image'
import Link from 'next/link'
import { V4_DICT, type V4Locale } from '@/lib/v4-i18n'
import { openConsentPreferences } from '@/lib/consent'

interface FooterLabels {
  playbooks: string
  security: string
  privacy: string
  cookies: string
  terms: string
  legal: string
  cookieSettings: string
}

const FOOTER_LABELS: Record<V4Locale, FooterLabels> = {
  en: {
    playbooks: 'Field Playbooks',
    security: 'Security & Trust',
    privacy: 'Privacy Policy',
    cookies: 'Cookies',
    terms: 'Terms',
    legal: 'Legal Notice',
    cookieSettings: 'Cookie Settings',
  },
  fr: {
    playbooks: 'Playbooks Terrain',
    security: 'Sécurité & Confiance',
    privacy: 'Confidentialité',
    cookies: 'Cookies',
    terms: 'CGU',
    legal: 'Mentions légales',
    cookieSettings: 'Préférences cookies',
  },
  es: {
    playbooks: 'Playbooks',
    security: 'Seguridad y Confianza',
    privacy: 'Privacidad',
    cookies: 'Cookies',
    terms: 'Términos',
    legal: 'Aviso legal',
    cookieSettings: 'Ajustes de cookies',
  },
  de: {
    playbooks: 'Praxis-Playbooks',
    security: 'Sicherheit & Vertrauen',
    privacy: 'Datenschutz',
    cookies: 'Cookies',
    terms: 'Nutzungsbedingungen',
    legal: 'Impressum',
    cookieSettings: 'Cookie-Einstellungen',
  },
  'zh-Hans': {
    playbooks: '实战指南',
    security: '安全与信任',
    privacy: '隐私政策',
    cookies: 'Cookie 说明',
    terms: '使用条款',
    legal: '法律声明',
    cookieSettings: '隐私设置',
  },
  'zh-Hant': {
    playbooks: '實戰指南',
    security: '安全與信任',
    privacy: '隱私權政策',
    cookies: 'Cookie 說明',
    terms: '使用條款',
    legal: '法律聲明',
    cookieSettings: '隱私設定',
  },
}

export function AkemisFooter({ lang }: { lang: V4Locale }) {
  const base = V4_DICT[lang]
  const labels = FOOTER_LABELS[lang]

  return (
    <footer>
      <div className="container footer-inner">
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Link href={`/${lang}`} aria-label="Akemis">
            <Image
              src="/images/logo.png"
              alt="Akemis"
              width={115}
              height={28}
              style={{ height: 28, width: 'auto' }}
            />
          </Link>
          <span>{base.footerCopy}</span>
        </div>

        <div className="footer-links">
          <Link href={`/${lang}/playbooks`}>{labels.playbooks}</Link>
          <Link href={`/${lang}/security`}>{labels.security}</Link>
          <Link href={`/${lang}/privacy`}>{labels.privacy}</Link>
          <Link href={`/${lang}/cookies`}>{labels.cookies}</Link>
          <Link href={`/${lang}/terms`}>{labels.terms}</Link>
          <Link href={`/${lang}/legal`}>{labels.legal}</Link>
          <button
            type="button"
            className="footer-link-btn"
            onClick={() => openConsentPreferences()}
          >
            {labels.cookieSettings}
          </button>
          <a href="/llms.txt">llms.txt</a>
          <a href="mailto:contact@akemis.com">contact@akemis.com</a>
        </div>
      </div>
    </footer>
  )
}
