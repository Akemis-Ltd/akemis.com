import type { V4Locale } from './v4-i18n'

export const PLAYBOOK_SLUGS = [
  'ai-operable-apps-mcp',
  'data-sovereignty-tiers',
  'build-vs-keep-saas',
  'unified-internal-platforms',
  'multi-currency-finance-ledger',
  'erp-companion-without-rip-and-replace',
] as const

export type PlaybookSlug = (typeof PLAYBOOK_SLUGS)[number]
export type PlaybookKind = 'all' | 'brief' | 'case'

export function isPlaybookSlug(val: string): val is PlaybookSlug {
  return (PLAYBOOK_SLUGS as readonly string[]).includes(val)
}

export interface CompactPatternCard {
  category: string
  badge: string
  title: string
  line: string
  slug: PlaybookSlug
}

export interface McpScenario {
  id: string
  tab: string
  uiTitle: string
  uiRows: Array<{ label: string; value: string; status: string }>
  chatPrompt: string
  mcpTools: string[]
  chatOutcome: string
}

export interface SovereigntyTier {
  badge: string
  title: string
  llmTouch: string
  summary: string
}

export interface PlaybookSection {
  heading: string
  paragraphs?: string[]
  bullets?: string[]
  callout?: { label: string; text: string }
}

export interface PlaybookEntry {
  slug: PlaybookSlug
  kind: Exclude<PlaybookKind, 'all'>
  kindLabel: string
  readTime: string
  tag: string
  title: string
  metaTitle: string
  metaDesc: string
  summary: string
  keyTakeaways: string[]
  sections: PlaybookSection[]
  showDecisionCard?: boolean
}

export interface DiagnosticCopy {
  kicker: string
  title: string
  subtitle: string
  questions: Array<{ id: string; text: string; weight: number }>
  yesLabel: string
  noLabel: string
  resultKeep: { badge: string; title: string; advice: string }
  resultWrap: { badge: string; title: string; advice: string }
  resultSwap: { badge: string; title: string; advice: string }
  ctaBtn: string
}

export interface DecisionCardSample {
  badge: string
  title: string
  meta: string
  triggerLabel: string
  triggerText: string
  rulesLabel: string
  rules: string[]
  outOfScopeLabel: string
  outOfScope: string
  checksLabel: string
  checks: string[]
}

export interface PlaybooksBundle {
  navMcp: string
  navPlaybooks: string

  // Compact homepage strip (dieted down!)
  patternsKicker: string
  patternsH2: string
  patternsSub: string
  patternsCta: string
  patterns: CompactPatternCard[]

  mcpKicker: string
  mcpH2: string
  mcpSub: string
  uiPaneLabel: string
  chatPaneLabel: string
  toolsLabel: string
  guardrailNote: string
  scenarios: McpScenario[]
  sovereigntyHeading: string
  sovereigntyLinkLabel: string
  tiers: SovereigntyTier[]

  featuredKicker: string
  featuredH2: string
  featuredAllBtn: string
  readPlaybookLabel: string

  // Dedicated /playbooks hub & detail chrome
  hubKicker: string
  hubTitle: string
  hubSub: string
  confidentialNote: string
  filterAll: string
  filterBriefs: string
  filterCases: string
  backHome: string
  backHub: string
  printBtn: string
  takeawaysLabel: string
  nextPlaybooksLabel: string
  ctaBannerTitle: string
  ctaBannerSub: string
  ctaBannerContact: string
  rdBadge: string
  rdText: string

  diagnostic: DiagnosticCopy
  decisionCard: DecisionCardSample
  entries: PlaybookEntry[]
}

