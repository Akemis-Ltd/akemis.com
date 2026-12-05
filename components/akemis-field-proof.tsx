'use client'

import { useState } from 'react'
import Link from 'next/link'
import type { V4Locale } from '@/lib/v4-i18n'
import { PLAYBOOKS_BUNDLE } from '@/lib/v5-playbooks'

export function AkemisFieldProof({ lang }: { lang: V4Locale }) {
  const copy = PLAYBOOKS_BUNDLE[lang]
  const [activeMcpId, setActiveMcpId] = useState<string>(copy.scenarios[0].id)

  const activeScenario =
    copy.scenarios.find((s) => s.id === activeMcpId) ?? copy.scenarios[0]

  const featuredEntries = copy.entries.slice(0, 4)
  const isPlainBusinessMode = lang === 'en' || lang === 'fr'
  const securityBtnLabel = lang === 'fr' ? 'Sécurité & Confidentialité →' : 'Security & Privacy →'

  return (
    <>
      {/* 1. COMPACT PROVEN ARCHITECTURE PATTERNS (4 SCANNABLE CARDS — NO VENDOR TRADEMARKS) */}
      <section id="realisations" className="section fp-section">
        <div className="container">
          <div className="section-head">
            <span className="kicker">{copy.patternsKicker}</span>
            <h2>{copy.patternsH2}</h2>
            <p>{copy.patternsSub}</p>
          </div>

          <div className="fp-compact-grid">
            {copy.patterns.map((p) => (
              <Link
                key={`${p.category}-${p.title}`}
                href={`/${lang}/playbooks/${p.slug}`}
                className="fp-compact-card"
              >
                <div className="fp-card-top">
                  <span className="fp-replaced">{p.category}</span>
                  <span className="fp-badge">{p.badge}</span>
                </div>
                <h3>{p.title}</h3>
                <p>{p.line}</p>
                <span className="fp-inline-link">{copy.readPlaybookLabel}</span>
              </Link>
            ))}
          </div>

          <div className="fp-center-action">
            <Link href={`/${lang}/playbooks`} className="btn btn-glass">
              {copy.patternsCta}
            </Link>
          </div>
        </div>
      </section>

      {/* 2. AI-OPERABLE APPS (NATIVE MCP) + COMPACT DATA SOVEREIGNTY BAR */}
      <section id="mcp" className="section fp-mcp-section">
        <div className="container">
          <div className="section-head">
            <span className="kicker">{copy.mcpKicker}</span>
            <h2>{copy.mcpH2}</h2>
            <p>{copy.mcpSub}</p>
          </div>

          <div className="fp-mcp-tabs" role="tablist" aria-label={copy.mcpKicker}>
            {copy.scenarios.map((sc) => (
              <button
                key={sc.id}
                type="button"
                role="tab"
                aria-selected={activeScenario.id === sc.id}
                className={`fp-mcp-tab ${activeScenario.id === sc.id ? 'is-active' : ''}`}
                onClick={() => setActiveMcpId(sc.id)}
              >
                {sc.tab}
              </button>
            ))}
          </div>

          <div className="fp-mcp-split" aria-live="polite">
            <div className="fp-pane fp-pane-ui">
              <div className="fp-pane-head">
                <span className="fp-dot fp-dot-blue" />
                <span>{copy.uiPaneLabel}</span>
              </div>
              <h4>{activeScenario.uiTitle}</h4>
              <div className="fp-ui-rows">
                {activeScenario.uiRows.map((row) => (
                  <div className="fp-ui-row" key={row.label}>
                    <div>
                      <strong>{row.label}</strong>
                      <span>{row.status}</span>
                    </div>
                    <span className="fp-ui-val">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="fp-pane fp-pane-chat">
              <div className="fp-pane-head">
                <span className="fp-dot fp-dot-mint" />
                <span>{copy.chatPaneLabel}</span>
              </div>
              <blockquote className="fp-chat-prompt">{activeScenario.chatPrompt}</blockquote>
              <div className="fp-tools-box">
                <small>{copy.toolsLabel}</small>
                <div className="fp-tool-chips">
                  {activeScenario.mcpTools.map((tool) =>
                    isPlainBusinessMode ? (
                      <span className="fp-step-chip" key={tool}>
                        ✓ {tool}
                      </span>
                    ) : (
                      <code key={tool}>{tool}</code>
                    )
                  )}
                </div>
              </div>
              <p className="fp-chat-outcome">{activeScenario.chatOutcome}</p>
            </div>
          </div>

          <p className="fp-guardrail-banner">{copy.guardrailNote}</p>

          {/* Compact 3-Tier Data Sovereignty Strip */}
          <div className="fp-sovereignty-block">
            <div className="fp-sov-head">
              <h3>{copy.sovereigntyHeading}</h3>
              <Link href={`/${lang}/security`} className="fp-sov-link">
                {copy.sovereigntyLinkLabel}
              </Link>
            </div>
            <div className="fp-tiers-grid">
              {copy.tiers.map((tier) => (
                <article className="fp-tier-card" key={tier.title}>
                  <span className="fp-tier-badge">{tier.badge}</span>
                  <h4>{tier.title}</h4>
                  <div className="fp-tier-touch">{tier.llmTouch}</div>
                  <p>{tier.summary}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. TECHNICAL / IT BRIDGE (EN/FR) OR FEATURED PLAYBOOKS STRIP */}
      {isPlainBusinessMode ? (
        <section id="playbooks" className="section fp-tech-bridge-section">
          <div className="container">
            <div className="fp-tech-bar">
              <div>
                <span className="kicker" style={{ marginBottom: 6 }}>
                  {copy.featuredKicker}
                </span>
                <h3>{copy.featuredH2}</h3>
              </div>
              <div className="fp-tech-actions">
                <Link href={`/${lang}/playbooks`} className="btn btn-glass">
                  {copy.featuredAllBtn}
                </Link>
                <Link href={`/${lang}/security`} className="btn btn-glass">
                  {securityBtnLabel}
                </Link>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section id="playbooks" className="section fp-featured-section">
          <div className="container">
            <div className="fp-featured-head">
              <div>
                <span className="kicker">{copy.featuredKicker}</span>
                <h2>{copy.featuredH2}</h2>
              </div>
              <Link href={`/${lang}/playbooks`} className="btn btn-glass">
                {copy.featuredAllBtn}
              </Link>
            </div>

            <div className="fp-compact-grid">
              {featuredEntries.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${lang}/playbooks/${item.slug}`}
                  className="fp-compact-card"
                >
                  <div className="fp-card-top">
                    <span className="fp-replaced">{item.kindLabel} · {item.tag}</span>
                    <span className="fp-badge">{item.readTime}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <span className="fp-inline-link">{copy.readPlaybookLabel}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
