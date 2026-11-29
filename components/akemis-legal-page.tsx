'use client'

import { useSyncExternalStore } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { V4_DICT, type V4Locale } from '@/lib/v4-i18n'
import { getLegalDoc, LEGAL_CHROME, type LegalSlug } from '@/lib/v5-legal'
import {
  CONSENT_CHANGE_EVENT,
  readConsent,
  saveConsent,
  type ConsentState,
} from '@/lib/consent'
import { AkemisFooter } from './akemis-footer'
import { AkemisPrivacyBanner } from './akemis-privacy-banner'

function subscribeConsent(callback: () => void) {
  window.addEventListener(CONSENT_CHANGE_EVENT, callback)
  return () => window.removeEventListener(CONSENT_CHANGE_EVENT, callback)
}

const LANG_OPTIONS: Array<{ value: V4Locale; label: string }> = [
  { value: 'en', label: 'EN · English' },
  { value: 'fr', label: 'FR · Français' },
  { value: 'es', label: 'ES · Español' },
  { value: 'de', label: 'DE · Deutsch' },
  { value: 'zh-Hans', label: '简中 · 简体中文' },
  { value: 'zh-Hant', label: '繁中 · 繁體中文' },
]

export function AkemisLegalPage({
  lang,
  slug,
}: {
  lang: V4Locale
  slug: LegalSlug
}) {
  const router = useRouter()
  const base = V4_DICT[lang]
  const chrome = LEGAL_CHROME[lang]
  const doc = getLegalDoc(lang, slug)
  const consent = useSyncExternalStore(subscribeConsent, readConsent, () => null)

  const handleLanguageChange = (nextLang: V4Locale) => {
    try {
      window.localStorage.setItem('akemis_lang', nextLang)
      document.cookie = `akemis_lang=${nextLang}; path=/; max-age=31536000; samesite=lax`
    } catch {
      // ignore
    }
    router.push(`/${nextLang}/${slug}`)
  }

  const updateConsent = (next: ConsentState) => {
    saveConsent(next)
  }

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

          <nav className="nav" aria-label="Compliance navigation">
            {chrome.navLinks.map((item) => (
              <Link
                key={item.slug}
                href={`/${lang}/${item.slug}`}
                style={item.slug === slug ? { color: 'var(--navy)', fontWeight: 800 } : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header-right">
            <div className="lang-picker" title="Language / Langue">
              <span aria-hidden="true">🌐</span>
              <label htmlFor="legal-lang-select" className="sr-only">
                Language
              </label>
              <select
                id="legal-lang-select"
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
            <Link href={`/${lang}`} className="btn btn-primary">
              {chrome.backHome}
            </Link>
          </div>
        </div>
      </header>

      <main id="main" className="section pb-article-section">
        <article className="container pb-article-wrap">
          <div className="pb-meta-row">
            <span className="fp-replaced">{doc.kicker}</span>
            <span className="fp-badge">{doc.effectiveDate}</span>
          </div>

          <h1 className="pb-h1">{doc.title}</h1>
          <p className="pb-lead">{doc.subtitle}</p>

          {/* Quick switch pills across all 5 compliance docs */}
          <div className="fp-filter-bar" style={{ marginTop: 18 }}>
            {chrome.navLinks.map((item) => (
              <Link
                key={item.slug}
                href={`/${lang}/${item.slug}`}
                className={`fp-pill ${item.slug === slug ? 'is-active' : ''}`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {doc.showConsentControls && (
            <section className="legal-consent-box" aria-live="polite">
              <strong>{chrome.consentBoxTitle}</strong>
              <p>
                {consent === 'accepted'
                  ? chrome.consentStatusAccepted
                  : consent === 'declined'
                    ? chrome.consentStatusDeclined
                    : chrome.consentStatusUnset}
              </p>
              <div className="legal-consent-actions">
                <button
                  type="button"
                  className={`privacy-btn ${consent === 'declined' ? 'is-selected' : ''}`}
                  onClick={() => updateConsent('declined')}
                >
                  {chrome.consentDeclineBtn}
                </button>
                <button
                  type="button"
                  className={`privacy-btn privacy-btn-accept ${consent === 'accepted' ? 'is-selected' : ''}`}
                  onClick={() => updateConsent('accepted')}
                >
                  {chrome.consentAcceptBtn}
                </button>
              </div>
            </section>
          )}

          <div className="pb-body">
            {doc.sections.map((sec) => (
              <section key={sec.heading} className="pb-sec">
                <h2>{sec.heading}</h2>
                {sec.paragraphs?.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {sec.bullets && (
                  <ul>
                    {sec.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
                {sec.table && (
                  <div className="table-wrap" style={{ marginTop: 14 }}>
                    <table>
                      <thead>
                        <tr>
                          {sec.table.headers.map((h) => (
                            <th key={h}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {sec.table.rows.map((row, idx) => (
                          <tr key={`${sec.heading}-${idx}`}>
                            {row.map((cell, ci) => (
                              <td key={`${sec.heading}-${idx}-${ci}`}>
                                {ci === 0 ? <strong>{cell}</strong> : cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}
          </div>

          <div className="legal-contact-bar">
            {chrome.contactPrompt}{' '}
            <a href="mailto:contact@akemis.com">contact@akemis.com</a>
          </div>
        </article>
      </main>

      <AkemisFooter lang={lang} />
      <AkemisPrivacyBanner lang={lang} />
    </>
  )
}