const EN_BUNDLE: PlaybooksBundle = {
  navMcp: 'AI-Operable (MCP)',
  navPlaybooks: 'Field Playbooks',

  patternsKicker: 'PROVEN IN THE FIELD · ANONYMIZED PATTERNS',
  patternsH2: 'Real internal platforms — without the seat tax',
  patternsSub:
    'Built for cross-border teams where generic SaaS hits permission walls, license creep, or spreadsheet workarounds. No third-party vendor names — just the operational architectures we ship.',
  patternsCta: 'Explore all Field Playbooks →',
  patterns: [
    {
      category: 'Knowledge & Compliance',
      badge: 'Production · MCP',
      title: 'Owned Enterprise Wiki & ISO 27001 Hub',
      line: 'Per-page private storage, external auditor passwordless SSO, and grounded AI authoring.',
      slug: 'unified-internal-platforms',
    },
    {
      category: 'HR & Talent Ops',
      badge: 'Production · MCP',
      title: 'Performance, 1:1s & Recruitment ATS',
      line: 'Regional office boundaries, independent HR approval gates, and fail-closed SSO.',
      slug: 'unified-internal-platforms',
    },
    {
      category: 'Finance Operations',
      badge: 'Live · Our Own System',
      title: 'Multi-Currency Ledger & Bank Matching',
      line: 'Automated multi-bank reconciliation, contractor portal, 855+ tests, and live MCP.',
      slug: 'multi-currency-finance-ledger',
    },
    {
      category: 'ERP Modernization',
      badge: 'Active Pilot · EU',
      title: 'Legacy ERP Companion & Order Intake',
      line: 'Keeps statutory fiscal ERP untouched while adding modern web & messaging workflows.',
      slug: 'erp-companion-without-rip-and-replace',
    },
  ],

  mcpKicker: 'THE POST-SAAS ADVANTAGE · NATIVE MCP',
  mcpH2: 'Don’t just replace SaaS — make your app AI-operable',
  mcpSub:
    'Every owned application Akemis builds exposes one audited service layer to both a clean Web UI and a permissioned MCP server — so authorized staff can run cross-system operations directly from Claude or ChatGPT under the exact same RBAC rules.',
  uiPaneLabel: 'Owned Web App UI · Structured & Deterministic',
  chatPaneLabel: 'Same App via Claude / ChatGPT · Authenticated MCP',
  toolsLabel: 'Permissioned MCP calls executed',
  guardrailNote:
    'Same user OAuth identity, same office/role permissions, deterministic math, and full audit log across UI and chat.',
  scenarios: [
    {
      id: 'finance',
      tab: 'Finance & Ledger',
      uiTitle: 'Multi-Currency Reconciliation & Invoicing',
      uiRows: [
        { label: 'INV-2026-0148 · EUR', value: '€18,400', status: 'Matched · Bank A' },
        { label: 'INV-2026-0151 · USD', value: '$12,950', status: 'Unmatched · 9d' },
        { label: 'Contractor Batch · Nov', value: '€14,200', status: 'Pending CFO sign-off' },
      ],
      chatPrompt:
        '“Cross-check unpaid EUR & USD invoices against this week’s bank feeds, flag anything > 7 days overdue, and draft polite reminders without sending.”',
      mcpTools: ['invoices_list(UNPAID)', 'reconciliation_unmatched()', 'email_drafts_create()'],
      chatOutcome:
        'Cross-references 2 banks + 47 invoices in 6 seconds, isolates FX variance, and saves 1 review-ready draft waiting for human sign-off.',
    },
    {
      id: 'compliance',
      tab: 'Wiki & ISO 27001',
      uiTitle: 'Owned Knowledge Base + Compliance Hub',
      uiRows: [
        { label: 'Access Control Policy v3.2', value: 'ISO A.5.15', status: 'Verified · Q4' },
        { label: 'Cloud Vendor Review', value: 'Risk: Low', status: 'Due in 12d' },
        { label: 'EU/HK Onboarding SOP', value: 'Wiki', status: 'Published' },
      ],
      chatPrompt:
        '“Find ISO 27001 controls with evidence older than 90 days, pull the matching policy pages from our wiki, and prepare an auditor readiness summary.”',
      mcpTools: ['isms_controls_due()', 'wiki_search(iso27001)', 'isms_report_draft()'],
      chatOutcome:
        'Bridges compliance records and internal policies in one conversation — producing a cited gap list impossible to click together in siloed SaaS.',
    },
    {
      id: 'hr',
      tab: 'HR & Goals',
      uiTitle: 'Owned Goals, 1:1s & Placement Pipeline',
      uiRows: [
        { label: 'Q4 Goal Sign-Offs · EMEA', value: '42 / 48', status: '6 pending' },
        { label: '1:1 Coverage · Ops Team', value: '91%', status: 'On track' },
        { label: 'Open Role · Systems Lead', value: '3 finalists', status: 'Role-scoped SSO' },
      ],
      chatPrompt:
        '“Summarize Q4 goal progress for my regional office, highlight anyone without a 1:1 in 30 days, and draft agenda talking points.”',
      mcpTools: ['goals_office_summary()', 'one_on_ones_coverage(30d)'],
      chatOutcome:
        'Strictly bounded by the manager’s SSO office scope — zero cross-department leakage, instant executive briefing.',
    },
  ],
  sovereigntyHeading: 'Concerned about exposing business data to LLMs? Pick your sovereignty tier:',
  sovereigntyLinkLabel: 'Read Security & Privacy architecture →',
  tiers: [
    {
      badge: 'Tier 1 · Default',
      title: 'Zero-LLM Runtime',
      llmTouch: '0 bytes sent to any LLM in production',
      summary: 'AI speeds up engineering only. Live app runs 100% deterministic code & Postgres in your cloud.',
    },
    {
      badge: 'Tier 2 · Supervised',
      title: 'Zero-Retention API',
      llmTouch: 'Bounded extraction only · No training',
      summary: 'Contracted EU/US zero-retention endpoints for document/order parsing with human approval.',
    },
    {
      badge: 'Tier 3 · Air-Gapped',
      title: 'Local-First / Private VPC',
      llmTouch: 'Runs on hardware you control',
      summary: 'Open-weight local models keep sensitive drawings, voice, or M&A files inside your perimeter.',
    },
  ],

  featuredKicker: 'FIELD PLAYBOOKS · EVERGREEN BRIEFS & CASE PATTERNS',
  featuredH2: 'Practical briefs for founders, CFOs, and operations leads',
  featuredAllBtn: 'Open full Field Playbooks library →',
  readPlaybookLabel: 'Read playbook →',

  hubKicker: 'AKEMIS FIELD PLAYBOOKS · EVERGREEN LIBRARY',
  hubTitle: 'Field Playbooks & Architecture Case Patterns',
  hubSub:
    'Short, undated briefs written from real engineering delivery — covering AI-operable software (MCP), data sovereignty, build-vs-keep economics, and anonymized production patterns. No fluff, no publishing treadmill.',
  confidentialNote:
    'All case patterns are strictly anonymized under NDA and avoid third-party SaaS trademarks.',
  filterAll: 'All Playbooks (6)',
  filterBriefs: 'Executive Briefs (3)',
  filterCases: 'Case Patterns (3)',
  backHome: '← Back to Akemis',
  backHub: '← All Field Playbooks',
  printBtn: 'Print / Save PDF',
  takeawaysLabel: 'Executive Takeaways',
  nextPlaybooksLabel: 'Continue Reading',
  ctaBannerTitle: 'Does one of these patterns match your current bottleneck?',
  ctaBannerSub:
    'Start with a short scoping call — we will tell you honestly whether to keep your current SaaS, wrap it with a companion + MCP layer, or build an owned replacement.',
  ctaBannerContact: 'Scope a project →',
  rdBadge: 'Active R&D Lab',
  rdText:
    'Experimental track in progress: industrial drawing-to-hours estimation (CAD/PDF calibrated on historical workshop hours) under NDA and synthetic-only repository isolation.',

  diagnostic: {
    kicker: '60-SECOND SELF-CHECK',
    title: 'Should you keep your SaaS, wrap it, or replace it?',
    subtitle: 'Toggle the statements that apply to your team today:',
    questions: [
      { id: 'seats', text: 'Per-seat licenses cost > €2,500/month or penalize adding occasional users', weight: 2 },
      { id: 'excel', text: 'Your team still exports to Excel every week to run real rules or pricing', weight: 2 },
      { id: 'champion', text: 'You have 1 engaged internal power user eager to shape a better workflow', weight: 2 },
      { id: 'erp', text: 'Your core accounting / fiscal ERP works fine and should NOT be touched', weight: 1 },
      { id: 'mcp', text: 'Leadership wants to query & operate workflows safely from Claude or ChatGPT', weight: 1 },
    ],
    yesLabel: 'Yes',
    noLabel: 'No',
    resultKeep: {
      badge: 'Recommendation: Keep Standard SaaS',
      title: 'Stay on your current tools for now',
      advice:
        'If seat costs are low and spreadsheets aren’t hurting operations, custom software is premature. Revisit once license growth or process workarounds bite.',
    },
    resultWrap: {
      badge: 'Recommendation: Companion App + Native MCP',
      title: 'Keep the core system — replace only the friction layer',
      advice:
        'Leave your working accounting/ERP master untouched and build a lightweight owned companion + MCP server around the exact operational bottleneck in 2–4 weeks.',
    },
    resultSwap: {
      badge: 'Recommendation: Full Owned SaaS Replacement',
      title: 'Strong 36-month ROI for an owned platform + MCP',
      advice:
        'High seat costs, spreadsheet workarounds, and an engaged internal champion make this a prime candidate for a 10-day sandbox blueprint followed by a 3–6 week owned build.',
    },
    ctaBtn: 'Discuss your result with Akemis →',
  },

  decisionCard: {
    badge: 'Sample Artifact · Strictly 1 Page',
    title: 'Feature Decision Card #04 — Credit Note & Bank Match Lock',
    meta: 'Read time: 90 seconds · Concise, verifiable, zero AI filler',
    triggerLabel: '1. User Trigger & Goal',
    triggerText:
      'When finance issues a partial credit note against a paid EUR invoice, net receivable adjusts automatically without altering the locked fiscal invoice PDF.',
    rulesLabel: '2. Exact Business Rules & Edge Cases',
    rules: [
      'Credit note total can never exceed the remaining uncredited balance on the parent invoice.',
      'Strict sequential fiscal numbering (CN-YYYY-NNNN); deletions are forbidden once issued.',
      'Multi-currency bank matching uses invoice currency and logs FX variance separately.',
      'Only ADMIN role may issue; MCP tool creates a DRAFT requiring explicit UI sign-off.',
    ],
    outOfScopeLabel: '3. Explicitly Out of Scope This Cycle',
    outOfScope: 'Automatic bank payout initiation and bulk VAT export (scheduled for next cycle).',
    checksLabel: '4. Champion 3-Minute Sandbox Verification',
    checks: [
      'Attempt credit note exceeding parent total → blocked with exact remaining balance shown.',
      'Issue valid partial credit note → net balance updated + immutable audit entry logged.',
      'Trigger via Claude MCP → creates DRAFT only, visible in Approval Inbox.',
    ],
  },

  entries: [
    {
      slug: 'ai-operable-apps-mcp',
      kind: 'brief',
      kindLabel: 'Executive Brief',
      readTime: '4 min read',
      tag: 'Native MCP',
      title: 'Making Internal Business Apps AI-Operable (A CEO’s Guide to MCP)',
      metaTitle: 'Making Business Apps AI-Operable with MCP | Akemis Playbooks',
      metaDesc:
        'Why exposing your owned web app via Model Context Protocol (MCP) lets executives safely operate finance, HR, and compliance directly from Claude or ChatGPT.',
      summary:
        'Replacing seat-taxed software saves money. Making the replacement natively operable from Claude or ChatGPT changes how your company actually works.',
      keyTakeaways: [
        'One audited service layer powers both the structured Web UI and authenticated MCP tools.',
        'Chat operations bridge across modules (e.g., Finance + Compliance + Wiki) that isolated SaaS tabs cannot combine.',
        'Security is never bypassed: every MCP call runs under the user’s OAuth identity, RBAC roles, and draft-first guardrails.',
      ],
      sections: [
        {
          heading: 'Why traditional SaaS "AI Copilots" disappoint',
          paragraphs: [
            'Most legacy SaaS vendors bolt an extra $30/seat chatbot onto a single silo. It can summarize one ticket or one record, but it cannot cross-check an unpaid invoice against your bank statement, verify a vendor compliance record, and draft an approved follow-up.',
          ],
        },
        {
          heading: 'The dual-interface pattern: Web UI + Authenticated MCP',
          paragraphs: [
            'When Akemis builds an owned business application, business logic never lives inside frontend buttons. Every operation (listing records, reconciling payments, creating drafts, running approvals) lives in a shared, typed, tested service layer exposed simultaneously to:',
          ],
          bullets: [
            'A fast, deterministic Web UI for daily structured work and approvals.',
            'A Streamable HTTP MCP server secured with per-user OAuth 2.1 / SSO so authorized staff operate the exact same logic directly from Claude or ChatGPT.',
          ],
        },
        {
          heading: 'Guardrails that keep CFOs and DPOs comfortable',
          bullets: [
            'Strict Role Scoping: A regional manager querying via chat sees only their office boundary — identical to the web app.',
            'Deterministic Math: The LLM chooses which tool to invoke and explains results; all totals, margins, and accounting rules run in audited server code.',
            'Draft-First Writes: Sensitive mutations (issuing credit notes, sending client emails) default to human-confirmed drafts.',
          ],
          callout: {
            label: 'Field Reality',
            text: 'Teams love structured forms for repetitive data entry and chat/MCP for cross-cutting questions, exception audits, and leadership synthesis.',
          },
        },
      ],
    },
    {
      slug: 'data-sovereignty-tiers',
      kind: 'brief',
      kindLabel: 'Executive Brief',
      readTime: '3 min read',
      tag: 'GDPR & Privacy',
      title: 'Data Privacy & Business AI: Choosing Your Sovereignty Tier',
      metaTitle: 'Data Sovereignty & LLM Privacy Architecture | Akemis Playbooks',
      metaDesc:
        'How to gain AI engineering speed without exposing proprietary pricing, HR, or financial data to third-party LLMs.',
      summary:
        'The biggest misconception about AI-accelerated custom software is assuming your live company data must be sent to an LLM. In 80% of projects, zero bytes ever touch one.',
      keyTakeaways: [
        'Separate "AI-built" (faster engineering) from "AI-powered" (runtime model calls).',
        'Choose among 3 explicit sovereignty tiers before writing a single line of production code.',
        'GDPR privacy-by-design and ISO 27001-aligned controls are easier to enforce on owned code than across 6 SaaS vendors.',
      ],
      sections: [
        {
          heading: 'Tier 1 — Zero-LLM Runtime (Default for SaaS Replacement)',
          paragraphs: [
            'AI accelerates Akemis engineers during architecture, coding, and automated test generation. Once deployed into your own cloud or private infrastructure, the running application is 100% deterministic code and Postgres — zero customer records, invoices, or HR profiles ever touch an external AI model.',
          ],
        },
        {
          heading: 'Tier 2 — Supervised Zero-Retention Enterprise API',
          paragraphs: [
            'When runtime AI provides undeniable ROI (extracting unstructured supplier PDFs, parsing incoming customer messages, or matching messy bank remittance descriptions), only bounded extraction payloads pass through contracted EU/US zero-data-retention enterprise APIs — never used for model training, always verified by deterministic rules and human confirmation.',
          ],
        },
        {
          heading: 'Tier 3 — Local-First / Private VPC Infrastructure',
          paragraphs: [
            'For sensitive industrial drawings, legal/M&A workspaces, or local meeting capture, open-weight models and local vector indexes run completely on hardware or a private VPC you physically control. Zero bytes leave your network.',
          ],
          callout: {
            label: 'DPO Perspective',
            text: 'Consolidating fragmented SaaS tools into one owned platform typically shrinks your GDPR sub-processor list dramatically and puts retention, access logs, and private file storage back under your direct control.',
          },
        },
      ],
    },
    {
      slug: 'build-vs-keep-saas',
      kind: 'brief',
      kindLabel: 'Executive Brief',
      readTime: '4 min read',
      tag: 'Decision Framework',
      title: 'Build vs. Keep: How We Scope Owned Apps Without Document Bloat',
      metaTitle: 'Build vs. Keep SaaS Framework & 1-Page Decision Cards | Akemis Playbooks',
      metaDesc:
        'When NOT to build custom software, why process understanding beats coding speed, and how 1-Page Feature Decision Cards keep teams aligned.',
      summary:
        'AI collapsed coding time by 5–10×. That revealed the real bottleneck: understanding messy operational rules cleanly — and knowing honestly when to keep a standard SaaS.',
      keyTakeaways: [
        'Keep standard off-the-shelf tools whenever they fit cleanly with low seat cost.',
        'Every successful owned build starts with 1 engaged internal power user, not a detached committee.',
        'Compact 1-Page Feature Decision Cards + 48–72h live sandboxes prevent both specification bloat and fragile vibe-coding.',
      ],
      sections: [
        {
          heading: 'When NOT to build custom software',
          bullets: [
            'Commodity tools (email, payroll tax engines, standard accounting ledgers) where regulation or commodity pricing already makes SaaS unbeatable.',
            'Teams under 15 users spending less than €1,000/month with minimal spreadsheet workarounds.',
            'Projects without a single engaged internal champion willing to spend 30 minutes per week testing real screens.',
          ],
        },
        {
          heading: 'Right-sizing discovery for fast modern engineering',
          paragraphs: [
            'Heavy multi-phase documentation suites were engineered for multi-year enterprise programs when writing code took months. Today, putting a real working screen in front of an operational champion in 48–72 hours surfaces real edge cases far faster than multi-week paper cycles — while avoiding the fragility of unstructured DIY prototypes.',
            'To keep both business and engineering aligned without bloated AI-generated specs, every sprint is anchored by a strictly 1-page Feature Decision Card:',
          ],
        },
      ],
      showDecisionCard: true,
    },
    {
      slug: 'unified-internal-platforms',
      kind: 'case',
      kindLabel: 'Case Pattern',
      readTime: '3 min read',
      tag: 'SaaS Replacement',
      title: 'Unifying Knowledge, Performance & ISO 27001 Compliance Into Owned Platforms',
      metaTitle: 'Case Pattern: Owned Wiki, HR & Compliance Platforms | Akemis Playbooks',
      metaDesc:
        'How mid-market and international service firms replace seat-taxed wiki, HR performance, recruitment, and ISO 27001 compliance SaaS with owned platforms.',
      summary:
        'Growing service organizations often accumulate 4 separate per-seat subscriptions for internal documentation, employee goals, recruitment, and ISO 27001 compliance — duplicating employee rosters and paying for every occasional user.',
      keyTakeaways: [
        'Shared enterprise SSO (fail-closed) and one core employee directory eliminate duplicate user management.',
        'Private object storage checked per record prevents accidental leaks from public file URLs.',
        'Native MCP tools let managers and compliance officers query policies, reviews, and audit evidence from chat.',
      ],
      sections: [
        {
          heading: 'The operational trap we keep seeing',
          paragraphs: [
            'Across multi-office consulting and global service teams, four internal tools quietly drain budgets and fragment permissions: collaborative wikis, performance/1:1 tools, applicant tracking systems (ATS), and compliance evidence portals. Every new hire or seasonal contractor multiplies license bills across all four.',
          ],
        },
        {
          heading: 'What an owned modular architecture delivers',
          bullets: [
            'Owned Knowledge Workspace: Hierarchical spaces, collaborative rich editing, version history, per-page private attachment permissions, and authenticated MCP authoring.',
            'Owned Performance & 1:1 Platform: Multi-role governance, regional office boundaries, independent HR approval gates, immutable historical reviews, and ERP roster sync.',
            'Owned Recruitment & Placement ATS: Historical read-only archive for smooth cutover, fail-closed SSO, and mandatory malware scanning on candidate files.',
            'Owned ISO 27001 & GDPR Compliance Hub: Controls, policies, evidence vault, risk/vendor/device registers, passwordless external auditor SSO, and immutable activity logs.',
          ],
        },
        {
          heading: 'Hard-won field lessons',
          bullets: [
            'Never use public blob URLs for internal wiki or HR files — access control must be evaluated server-side per record.',
            'Keep legacy records in a clean read-only archive instead of forcing 10 years of messy history into a brand-new schema.',
          ],
        },
      ],
    },
    {
      slug: 'multi-currency-finance-ledger',
      kind: 'case',
      kindLabel: 'Case Pattern',
      readTime: '3 min read',
      tag: 'Built From Scratch',
      title: 'Running Multi-Currency Finance & Bank Reconciliation on Owned Code',
      metaTitle: 'Case Pattern: Owned Multi-Currency Finance Ledger & MCP | Akemis Playbooks',
      metaDesc:
        'Inside Akemis’s own ground-up multi-currency invoicing, automated bank matching, contractor portal, and MCP-operated finance platform.',
      summary:
        'Rather than stitching together billing SaaS, bank spreadsheets, and contractor portals, we built our own finance and operations ledger from scratch — and run our entire company on it daily.',
      keyTakeaways: [
        'Automated multi-bank, multi-currency reconciliation eliminates hours of manual end-of-month matching.',
        '855+ automated tests and isolated CI gates ensure financial integrity on every release.',
        'Executive finance & pipeline workflows run seamlessly via both Web UI and Streamable HTTP MCP.',
      ],
      sections: [
        {
          heading: 'Why we built our own core system',
          paragraphs: [
            'Cross-border B2B services operating between Europe and Hong Kong deal with multi-currency client invoicing, international bank feeds, FX fees, contractor payouts, and strict year-end audit packs. Off-the-shelf tools force awkward workarounds across 3–4 subscriptions.',
          ],
        },
        {
          heading: 'Production engineering highlights',
          bullets: [
            'Multi-currency invoicing, locked credit notes, FX tracking, and one-click year-end audit pack exports.',
            'Automated multi-bank feed ingestion and remittance matching with human exception review.',
            'Dedicated contractor self-service portal (magic-link auth, masked bank details, verified change requests).',
            'Shared operations layer exposing every finance & pipeline workflow over authenticated MCP.',
          ],
          callout: {
            label: 'Why this matters for clients',
            text: 'Dogfooding our own production finance system means we know firsthand how to ship auditable, zero-downtime migrations and guardrails — not fragile demos.',
          },
        },
      ],
    },
    {
      slug: 'erp-companion-without-rip-and-replace',
      kind: 'case',
      kindLabel: 'Case Pattern',
      readTime: '3 min read',
      tag: 'ERP Companion',
      title: 'Keep the Statutory ERP, Replace the Daily Friction',
      metaTitle: 'Case Pattern: Legacy ERP Companion & Order Automation | Akemis Playbooks',
      metaDesc:
        'How industrial distributors and wholesalers modernize messy order intake, batch planning, and stock alerts without ripping out their statutory fiscal ERP.',
      summary:
        'Many SMEs fear modernization because replacing a deeply embedded accounting or fiscal ERP feels risky. Often the smartest move is leaving the statutory core untouched and wrapping it with a fast owned operational layer.',
      keyTakeaways: [
        'Zero disruption to statutory accounting, tax compliance, or fiscal invoicing engines.',
        'Automates high-friction daily edges: unstructured client messages, batch/production planning, and stock alerts.',
        'Evaluated on synthetic test suites in EU-hosted infrastructure before touching any live channel.',
      ],
      sections: [
        {
          heading: 'The real-world bottleneck in distribution & wholesale',
          paragraphs: [
            'Legacy desktop ERPs often handle invoicing and local fiscal reporting reliably, yet fail completely at modern front-line operations: sales reps receiving messy orders via messaging apps or email, manual production batch scheduling on whiteboards, and reactive stockouts.',
          ],
        },
        {
          heading: 'The low-risk companion architecture',
          bullets: [
            'Official messaging Cloud API ingests unstructured customer orders into structured, human-verified draft orders.',
            'Clean web screens handle daily production/batch scheduling, stock alerts, and staff availability.',
            'Human operators confirm verified orders before anything flows into the untouched statutory ERP.',
            'All pilot phases run strictly on synthetic data inside EU infrastructure before live cutover.',
          ],
          callout: {
            label: 'Pragmatic rule',
            text: 'Keep what already works reliably. Invest your budget exclusively where manual friction and errors cost hours every single morning.',
          },
        },
      ],
    },
  ],
}

