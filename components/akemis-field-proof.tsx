'use client'

import { useState } from 'react'
import type { V4Locale } from '@/lib/v4-i18n'
import { FIELD_PROOF_COPY, type FieldCategory } from '@/lib/v5-field-proof'

const FILTER_ORDER: FieldCategory[] = ['all', 'saas', 'core', 'mcp', 'pilots']

export function AkemisFieldProof({ lang }: { lang: V4Locale }) {
  const copy = FIELD_PROOF_COPY[lang]
  const [activeFilter, setActiveFilter] = useState<FieldCategory>('all')
  const [activeMcpId, setActiveMcpId] = useState<string>(copy.scenarios[0].id)

  const filteredCases = copy.cases.filter((item) => {
    if (activeFilter === 'all') return true
    if (activeFilter === 'mcp') return Boolean(item.hasMcp)
    return item.category === activeFilter
  })

  const activeScenario =
    copy.scenarios.find((s) => s.id === activeMcpId) ?? copy.scenarios[0]

  return (
    <>
      {/* 1. FIELD-PROVEN SYSTEMS PORTFOLIO */}
      <section id="realisations" className="section fp-section">
        <div className="container">
          <div className="section-head">
            <span className="kicker">{copy.portfolioKicker}</span>
            <h2>{copy.portfolioH2}</h2>
            <p>{copy.portfolioP}</p>
          </div>

          <div className="fp-filter-bar" role="group" aria-label={copy.portfolioKicker}>
            {FILTER_ORDER.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`fp-pill ${activeFilter === cat ? 'is-active' : ''}`}
                aria-pressed={activeFilter === cat}
                onClick={() => setActiveFilter(cat)}
              >
                {copy.filterLabels[cat]}
              </button>
            ))}
          </div>

          <div className="fp-grid">
            {filteredCases.map((item) => (
              <article className="fp-card" key={item.id}>
                <div className="fp-card-top">
                  <span className="fp-replaced">{item.replacedLabel}</span>
                  <div className="fp-badges">
                    {item.hasMcp && <span className="fp-badge fp-badge-mcp">{copy.mcpTag}</span>}
                    <span className="fp-badge">{item.statusBadge}</span>
                  </div>
                </div>

                <h3>{item.title}</h3>
                <div className="fp-sector">{item.sector}</div>
                <p className="fp-summary">{item.summary}</p>

                <ul className="fp-highlights">
                  {item.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>

                <div className="fp-lesson">
                  <strong>{copy.lessonLabel}:</strong> {item.lesson}
                </div>
              </article>
            ))}
          </div>

          <div className="fp-rd-strip">
            <span className="fp-rd-badge">{copy.rdBadge}</span>
            <div>
              <strong>{copy.rdTitle}</strong>
              <p>{copy.rdText}</p>
            </div>
          </div>

          <p className="fp-confidential-note">{copy.confidentialNote}</p>
        </div>
      </section>

      {/* 2. AI-OPERABLE APPS (NATIVE MCP) + DATA SOVEREIGNTY TIERS */}
      <section id="mcp" className="section fp-mcp-section">
        <div className="container">
          <div className="section-head">
            <span className="kicker">{copy.mcpKicker}</span>
            <h2>{copy.mcpH2}</h2>
            <p>{copy.mcpP}</p>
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
                  {activeScenario.mcpTools.map((tool) => (
                    <code key={tool}>{tool}</code>
                  ))}
                </div>
              </div>
              <p className="fp-chat-outcome">{activeScenario.chatOutcome}</p>
            </div>
          </div>

          <p className="fp-guardrail-banner">{copy.guardrailNote}</p>

          {/* 3 Data Sovereignty Tiers */}
          <div className="fp-sovereignty-block">
            <span className="kicker">{copy.sovereigntyKicker}</span>
            <h3>{copy.sovereigntyH3}</h3>
            <div className="fp-tiers-grid">
              {copy.tiers.map((tier) => (
                <article className="fp-tier-card" key={tier.title}>
                  <span className="fp-tier-badge">{tier.badge}</span>
                  <h4>{tier.title}</h4>
                  <div className="fp-tier-touch">{tier.llmTouch}</div>
                  <p>{tier.summary}</p>
                  <div className="fp-tier-best">{tier.bestFor}</div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. FIELD METHODOLOGY + REAL 1-PAGE DECISION CARD + HONEST LESSONS */}
      <section id="methode-terrain" className="section fp-method-section">
        <div className="container">
          <div className="section-head">
            <span className="kicker">{copy.methodKicker}</span>
            <h2>{copy.methodH2}</h2>
            <p>{copy.methodP}</p>
          </div>

          <div className="fp-compare-grid">
            {copy.compareCards.map((card) => (
              <article
                key={card.title}
                className={`fp-compare-card fp-tone-${card.tone}`}
              >
                <span className="fp-compare-badge">{card.badge}</span>
                <h3>{card.title}</h3>
                <ul>
                  {card.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {/* Real 1-Page Feature Decision Card + Field Notes */}
          <div className="fp-method-lower">
            <article className="fp-decision-card">
              <div className="fp-decision-top">
                <span className="fp-decision-badge">{copy.decisionCard.badge}</span>
                <span className="fp-decision-meta">{copy.decisionCard.meta}</span>
              </div>
              <h3>{copy.decisionCard.title}</h3>

              <div className="fp-dc-block">
                <small>{copy.decisionCard.triggerLabel}</small>
                <p>{copy.decisionCard.triggerText}</p>
              </div>

              <div className="fp-dc-block">
                <small>{copy.decisionCard.rulesLabel}</small>
                <ul>
                  {copy.decisionCard.rules.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>

              <div className="fp-dc-block fp-dc-oos">
                <small>{copy.decisionCard.outOfScopeLabel}</small>
                <p>{copy.decisionCard.outOfScope}</p>
              </div>

              <div className="fp-dc-block">
                <small>{copy.decisionCard.checksLabel}</small>
                <ol>
                  {copy.decisionCard.checks.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ol>
              </div>
            </article>

            <div className="fp-notes-col">
              <h3>{copy.fieldNotesTitle}</h3>
              <div className="fp-notes-list">
                {copy.fieldNotes.map((note, idx) => (
                  <article className="fp-note-item" key={note.title}>
                    <span className="fp-note-num">0{idx + 1}</span>
                    <div>
                      <h4>{note.title}</h4>
                      <p>{note.body}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
