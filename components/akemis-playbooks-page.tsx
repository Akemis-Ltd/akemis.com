'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ROI_MAGNET_COPY, V4_DICT, type V4Locale } from '@/lib/v4-i18n'
import {
  getPlaybookEntry,
  PLAYBOOKS_BUNDLE,
  type PlaybookKind,
  type PlaybookSlug,
} from '@/lib/v5-playbooks'
import { LEGAL_CHROME } from '@/lib/v5-legal'
import { canTrackCookielessPageview } from '@/lib/consent'
import { AkemisFooter } from './akemis-footer'
import { AkemisPrivacyBanner } from './akemis-privacy-banner'

const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL || ''

const LANG_OPTIONS: Array<{ value: V4Locale; label: string }> = [
  { value: 'en', label: 'EN · English' },
  { value: 'fr', label: 'FR · Français' },
  { value: 'es', label: 'ES · Español' },
  { value: 'de', label: 'DE · Deutsch' },
  { value: 'zh-Hans', label: '简中 · 简体中文' },
  { value: 'zh-Hant', label: '繁中 · 繁體中文' },
]

export function AkemisPlaybooksPage({
  lang,
  slug,
}: {
  lang: V4Locale
  slug?: PlaybookSlug
}) {
  const router = useRouter()
  const base = V4_DICT[lang]
  const magnet = ROI_MAGNET_COPY[lang]
  const bundle = PLAYBOOKS_BUNDLE[lang]

  const [kindFilter, setKindFilter] = useState<PlaybookKind>('all')
  const [answers, setAnswers] = useState<Record<string, boolean>>({
    seats: true,
    excel: true,
    champion: true,
    erp: false,
    mcp: true,
  })

  useEffect(() => {
    if (typeof window === 'undefined' || !canTrackCookielessPageview()) return
    fetch('/api/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        eventType: 'pageview',
        lang,
        path: slug ? `/${lang}/playbooks/${slug}` : `/${lang}/playbooks`,
        referrer: document.referrer || undefined,
      }),
      keepalive: true,
    }).catch(() => {})
  }, [lang, slug])

  const handleLanguageChange = (nextLang: V4Locale) => {
    try {
      window.localStorage.setItem('akemis_lang', nextLang)
      document.cookie = `akemis_lang=${nextLang}; path=/; max-age=31536000; samesite=lax`
    } catch {
      // ignore
    }
    router.push(slug ? `/${nextLang}/playbooks/${slug}` : `/${nextLang}/playbooks`)
  }

  const score = bundle.diagnostic.questions.reduce(
    (sum, q) => sum + (answers[q.id] ? q.weight : 0),
    0
  )
  const recommendation =
    score >= 6
      ? bundle.diagnostic.resultSwap
      : score >= 3 || answers.erp
        ? bundle.diagnostic.resultWrap
        : bundle.diagnostic.resultKeep

  const activeEntry = slug ? getPlaybookEntry(lang, slug) : null
  const filteredEntries = bundle.entries.filter(
    (e) => kindFilter === 'all' || e.kind === kindFilter
  )
  const otherEntries = activeEntry
    ? bundle.entries.filter((e) => e.slug !== activeEntry.slug).slice(0, 3)
    : []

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

          <nav className="nav" aria-label="Playbooks navigation">
            <Link href={`/${lang}`}>{bundle.backHome}</Link>
            <Link href={`/${lang}/playbooks`}>{bundle.navPlaybooks}</Link>
            <Link href={`/${lang}/security`}>
              {LEGAL_CHROME[lang].navLinks.find((n) => n.slug === 'security')?.label ?? 'Security'}
            </Link>
            <Link href={`/${lang}#roi`}>{base.navRoi}</Link>
          </nav>

          <div className="header-right">
            <div className="lang-picker" title="Language / Langue">
              <span aria-hidden="true">🌐</span>
              <label htmlFor="pb-lang-select" className="sr-only">
                Language
              </label>
              <select
                id="pb-lang-select"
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
              >
                {magnet.bookingShort}
              </a>
            )}
            <Link href={`/${lang}#contact`} className="btn btn-primary">
              {base.navCta}
            </Link>
          </div>
        </div>
      </header>

      <main id="main">
        {activeEntry ? (
          /* INDIVIDUAL PLAYBOOK PAGE */
          <article className="section pb-article-section">
            <div className="container pb-article-wrap">
              <div className="pb-article-top">
                <Link href={`/${lang}/playbooks`} className="pb-back-link">
                  {bundle.backHub}
                </Link>
                <button
                  type="button"
                  className="pb-print-btn"
                  onClick={() => window.print()}
                >
                  {bundle.printBtn}
                </button>
              </div>

              <div className="pb-meta-row">
                <span className="fp-replaced">
                  {activeEntry.kindLabel} · {activeEntry.tag}
                </span>
                <span className="fp-badge">{activeEntry.readTime}</span>
              </div>

              <h1 className="pb-h1">{activeEntry.title}</h1>
              <p className="pb-lead">{activeEntry.summary}</p>

              <aside className="pb-takeaways">
                <small>{bundle.takeawaysLabel}</small>
                <ul>
                  {activeEntry.keyTakeaways.map((tk) => (
                    <li key={tk}>{tk}</li>
                  ))}
                </ul>
              </aside>

              <div className="pb-body">
                {activeEntry.sections.map((sec) => (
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
                    {sec.callout && (
                      <div className="fp-lesson">
                        <strong>{sec.callout.label}:</strong> {sec.callout.text}
                      </div>
                    )}
                  </section>
                ))}

                {activeEntry.showDecisionCard && (
                  <article className="fp-decision-card" style={{ marginTop: 28 }}>
                    <div className="fp-decision-top">
                      <span className="fp-decision-badge">{bundle.decisionCard.badge}</span>
                      <span className="fp-decision-meta">{bundle.decisionCard.meta}</span>
                    </div>
                    <h3>{bundle.decisionCard.title}</h3>
                    <div className="fp-dc-block">
                      <small>{bundle.decisionCard.triggerLabel}</small>
                      <p>{bundle.decisionCard.triggerText}</p>
                    </div>
                    <div className="fp-dc-block">
                      <small>{bundle.decisionCard.rulesLabel}</small>
                      <ul>
                        {bundle.decisionCard.rules.map((r) => (
                          <li key={r}>{r}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="fp-dc-block fp-dc-oos">
                      <small>{bundle.decisionCard.outOfScopeLabel}</small>
                      <p>{bundle.decisionCard.outOfScope}</p>
                    </div>
                    <div className="fp-dc-block">
                      <small>{bundle.decisionCard.checksLabel}</small>
                      <ol>
                        {bundle.decisionCard.checks.map((c) => (
                          <li key={c}>{c}</li>
                        ))}
                      </ol>
                    </div>
                  </article>
                )}
              </div>

              <div className="pb-cta-banner">
                <div>
                  <h3>{bundle.ctaBannerTitle}</h3>
                  <p>{bundle.ctaBannerSub}</p>
                </div>
                <div className="pb-cta-actions">
                  {BOOKING_URL && (
                    <a
                      href={BOOKING_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                    >
                      {magnet.bookingShort}
                    </a>
                  )}
                  <Link href={`/${lang}#contact`} className="btn btn-glass">
                    {bundle.ctaBannerContact}
                  </Link>
                </div>
              </div>

              <div className="pb-next-block">
                <h3>{bundle.nextPlaybooksLabel}</h3>
                <div className="fp-compact-grid">
                  {otherEntries.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/${lang}/playbooks/${item.slug}`}
                      className="fp-compact-card"
                    >
                      <div className="fp-card-top">
                        <span className="fp-replaced">{item.kindLabel}</span>
                        <span className="fp-badge">{item.readTime}</span>
                      </div>
                      <h3>{item.title}</h3>
                      <p>{item.summary}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ) : (
          /* FIELD PLAYBOOKS HUB */
          <>
            <section className="vert-hero">
              <div className="container">
                <Link href={`/${lang}`} className="vert-breadcrumb">
                  {bundle.backHome}
                </Link>
                <div style={{ marginTop: 18 }}>
                  <span className="eyebrow">
                    <span className="eyebrow-dot" />
                    <span>{bundle.hubKicker}</span>
                  </span>
                </div>
                <h1 style={{ maxWidth: 820 }}>{bundle.hubTitle}</h1>
                <p className="hero-sub" style={{ maxWidth: 740 }}>
                  {bundle.hubSub}
                </p>
              </div>
            </section>

            <section className="section">
              <div className="container">
                <div className="fp-filter-bar" role="group" aria-label={bundle.hubTitle}>
                  {(
                    [
                      ['all', bundle.filterAll],
                      ['brief', bundle.filterBriefs],
                      ['case', bundle.filterCases],
                    ] as const
                  ).map(([k, label]) => (
                    <button
                      key={k}
                      type="button"
                      className={`fp-pill ${kindFilter === k ? 'is-active' : ''}`}
                      aria-pressed={kindFilter === k}
                      onClick={() => setKindFilter(k)}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <div className="fp-grid">
                  {filteredEntries.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/${lang}/playbooks/${item.slug}`}
                      className="fp-card fp-card-link"
                    >
                      <div className="fp-card-top">
                        <span className="fp-replaced">
                          {item.kindLabel} · {item.tag}
                        </span>
                        <span className="fp-badge">{item.readTime}</span>
                      </div>
                      <h3>{item.title}</h3>
                      <p className="fp-summary">{item.summary}</p>
                      <ul className="fp-highlights">
                        {item.keyTakeaways.slice(0, 2).map((tk) => (
                          <li key={tk}>{tk}</li>
                        ))}
                      </ul>
                      <span className="fp-inline-link">{bundle.readPlaybookLabel}</span>
                    </Link>
                  ))}
                </div>

                <div className="fp-rd-strip">
                  <span className="fp-rd-badge">{bundle.rdBadge}</span>
                  <div>
                    <p>{bundle.rdText}</p>
                  </div>
                </div>
                <p className="fp-confidential-note">{bundle.confidentialNote}</p>

                {/* INTERACTIVE 60-SECOND BUILD VS KEEP DIAGNOSTIC */}
                <div className="diag-card">
                  <div className="diag-left">
                    <span className="kicker">{bundle.diagnostic.kicker}</span>
                    <h2>{bundle.diagnostic.title}</h2>
                    <p>{bundle.diagnostic.subtitle}</p>
                    <div className="diag-questions">
                      {bundle.diagnostic.questions.map((q) => {
                        const checked = Boolean(answers[q.id])
                        return (
                          <div className="diag-row" key={q.id}>
                            <span>{q.text}</span>
                            <div className="diag-toggle" role="group" aria-label={q.text}>
                              <button
                                type="button"
                                className={checked ? 'is-on' : ''}
                                aria-pressed={checked}
                                onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: true }))}
                              >
                                {bundle.diagnostic.yesLabel}
                              </button>
                              <button
                                type="button"
                                className={!checked ? 'is-on' : ''}
                                aria-pressed={!checked}
                                onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: false }))}
                              >
                                {bundle.diagnostic.noLabel}
                              </button>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  <div className="diag-output" aria-live="polite">
                    <span className="fp-tier-badge">{recommendation.badge}</span>
                    <h3>{recommendation.title}</h3>
                    <p>{recommendation.advice}</p>
                    <div className="diag-actions">
                      <Link href={`/${lang}#contact`} className="btn btn-primary">
                        {bundle.diagnostic.ctaBtn}
                      </Link>
                      {BOOKING_URL && (
                        <a
                          href={BOOKING_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-glass"
                          style={{ color: '#fff', borderColor: 'rgba(255,255,255,0.3)' }}
                        >
                          {magnet.bookingShort}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      <AkemisFooter lang={lang} />
      <AkemisPrivacyBanner lang={lang} />
    </>
  )
}