const FR_BUNDLE: PlaybooksBundle = {
  ...EN_BUNDLE,
  navMcp: 'Pilotable par IA (MCP)',
  navPlaybooks: 'Playbooks Terrain',

  patternsKicker: 'ÉPROUVÉ SUR LE TERRAIN · ARCHITECTURES ANONYMISÉES',
  patternsH2: 'De vraies plateformes métier — sans taxe par siège',
  patternsSub:
    'Conçues pour les équipes internationales où les SaaS génériques bloquent sur les droits, le coût par utilisateur ou les contournements Excel. Sans noms d’éditeurs tiers — uniquement des architectures livrées.',
  patternsCta: 'Explorer tous les Playbooks Terrain →',
  patterns: [
    {
      category: 'Connaissance & Conformité',
      badge: 'Production · MCP',
      title: 'Wiki d’entreprise & Hub ISO 27001 propriétaire',
      line: 'Stockage fichiers privé par page, SSO sans mot de passe pour auditeurs et rédaction IA sourcée.',
      slug: 'unified-internal-platforms',
    },
    {
      category: 'RH & Talents',
      badge: 'Production · MCP',
      title: 'Objectifs, 1:1 & ATS de placement',
      line: 'Cloisonnement par bureau régional, validations RH indépendantes et SSO fail-closed.',
      slug: 'unified-internal-platforms',
    },
    {
      category: 'Opérations Finance',
      badge: 'Live · Notre outil',
      title: 'Ledger multi-devises & rapprochement bancaire',
      line: 'Lettrage multi-banques automatisé, portail prestataires, 855+ tests et MCP en production.',
      slug: 'multi-currency-finance-ledger',
    },
    {
      category: 'Modernisation ERP',
      badge: 'Pilote actif · UE',
      title: 'Compagnon ERP legacy & saisie de commandes',
      line: 'Laisse l’ERP fiscal intact tout en ajoutant des workflows web et messagerie modernes.',
      slug: 'erp-companion-without-rip-and-replace',
    },
  ],

  mcpKicker: 'L’AVANTAGE POST-SAAS · MCP NATIF',
  mcpH2: 'Ne remplacez pas seulement vos SaaS — rendez vos apps pilotables par IA',
  mcpSub:
    'Chaque application propriétaire construite par Akemis expose une même couche métier auditée à la fois en interface Web claire et via un serveur MCP authentifié — permettant à vos équipes d’opérer depuis Claude ou ChatGPT avec les mêmes droits RBAC.',
  uiPaneLabel: 'Interface Web propriétaire · Structurée & Déterministe',
  chatPaneLabel: 'Même app via Claude / ChatGPT · MCP authentifié',
  toolsLabel: 'Appels d’outils MCP autorisés exécutés',
  guardrailNote:
    'Même identité OAuth utilisateur, mêmes droits bureau/rôle, calculs déterministes et journal d’audit identique entre UI et chat.',
  scenarios: [
    {
      id: 'finance',
      tab: 'Finance & Ledger',
      uiTitle: 'Rapprochement multi-devises & facturation',
      uiRows: [
        { label: 'FAC-2026-0148 · EUR', value: '18 400 €', status: 'Rapprochée · Banque A' },
        { label: 'FAC-2026-0151 · USD', value: '12 950 $', status: 'Non lettrée · 9j' },
        { label: 'Lot prestataires · Nov', value: '14 200 €', status: 'Validation DAF' },
      ],
      chatPrompt:
        '« Croise nos factures EUR et USD impayées avec les flux bancaires de la semaine, signale les retards > 7 jours et prépare les relances en brouillon sans envoyer. »',
      mcpTools: ['invoices_list(UNPAID)', 'reconciliation_unmatched()', 'email_drafts_create()'],
      chatOutcome:
        'Croise 2 banques + 47 factures en 6 secondes, isole l’écart de change et enregistre 1 brouillon prêt à valider.',
    },
    {
      id: 'compliance',
      tab: 'Wiki & ISO 27001',
      uiTitle: 'Base de connaissances + Hub Conformité',
      uiRows: [
        { label: 'Politique d’accès v3.2', value: 'ISO A.5.15', status: 'Vérifiée · T4' },
        { label: 'Revue fournisseur Cloud', value: 'Risque faible', status: 'Échéance 12j' },
        { label: 'SOP Onboarding UE/HK', value: 'Wiki', status: 'Publiée' },
      ],
      chatPrompt:
        '« Trouve les contrôles ISO 27001 dont les preuves dépassent 90 jours, récupère les politiques liées dans le wiki et prépare le point d’audit. »',
      mcpTools: ['isms_controls_due()', 'wiki_search(iso27001)', 'isms_report_draft()'],
      chatOutcome:
        'Relie conformité et documentation interne dans un seul fil — une synthèse sourcée impossible à cliquer dans des SaaS cloisonnés.',
    },
    {
      id: 'hr',
      tab: 'RH & Objectifs',
      uiTitle: 'Objectifs, 1:1 & placement de consultants',
      uiRows: [
        { label: 'Validations T4 · EMEA', value: '42 / 48', status: '6 en attente' },
        { label: 'Couverture 1:1 · Ops', value: '91 %', status: 'Conforme' },
        { label: 'Poste ouvert · Lead SI', value: '3 finalistes', status: 'SSO par rôle' },
      ],
      chatPrompt:
        '« Résume l’avancement des objectifs T4 de mon bureau régional, liste les personnes sans 1:1 depuis 30 jours et propose un ordre du jour. »',
      mcpTools: ['goals_office_summary()', 'one_on_ones_coverage(30d)'],
      chatOutcome:
        'Strictement borné au périmètre SSO du manager — zéro fuite entre départements, synthèse immédiate.',
    },
  ],
  sovereigntyHeading: 'Inquiet d’exposer vos données à un LLM ? Choisissez votre niveau de souveraineté :',
  sovereigntyLinkLabel: 'Voir l’architecture Sécurité & Confidentialité →',
  tiers: [
    {
      badge: 'Niveau 1 · Défaut',
      title: 'Zéro LLM en exécution',
      llmTouch: '0 octet envoyé à un LLM en production',
      summary: 'L’IA accélère uniquement la construction. L’app déployée tourne en code 100 % déterministe + Postgres.',
    },
    {
      badge: 'Niveau 2 · Supervisé',
      title: 'API Zéro Rétention',
      llmTouch: 'Extraction ciblée · Aucun entraînement',
      summary: 'API entreprise UE/US zéro-rétention pour lire documents ou commandes avec validation humaine.',
    },
    {
      badge: 'Niveau 3 · Privé',
      title: 'Local-First / VPC Privé',
      llmTouch: 'Tourne sur votre infrastructure',
      summary: 'Modèles ouverts locaux gardant plans, voix ou dossiers sensibles dans votre périmètre.',
    },
  ],

  featuredKicker: 'PLAYBOOKS TERRAIN · NOTES EXÉCUTIVES & ARCHITECTURES',
  featuredH2: 'Des guides concrets pour dirigeants, DAF et responsables ops',
  featuredAllBtn: 'Ouvrir toute la bibliothèque Playbooks →',
  readPlaybookLabel: 'Lire le playbook →',

  hubKicker: 'PLAYBOOKS TERRAIN AKEMIS · BIBLIOTHÈQUE PERMANENTE',
  hubTitle: 'Playbooks Terrain & Architectures Éprouvées',
  hubSub:
    'Des notes courtes, intemporelles et issues du terrain — couvrant les applications pilotables par IA (MCP), la souveraineté des données, le choix « garder ou construire » et des schémas anonymisés. Zéro remplissage.',
  confidentialNote:
    'Tous les cas sont strictement anonymisés sous NDA et sans citation de marques SaaS tierces.',
  filterAll: 'Tous les Playbooks (6)',
  filterBriefs: 'Notes Exécutives (3)',
  filterCases: 'Cas d’Architecture (3)',
  backHome: '← Retour à Akemis',
  backHub: '← Tous les Playbooks',
  printBtn: 'Imprimer / PDF',
  takeawaysLabel: 'Points clés à retenir',
  nextPlaybooksLabel: 'Continuer la lecture',
  ctaBannerTitle: 'L’un de ces scénarios correspond-il à votre blocage actuel ?',
  ctaBannerSub:
    'Commencez par un appel de cadrage — nous vous dirons franchement s’il vaut mieux garder votre SaaS, l’entourer d’un compagnon + MCP, ou le remplacer.',
  ctaBannerContact: 'Cadrer mon besoin →',
  rdBadge: 'Lab R&D actif',
  rdText:
    'Piste expérimentale en cours : chiffrage d’heures atelier depuis plans techniques (CAD/PDF calibrés sur l’historique) sous NDA strict et isolation synthétique.',

  diagnostic: {
    kicker: 'AUTO-DIAGNOSTIC EN 60 SECONDES',
    title: 'Garder votre SaaS, l’entourer ou le remplacer ?',
    subtitle: 'Cochez ce qui correspond à votre organisation aujourd’hui :',
    questions: [
      { id: 'seats', text: 'Les licences par siège dépassent 2 500 €/mois ou freinent l’ajout d’utilisateurs occasionnels', weight: 2 },
      { id: 'excel', text: 'Vos équipes exportent encore vers Excel chaque semaine pour appliquer les vraies règles', weight: 2 },
      { id: 'champion', text: 'Vous avez 1 utilisateur interne moteur prêt à co-construire un meilleur outil', weight: 2 },
      { id: 'erp', text: 'Votre comptabilité / ERP fiscal fonctionne bien et ne doit PAS être remis en cause', weight: 1 },
      { id: 'mcp', text: 'La direction souhaite interroger et piloter ses workflows depuis Claude ou ChatGPT', weight: 1 },
    ],
    yesLabel: 'Oui',
    noLabel: 'Non',
    resultKeep: {
      badge: 'Recommandation : Garder vos SaaS actuels',
      title: 'Ne développez pas sur-mesure pour l’instant',
      advice:
        'Si les licences restent faibles et qu’Excel ne bloque pas l’équipe, un outil standard suffit. Revenez quand le coût par siège ou les frictions explosent.',
    },
    resultWrap: {
      badge: 'Recommandation : Compagnon propriétaire + MCP',
      title: 'Gardez le socle existant — remplacez uniquement la friction',
      advice:
        'Laissez votre ERP comptable intact et ajoutez une application compagnon + serveur MCP sur le goulot d’étranglement précis en 2 à 4 semaines.',
    },
    resultSwap: {
      badge: 'Recommandation : Remplacement SaaS propriétaire',
      title: 'Très fort ROI sur 36 mois pour une plateforme propriétaire + MCP',
      advice:
        'Coût par siège élevé, contournements Excel et utilisateur moteur : idéal pour un prototype sandbox en 10 jours suivi d’une livraison en 3 à 6 semaines.',
    },
    ctaBtn: 'Discuter de ce résultat avec Akemis →',
  },

  decisionCard: {
    badge: 'Exemple réel · Format strict 1 page',
    title: 'Fiche Décision #04 — Verrouillage Avoirs & Rapprochement',
    meta: 'Temps de lecture : 90 secondes · Concis, vérifiable, zéro remplissage IA',
    triggerLabel: '1. Déclencheur & objectif',
    triggerText:
      'Quand la finance émet un avoir partiel sur une facture EUR déjà encaissée, le solde net s’ajuste automatiquement sans jamais altérer le PDF fiscal verrouillé.',
    rulesLabel: '2. Règles métier exactes & cas limites',
    rules: [
      'Un avoir ne peut jamais dépasser le solde restant non crédité de la facture mère.',
      'Numérotation séquentielle fiscale stricte (CN-AAAA-NNNN) ; suppression interdite après émission.',
      'Le lettrage multi-devises conserve la devise facture et isole l’écart de change.',
      'Seul un ADMIN peut émettre ; l’outil MCP crée uniquement un BROUILLON validé dans l’UI.',
    ],
    outOfScopeLabel: '3. Explicitement hors périmètre ce cycle',
    outOfScope: 'Initiation automatique de virement et export TVA en masse (cycle suivant).',
    checksLabel: '4. Vérification sandbox en 3 minutes',
    checks: [
      'Tenter un avoir supérieur à la facture → bloqué avec affichage exact du solde disponible.',
      'Émettre un avoir partiel valide → solde net ajusté + trace d’audit immuable.',
      'Déclencher via Claude MCP → brouillon uniquement dans la boîte de validation.',
    ],
  },

  entries: EN_BUNDLE.entries.map((entry) => {
    if (entry.slug === 'ai-operable-apps-mcp') {
      return {
        ...entry,
        kindLabel: 'Note Exécutive',
        readTime: '4 min',
        tag: 'MCP Natif',
        title: 'Rendre vos applications métier pilotables par IA (Guide dirigeant MCP)',
        metaTitle: 'Applications métier pilotables par IA (MCP) | Playbooks Akemis',
        metaDesc:
          'Comment le protocole MCP permet d’opérer vos applications propriétaires depuis Claude ou ChatGPT sous vos mêmes droits RBAC.',
        summary:
          'Remplacer un SaaS par siège réduit les coûts. Rendre l’application nativement pilotable depuis Claude ou ChatGPT transforme la façon dont votre entreprise opère.',
        keyTakeaways: [
          'Une seule couche métier auditée alimente à la fois l’interface Web et les outils MCP authentifiés.',
          'Le chat relie des modules distincts (Finance + Conformité + Wiki) qu’aucun SaaS isolé ne croise.',
          'Sécurité intacte : chaque appel MCP utilise le jeton OAuth utilisateur, ses droits RBAC et des brouillons validés.',
        ],
        sections: [
          {
            heading: 'Pourquoi les « copilotes » des SaaS classiques déçoivent',
            paragraphs: [
              'La plupart des éditeurs facturent un supplément par siège pour un chatbot enfermé dans un seul silo. Il résume une fiche, mais ne peut ni croiser une facture avec un relevé bancaire, ni vérifier une preuve ISO, ni préparer une relance validée.',
            ],
          },
          {
            heading: 'Le modèle double interface : UI Web + MCP authentifié',
            paragraphs: [
              'Dans une application Akemis, les règles métier vivent dans une couche de services typée et testée, exposée simultanément à :',
            ],
            bullets: [
              'Une interface Web rapide et déterministe pour la saisie quotidienne et les validations.',
              'Un serveur MCP Streamable HTTP sécurisé par OAuth 2.1 / SSO permettant aux équipes autorisées d’opérer directement depuis Claude ou ChatGPT.',
            ],
          },
          {
            heading: 'Garde-fous conçus pour les DAF et DPO',
            bullets: [
              'Périmètre strict : un manager ne voit depuis le chat que son bureau ou entité SSO.',
              'Calculs déterministes : l’IA orchestre et synthétise ; les totaux, marges et règles comptables tournent en code audité.',
              'Actions sensibles en brouillon : émissions d’avoirs ou emails clients exigent toujours une confirmation humaine.',
            ],
          },
        ],
      }
    }
    if (entry.slug === 'data-sovereignty-tiers') {
      return {
        ...entry,
        kindLabel: 'Note Exécutive',
        readTime: '3 min',
        tag: 'RGPD & Privacité',
        title: 'Confidentialité & IA d’entreprise : choisir votre niveau de souveraineté',
        metaTitle: 'Souveraineté des données & IA | Playbooks Akemis',
        metaDesc:
          'Profiter de la vitesse de développement IA sans exposer vos prix, données RH ou finances à des modèles externes.',
        summary:
          'La première crainte face au développement assisté par IA est d’exposer les données de l’entreprise à un LLM. Dans 80 % des remplacements SaaS, aucun octet n’en touche un en production.',
        keyTakeaways: [
          'Distinguer « construit avec IA » (vitesse d’ingénierie) de « connecté à une IA » (exécution).',
          'Choisir parmi 3 niveaux de souveraineté explicites avant la première ligne de code.',
          'Réduire le nombre de sous-traitants RGPD en consolidant plusieurs SaaS dans votre propre plateforme.',
        ],
        sections: [
          {
            heading: 'Niveau 1 — Zéro LLM en exécution (Défaut Anti-SaaS)',
            paragraphs: [
              'L’IA accélère nos ingénieurs lors de la construction et des tests automatisés. Une fois déployée dans votre cloud, l’application est 100 % déterministe (code + Postgres) : aucune facture ni donnée RH ne transite par un LLM.',
            ],
          },
          {
            heading: 'Niveau 2 — API Entreprise Zéro Rétention',
            paragraphs: [
              'Quand une extraction IA crée un fort levier (lecture de PDF fournisseurs, commandes entrantes ou libellés bancaires), seuls ces extraits ciblés passent par des API zéro-rétention UE/US sans entraînement, vérifiés par du code déterministe et une validation humaine.',
            ],
          },
          {
            heading: 'Niveau 3 — Local-First / VPC Privé',
            paragraphs: [
              'Pour les plans industriels, dossiers juridiques ou captures de réunions confidentielles, des modèles ouverts et index locaux tournent exclusivement sur votre VPC ou matériel dédié : zéro octet ne sort de votre réseau.',
            ],
          },
        ],
      }
    }
    if (entry.slug === 'build-vs-keep-saas') {
      return {
        ...entry,
        kindLabel: 'Note Exécutive',
        readTime: '4 min',
        tag: 'Méthode',
        title: 'Garder ou construire : cadrer vite sans lourdeur documentaire',
        metaTitle: 'Garder ou remplacer un SaaS & Fiche Décision 1 page | Playbooks Akemis',
        metaDesc:
          'Quand ne PAS faire de sur-mesure, pourquoi la clarté métier prime sur la vitesse de code, et notre format Fiche Décision 1 page.',
        summary:
          'L’IA a divisé le temps de code par 5 à 10. Le vrai enjeu est désormais de comprendre précisément les règles métier dans un format que les équipes lisent vraiment.',
        keyTakeaways: [
          'Gardez un outil standard dès qu’il couvre proprement le besoin à faible coût.',
          'Chaque projet réussi s’appuie sur 1 utilisateur interne moteur, jamais sur un comité déconnecté.',
          'Des Fiches Décision strictement d’1 page + un sandbox vivant sous 48–72 h évitent à la fois la lourdeur et le bricolage fragile.',
        ],
        sections: [
          {
            heading: 'Quand ne PAS faire de sur-mesure',
            bullets: [
              'Outils standardisés (messagerie, paie réglementaire, comptabilité générale) où le SaaS est imbattable.',
              'Équipes de moins de 15 personnes dépensant moins de 1 000 €/mois sans contournement Excel pénible.',
              'Absence d’utilisateur interne disponible 30 min par semaine pour tester de vrais écrans.',
            ],
          },
          {
            heading: 'Un format concis qui clarifie les vraies règles',
            paragraphs: [
              'Plutôt que de noyer les décideurs dans des spécifications IA interminables, chaque itération démarre sur une Fiche Décision d’1 page lue en 90 secondes avant livraison en sandbox :',
            ],
          },
        ],
      }
    }
    if (entry.slug === 'unified-internal-platforms') {
      return {
        ...entry,
        kindLabel: 'Cas d’Architecture',
        readTime: '3 min',
        tag: 'Remplacement SaaS',
        title: 'Unifier Wiki interne, RH & conformité ISO 27001 sur des plateformes propriétaires',
        metaTitle: 'Architecture : Wiki, RH & Conformité propriétaires | Playbooks Akemis',
        metaDesc:
          'Remplacer des abonnements par siège (wiki, objectifs RH, recrutement, conformité ISO 27001) par des modules propriétaires connectés en SSO et MCP.',
        summary:
          'Les sociétés de services accumulent souvent 4 abonnements par siège pour la documentation, les objectifs RH, le recrutement et la conformité ISO 27001 — en dupliquant annuaires et permissions.',
        keyTakeaways: [
          'Un seul SSO fail-closed et un annuaire unifié suppriment la double gestion des comptes.',
          'Le stockage fichiers privé contrôlé par enregistrement évite toute fuite via URL publique.',
          'Les outils MCP natifs permettent aux managers et responsables conformité de piloter depuis le chat.',
        ],
        sections: [
          {
            heading: 'Le constat récurrent sur le terrain',
            paragraphs: [
              'Entre bureaux internationaux, chaque nouveau collaborateur ou prestataire multiplie les licences sur 4 outils cloisonnés qui finissent tous par être recopiés dans des fichiers Excel.',
            ],
          },
          {
            heading: 'Ce qu’apporte une suite modulaire propriétaire',
            bullets: [
              'Base de connaissances propriétaire : espaces hiérarchiques, édition collaborative, droits par page/bloc et MCP.',
              'Plateforme Objectifs & 1:1 : rôles multiples, frontières par bureau régional, validations RH indépendantes et historique verrouillé.',
              'ATS de placement : reprise en archive lecture seule des historiques, SSO fail-closed et scan antivirus des CV.',
              'Hub Conformité ISO 27001 & RGPD : contrôles, preuves, registres risques/fournisseurs/matériel et accès auditeur sans mot de passe.',
            ],
          },
        ],
      }
    }
    if (entry.slug === 'multi-currency-finance-ledger') {
      return {
        ...entry,
        kindLabel: 'Cas d’Architecture',
        readTime: '3 min',
        tag: 'From Scratch',
        title: 'Piloter facturation multi-devises & rapprochement bancaire sur son propre code',
        metaTitle: 'Architecture : Ledger Finance multi-devises & MCP | Playbooks Akemis',
        metaDesc:
          'Retour sur notre propre plateforme de facturation multi-devises, rapprochement multi-banques, portail prestataires et MCP.',
        summary:
          'Au lieu d’empiler 4 abonnements finance et des tableurs, nous avons construit notre propre Ledger opérationnel de zéro — sur lequel tourne notre société chaque jour.',
        keyTakeaways: [
          'Le rapprochement bancaire multi-devises automatisé supprime des heures de pointage mensuel.',
          'Plus de 855 tests automatisés et portes CI isolées sécurisent chaque mise en production.',
          'Interface Web complète + serveur MCP Streamable HTTP pour le pilotage direction.',
        ],
        sections: [
          {
            heading: 'Conçu pour la réalité transfrontalière Europe / Hong Kong',
            bullets: [
              'Facturation multi-devises, avoirs verrouillés, suivi de change et pack d’audit annuel en un clic.',
              'Ingestion multi-banques automatisée avec revue humaine des exceptions.',
              'Portail prestataires autonome (authentification magic-link, coordonnées bancaires masquées, validation de changements).',
              'Couche métier partagée exposée en MCP authentifié.',
            ],
          },
        ],
      }
    }
    return {
      ...entry,
      kindLabel: 'Cas d’Architecture',
      readTime: '3 min',
      tag: 'Compagnon ERP',
      title: 'Garder son ERP fiscal, remplacer uniquement la friction quotidienne',
      metaTitle: 'Architecture : Compagnon ERP & saisie de commandes | Playbooks Akemis',
      metaDesc:
        'Comment moderniser la prise de commandes, le planning atelier et les alertes stock sans risquer de casser son ERP comptable existant.',
      summary:
        'Beaucoup de PME repoussent leur modernisation par crainte de toucher à leur ERP comptable. La voie la plus sûre consiste souvent à garder le noyau fiscal intact et à l’entourer d’un compagnon moderne.',
      keyTakeaways: [
        'Zéro risque sur la comptabilité réglementaire et la facturation fiscale existante.',
        'Automatise les vrais goulets : commandes par messagerie, planning de lots et alertes stock.',
        'Validé sur jeux synthétiques hébergés en UE avant toute connexion réelle.',
      ],
      sections: [
        {
          heading: 'Architecture compagnon sans risque',
          bullets: [
            'API officielle de messagerie transformant les commandes clients libres en brouillons structurés.',
            'Écrans web simples pour la planification de production, les alertes stock et les validations humaines.',
            'Aucune écriture dans l’ERP fiscal sans confirmation explicite de l’opérateur.',
          ],
        },
      ],
    }
  }),
}

const ES_BUNDLE: PlaybooksBundle = {
  ...EN_BUNDLE,
  navMcp: 'Operable IA (MCP)',
  navPlaybooks: 'Playbooks',
  patternsKicker: 'PROBADO EN CAMPO · ARQUITECTURAS ANONIMIZADAS',
  patternsH2: 'Plataformas internas reales — sin impuesto por usuario',
  patternsCta: 'Ver todos los Playbooks →',
  mcpKicker: 'LA VENTAJA POST-SAAS · MCP NATIVO',
  mcpH2: 'No solo sustituya SaaS — haga su app operable desde su chat IA',
  featuredKicker: 'PLAYBOOKS DE CAMPO · GUÍAS Y CASOS',
  featuredH2: 'Guías prácticas para dirección general, finanzas y operaciones',
  featuredAllBtn: 'Abrir biblioteca completa de Playbooks →',
  readPlaybookLabel: 'Leer playbook →',
  hubKicker: 'PLAYBOOKS AKEMIS · BIBLIOTECA PERMANENTE',
  hubTitle: 'Playbooks de Campo y Patrones de Arquitectura',
  backHome: '← Volver a Akemis',
  backHub: '← Todos los Playbooks',
  printBtn: 'Imprimir / PDF',
}

const DE_BUNDLE: PlaybooksBundle = {
  ...EN_BUNDLE,
  navMcp: 'KI-Steuerbar (MCP)',
  navPlaybooks: 'Praxis-Playbooks',
  patternsKicker: 'IN DER PRAXIS BEWÄHRT · ANONYMISIERTE ARCHITEKTUREN',
  patternsH2: 'Echte interne Plattformen — ohne Pro-Platz-Steuer',
  patternsCta: 'Alle Praxis-Playbooks ansehen →',
  mcpKicker: 'DER POST-SAAS-VORTEIL · NATIVES MCP',
  mcpH2: 'Nicht nur SaaS ersetzen — Ihre App per KI-Chat steuerbar machen',
  featuredKicker: 'PRAXIS-PLAYBOOKS · LEITFÄDEN & MUSTER',
  featuredH2: 'Kompakte Leitfäden für Geschäftsführung, CFOs und Operations',
  featuredAllBtn: 'Alle Praxis-Playbooks öffnen →',
  readPlaybookLabel: 'Playbook lesen →',
  hubKicker: 'AKEMIS PRAXIS-PLAYBOOKS · BIBLIOTHEK',
  hubTitle: 'Praxis-Playbooks & Architektur-Muster',
  backHome: '← Zurück zu Akemis',
  backHub: '← Alle Playbooks',
  printBtn: 'Drucken / PDF',
}

const ZH_HANS_BUNDLE: PlaybooksBundle = {
  ...EN_BUNDLE,
  navMcp: 'AI 原生操控 (MCP)',
  navPlaybooks: '实战指南',
  patternsKicker: '一线实战沉淀 · 匿名架构范式',
  patternsH2: '真实落地的企业内部平台 — 告别按席位付费',
  patternsCta: '浏览全部实战指南 →',
  mcpKicker: '后 SaaS 时代优势 · 原生 MCP',
  mcpH2: '不只是替代 SaaS — 让业务系统原生支持 AI 操控',
  featuredKicker: '实战指南 · 深度简报与架构范式',
  featuredH2: '写给创始人、财务与运营负责人的精炼参考',
  featuredAllBtn: '打开完整实战指南库 →',
  readPlaybookLabel: '阅读指南 →',
  hubKicker: 'AKEMIS 实战指南 · 常青文库',
  hubTitle: '实战指南与架构范式库',
  backHome: '← 返回 Akemis',
  backHub: '← 全部实战指南',
  printBtn: '打印 / 保存 PDF',
}

const ZH_HANT_BUNDLE: PlaybooksBundle = {
  ...EN_BUNDLE,
  navMcp: 'AI 原生操控 (MCP)',
  navPlaybooks: '實戰指南',
  patternsKicker: '一線實戰沉澱 · 匿名架構範式',
  patternsH2: '真實落地的企業內部平台 — 告別按席位付費',
  patternsCta: '瀏覽全部實戰指南 →',
  mcpKicker: '後 SaaS 時代優勢 · 原生 MCP',
  mcpH2: '不只是替代 SaaS — 讓業務系統原生支援 AI 操控',
  featuredKicker: '實戰指南 · 深度簡報與架構範式',
  featuredH2: '寫給創辦人、財務與營運負責人的精煉參考',
  featuredAllBtn: '開啟完整實戰指南庫 →',
  readPlaybookLabel: '閱讀指南 →',
  hubKicker: 'AKEMIS 實戰指南 · 常青文庫',
  hubTitle: '實戰指南與架構範式庫',
  backHome: '← 返回 Akemis',
  backHub: '← 全部實戰指南',
  printBtn: '列印 / 儲存 PDF',
}

export const PLAYBOOKS_BUNDLE: Record<V4Locale, PlaybooksBundle> = {
  en: EN_BUNDLE,
  fr: FR_BUNDLE,
  es: ES_BUNDLE,
  de: DE_BUNDLE,
  'zh-Hans': ZH_HANS_BUNDLE,
  'zh-Hant': ZH_HANT_BUNDLE,
}

export function getPlaybookEntry(lang: V4Locale, slug: PlaybookSlug): PlaybookEntry {
  const bundle = PLAYBOOKS_BUNDLE[lang]
  return bundle.entries.find((e) => e.slug === slug) ?? bundle.entries[0]
}
