import type { V4Locale } from './v4-i18n'

export type FieldCategory = 'all' | 'saas' | 'core' | 'mcp' | 'pilots'

export interface FieldCaseItem {
  id: string
  category: Exclude<FieldCategory, 'all'>
  hasMcp?: boolean
  statusBadge: string
  replacedLabel: string
  title: string
  sector: string
  summary: string
  highlights: string[]
  lesson: string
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
  bestFor: string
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

export interface FieldProofCopy {
  navProof: string
  navMcp: string
  portfolioKicker: string
  portfolioH2: string
  portfolioP: string
  confidentialNote: string
  filterLabels: Record<FieldCategory, string>
  mcpTag: string
  lessonLabel: string
  cases: FieldCaseItem[]
  rdBadge: string
  rdTitle: string
  rdText: string

  mcpKicker: string
  mcpH2: string
  mcpP: string
  uiPaneLabel: string
  chatPaneLabel: string
  toolsLabel: string
  guardrailNote: string
  scenarios: McpScenario[]

  sovereigntyKicker: string
  sovereigntyH3: string
  tiers: SovereigntyTier[]

  methodKicker: string
  methodH2: string
  methodP: string
  compareCards: Array<{
    badge: string
    title: string
    tone: 'muted' | 'warn' | 'accent'
    points: string[]
  }>
  decisionCard: DecisionCardSample
  fieldNotesTitle: string
  fieldNotes: Array<{ title: string; body: string }>
}

const EN_COPY: FieldProofCopy = {
  navProof: 'Field Proof',
  navMcp: 'AI-Operable (MCP)',
  portfolioKicker: 'FIELD-PROVEN SYSTEMS · ANONYMIZED CLIENT WORK',
  portfolioH2: 'Real SaaS replacements and core platforms built in the field',
  portfolioP:
    'Anyone can generate a sleek marketing page with AI. What cannot be faked are the edge cases solved in live deployments: regional office boundaries, fiscal hashing, fail-closed SSO, legacy ERP coexistence, and audited MCP control.',
  confidentialNote:
    'Client identities are anonymized under NDA. All architectures, capabilities, and deployment stages below reflect actual Akemis engineering engagements.',
  filterLabels: {
    all: 'All Systems (8)',
    saas: 'SaaS Replacements',
    core: 'From-Scratch Core Apps',
    mcp: 'AI-Operable (MCP)',
    pilots: 'Active Pilots & Web',
  },
  mcpTag: 'Native MCP',
  lessonLabel: 'Field lesson',
  cases: [
    {
      id: 'confluence-playbook',
      category: 'saas',
      hasMcp: true,
      statusBadge: 'Production',
      replacedLabel: 'Replaced Confluence',
      title: 'Owned Enterprise Knowledge Playbook',
      sector: 'Multi-region consulting & global HR services',
      summary:
        'Replaced per-seat Confluence licensing with an owned collaborative workspace featuring hierarchical spaces, rich block editing, private per-page file access, and a direct Confluence importer.',
      highlights: [
        'TipTap + Yjs collaborative editor, version history, inline comments & PDF export',
        'Per-page and per-block permissions enforced on private object storage',
        'Microsoft Entra SSO + 10 authenticated MCP tools for grounded AI authoring',
      ],
      lesson:
        'Public blob URLs quietly break wiki permissions — private storage checked per page is non-negotiable.',
    },
    {
      id: 'peoplegoal-perf',
      category: 'saas',
      hasMcp: true,
      statusBadge: 'Production',
      replacedLabel: 'Replaced PeopleGoal',
      title: 'Owned Performance, Goals & 1:1 Platform',
      sector: 'International consulting group',
      summary:
        'Replaced rigid per-seat HR SaaS with a custom goal, 1:1 meeting, and annual review platform modeled around real corporate governance rather than generic templates.',
      highlights: [
        '6 distinct business roles, regional office boundaries & independent HR sign-off gates',
        'Protected historical reviews, performance heatmaps & ERP roster reconciliation',
        'Per-user Microsoft OAuth MCP so managers run review prep directly from chat',
      ],
      lesson:
        'Real HR apps fail on edge cases like "act-as" delegation, mid-year transfers, and immutable review history — not on CRUD forms.',
    },
    {
      id: 'ats-cats-zoho',
      category: 'saas',
      statusBadge: 'Cloud Pilot & Redesign',
      replacedLabel: 'Replaced CATS & Zoho Recruit',
      title: 'Owned Recruitment & Contractor Placement ATS',
      sector: 'Consulting & global EOR staffing',
      summary:
        'Built owned recruitment and contractor placement modules migrating operational records and read-only historical archives off seat-taxed ATS platforms.',
      highlights: [
        'Fail-closed Microsoft Entra SSO limited to explicitly assigned roles',
        'Private attachment storage with mandatory pre-access malware scanning',
        'Structured candidate-to-contractor placement workflows aligned to billing',
      ],
      lesson:
        'Keeping a clean read-only legacy archive lets teams cut over cleanly without migrating 10 years of messy historical schema.',
    },
    {
      id: 'vanta-isms',
      category: 'saas',
      hasMcp: true,
      statusBadge: 'Production-Track Module',
      replacedLabel: 'Replaced Vanta',
      title: 'Owned ISO 27001 & GDPR Compliance Hub (ISMS)',
      sector: 'Global professional services organization',
      summary:
        'Replaced high-cost compliance SaaS with a modular ISMS workspace embedded inside the company’s core platform via clean domain contracts.',
      highlights: [
        'Controls, policies, evidence vault, device, vendor, risk & audit registers',
        'Passwordless Entra SSO for external auditors + full immutable activity logs',
        'Clean integration seams (People, Wiki, Equipment, Approvals) + native MCP hooks',
      ],
      lesson:
        'Compliance tools work best when linked directly to your own employee and device registers instead of duplicating data into another vendor silo.',
    },
    {
      id: 'akemis-ledger',
      category: 'core',
      hasMcp: true,
      statusBadge: 'Live · Our Own System',
      replacedLabel: 'Built From Scratch',
      title: 'Multi-Currency Finance & Contractor Operations Ledger',
      sector: 'Cross-border services & Hong Kong / EU ops',
      summary:
        'Built from the ground up to run our own company’s invoicing, multi-bank reconciliation, contractor self-service portal, and commercial pipeline.',
      highlights: [
        'Automated Airwallex + HSBC bank matching, credit notes & year-end audit packs',
        '855+ automated tests & isolated CI release gates before production deploy',
        'Full Streamable HTTP MCP server for executive finance & CRM operations via chat',
      ],
      lesson:
        'Running our own books on code we built forces ruthless pragmatism — every friction point is fixed in production, not hidden in a slide deck.',
    },
    {
      id: 'training-institute',
      category: 'core',
      hasMcp: true,
      statusBadge: 'Live · Multi-Year Evolution',
      replacedLabel: 'Owned Core Platform',
      title: 'Multi-Branch Training & Licensing Operations Suite',
      sector: 'Vocational education & regulatory training (Asia)',
      summary:
        'Full operational backbone covering student enrollment, instructor scheduling, document verification, Kanban operations, public web portals, and MCP v2.',
      highlights: [
        'Daily live operations across admin back-office, scheduling & public portals',
        'Continuous iterative modernization from legacy monolith to serverless + MCP',
        'Zero per-seat penalty as branch staff and seasonal enrollments fluctuate',
      ],
      lesson:
        'Software lives for years; additive database migrations and clean boundaries matter far more than trendy frameworks.',
    },
    {
      id: 'erp-whatsapp-pilot',
      category: 'pilots',
      statusBadge: 'Active Pilot (EU)',
      replacedLabel: 'Legacy ERP Companion',
      title: 'Desktop ERP Companion & WhatsApp Order Automation',
      sector: 'Food production & wholesale distribution (Spain)',
      summary:
        'Preserves the company’s legacy desktop ERP untouched for statutory TicketBAI fiscal invoicing while adding an EU-hosted web & AI layer for daily operations.',
      highlights: [
        'Official WhatsApp Cloud API intake reading unstructured client orders into verified drafts',
        'Production batch & tank scheduling, daily stock alerts & human confirmation screen',
        'Evaluated side-by-side against synthetic test suites before touching live channels',
      ],
      lesson:
        'Never rip out a working fiscal/accounting engine on Day 1 — wrap it with high-ROI operational layers first.',
    },
    {
      id: 'multibrand-web',
      category: 'pilots',
      statusBadge: 'Production',
      replacedLabel: 'Retired WordPress Estate',
      title: 'Multilingual B2B Consultancy & 4-Brand Web Platform',
      sector: 'International advisory & consumer brands (EN / FR / ZH)',
      summary:
        'Replaced five fragile, maintenance-heavy WordPress sites with fast, zero-maintenance static/serverless properties preserving SEO equity and URL redirects.',
      highlights: [
        'EN / FR / ZH multilingual architecture with automated build & test pipelines',
        'Hardened SMTP contact handlers (origin checks, honeypot, TLS enforcement)',
        'Near-zero hosting cost and zero plugin-patch attack surface',
      ],
      lesson:
        'Eliminating CMS plugin sprawl removes an entire category of security incidents and recurring agency retainers.',
    },
  ],
  rdBadge: 'Active R&D Lab',
  rdTitle: 'Experimental Track: Industrial CAD-to-Quote Estimation',
  rdText:
    'Alongside proven SaaS replacements, we are actively piloting drawing-to-hours estimation (DWG/DXF, STEP, PDF calibrated on historical workshop job hours) under strict NDA and synthetic-only repository isolation.',

  mcpKicker: 'THE POST-SAAS ADVANTAGE · NATIVE MCP',
  mcpH2: 'Not just replacing SaaS — making your business app AI-operable',
  mcpP:
    'Traditional SaaS traps your business inside clicks and rigid reports. Every owned application Akemis builds exposes one audited service layer to both a crisp Web UI and a permissioned MCP server — so authorized users can operate it directly from Claude or ChatGPT to execute higher-level work that goes beyond any single screen.',
  uiPaneLabel: 'Owned Web App UI · Structured & Deterministic',
  chatPaneLabel: 'Same App via Claude / ChatGPT · Authenticated MCP',
  toolsLabel: 'Permissioned MCP tool calls executed',
  guardrailNote:
    'Every chat action runs through the exact same user OAuth identity, role permissions, deterministic calculations, and audit log as the web UI.',
  scenarios: [
    {
      id: 'finance',
      tab: 'Finance & Ledger',
      uiTitle: 'Multi-Currency Reconciliation & Invoicing',
      uiRows: [
        { label: 'INV-2026-0148 · EUR', value: '€18,400', status: 'Matched · HSBC' },
        { label: 'INV-2026-0151 · USD', value: '$12,950', status: 'Unmatched · 9d' },
        { label: 'Contractor Batch · Nov', value: '€14,200', status: 'Pending CFO sign-off' },
      ],
      chatPrompt:
        '“Cross-check unpaid EUR & USD invoices against this week’s Airwallex and HSBC feeds, list anything overdue > 7 days, and draft polite client follow-ups without sending them.”',
      mcpTools: ['invoices_list(status=UNPAID)', 'reconciliation_unmatched()', 'email_drafts_create()'],
      chatOutcome:
        'Cross-references 2 banks + 47 invoices in 6 seconds, flags INV-2026-0151 ($12,950) with FX variance note, and saves 1 review-ready email draft waiting for human approval.',
    },
    {
      id: 'knowledge',
      tab: 'Knowledge & ISMS',
      uiTitle: 'Owned Playbook + ISO 27001 Compliance Hub',
      uiRows: [
        { label: 'Access Control Policy v3.2', value: 'ISO A.5.15', status: 'Verified · Q4' },
        { label: 'Vendor Review · Cloud Host', value: 'Risk: Low', status: 'Due in 12d' },
        { label: 'Onboarding SOP (EU/HK)', value: 'Playbook', status: 'Published' },
      ],
      chatPrompt:
        '“Check which ISO 27001 controls have evidence older than 90 days, pull the matching policy pages from our Playbook, and prepare the auditor readiness summary.”',
      mcpTools: ['isms_controls_audit_due()', 'wiki_search(tag=iso27001)', 'isms_report_draft()'],
      chatOutcome:
        'Bridges two separate apps (Compliance + Playbook) in one conversation — producing a cited gap list impossible to click together inside isolated SaaS tabs.',
    },
    {
      id: 'talent',
      tab: 'HR & Performance',
      uiTitle: 'Owned Goals, 1:1s & Talent Placement',
      uiRows: [
        { label: 'Q4 Goal Sign-Offs · EMEA', value: '42 / 48', status: '6 pending' },
        { label: '1:1 Coverage · Ops Team', value: '91%', status: 'On track' },
        { label: 'Open Role · ERP Lead', value: '3 finalists', status: 'Entra RBAC' },
      ],
      chatPrompt:
        '“Summarize my team’s Q4 goal progress across the Paris and Hong Kong offices, highlight anyone who hasn’t had a 1:1 in 30 days, and prepare agenda talking points.”',
      mcpTools: ['goals_team_summary(scope=my_office)', 'one_on_ones_coverage(days=30)'],
      chatOutcome:
        'Strictly scoped to the manager’s Microsoft Entra office boundary — zero cross-department data leakage, instant leadership briefing.',
    },
  ],

  sovereigntyKicker: 'DATA TRUST & LLM PRIVACY ARCHITECTURE',
  sovereigntyH3: 'Worried about exposing company data to LLMs? Choose your sovereignty tier.',
  tiers: [
    {
      badge: 'Tier 1 · Default for Anti-SaaS',
      title: 'Zero-LLM Runtime',
      llmTouch: '0 bytes sent to any LLM in production',
      summary:
        'AI accelerates our engineering while building your application. Once deployed, the live app is 100% deterministic TypeScript/Python & Postgres running in your cloud.',
      bestFor: 'Best for: SaaS replacements, ERP companions, cautious finance & HR teams.',
    },
    {
      badge: 'Tier 2 · Supervised Extraction',
      title: 'Zero-Data-Retention Enterprise API',
      llmTouch: 'Only bounded extraction steps (PDFs, orders) · No training',
      summary:
        'When runtime AI adds clear leverage (reading supplier PDFs or WhatsApp orders), data flows through contracted zero-retention EU/US endpoints with deterministic math and human approval.',
      bestFor: 'Best for: Order intake, bank remittance parsing, document workflows.',
    },
    {
      badge: 'Tier 3 · Air-Gapped / Private',
      title: 'Local-First / Client VPC Only',
      llmTouch: 'Runs on hardware or VPC you physically control',
      summary:
        'Open-weight models and local embeddings (such as our local-first transcription and MCP retrieval stack) keep sensitive industrial drawings, voice, or M&A files completely inside your perimeter.',
      bestFor: 'Best for: Industrial IP, CAD drawings, regulated & confidential ops.',
    },
  ],

  methodKicker: 'HOW WE ACTUALLY DELIVER · RIGHT-SIZED FIELD METHODOLOGY',
  methodH2: 'Enterprise engineering rigor — right-sized for fast operational delivery',
  methodP:
    'Heavy multi-phase enterprise programs are built for multi-year regulated rollouts, not for a 30–150 person team replacing a rigid SaaS tool in weeks. At the other extreme, raw DIY AI coding breaks down when real roles, migrations, and exceptions arrive. We bridge both with compact, readable decision cards and fast working sandboxes.',
  compareCards: [
    {
      badge: 'Heavy Enterprise Programs',
      title: 'Designed for Multi-Year Regulated Rollouts',
      tone: 'muted',
      points: [
        'Extensive phase-gate documentation suites make sense for massive multi-department ERP programs with strict regulatory sign-offs.',
        'For focused SaaS replacements or mid-market teams, that level of overhead slows feedback loops before users ever touch a screen.',
        'Long linear cycles were built for an era when coding took months — before rapid prototyping was practical.',
      ],
    },
    {
      badge: 'Unstructured DIY AI',
      title: 'Weekend Prototype, Monday Fragility',
      tone: 'warn',
      points: [
        'Fast first screen, then collapses under multi-role permissions, audit trails, tax/fiscal locks, and real edge cases.',
        'Overly verbose AI-generated specs and unreviewed edits bury key business rules and introduce silent regressions.',
        'Leaves founders stuck debugging fragile code instead of running their company.',
      ],
    },
    {
      badge: 'The Akemis Field Loop',
      title: 'Champion-Led, App-First Engineering',
      tone: 'accent',
      points: [
        'Observe 1 engaged operational champion run 3 real cases on screen — capturing real exceptions directly.',
        'Align on a crisp 1-Page Feature Decision Card (exact business rules, exclusions, 3 click-through checks — zero AI filler).',
        'Ship to a live sandbox in 48–72h with automated tests, additive migrations, and native MCP.',
      ],
    },
  ],
  decisionCard: {
    badge: 'Sample Artifact · Strictly 1 Page',
    title: 'Feature Decision Card #04 — Credit Note & Bank Match Lock',
    meta: 'Read time: 90 seconds · Concise, verifiable, zero AI filler',
    triggerLabel: '1. User Trigger & Goal',
    triggerText:
      'When finance issues a partial refund or credit note against a paid EUR invoice, the ledger must reduce net receivable automatically without altering the locked fiscal invoice PDF.',
    rulesLabel: '2. Exact Business Rules & Edge Cases',
    rules: [
      'Credit note total can never exceed remaining uncredited amount on the parent invoice.',
      'Numbering follows strict sequential fiscal series (CN-YYYY-NNNN); deletions are forbidden once issued.',
      'Multi-currency bank feed matching uses invoice currency amount, logging FX gain/loss separately.',
      'Only ADMIN role may issue; MCP tool creates a DRAFT requiring explicit UI confirmation.',
    ],
    outOfScopeLabel: '3. Explicitly Out of Scope This Cycle',
    outOfScope: 'Automatic bank payout initiation and bulk VAT export (scheduled for Cycle 05).',
    checksLabel: '4. Champion 3-Minute Sandbox Verification',
    checks: [
      'Attempt credit note exceeding parent total → blocked with exact remaining balance shown.',
      'Issue valid partial credit note → parent invoice shows net balance & immutable audit entry.',
      'Trigger via Claude MCP → creates DRAFT only, visible in Approval Inbox.',
    ],
  },
  fieldNotesTitle: 'Four honest lessons from our delivery desk',
  fieldNotes: [
    {
      title: 'Coding is fast now; process clarity is still the real bottleneck',
      body: 'AI lets us ship features and fixes in hours. The hard part is still understanding the real operational rules and deciding what *not* to build — which is why we spend our energy on tight, readable decisions instead of giant spec binders.',
    },
    {
      title: 'One excited internal champion beats ten steering committees',
      body: 'Every successful SaaS replacement we have shipped had an operational user eager to escape rigid software and get the exact capabilities they always wanted. Without an engaged champion, we tell you upfront not to start.',
    },
    {
      title: 'Keep what already works — replace only what traps you',
      body: 'If your statutory accounting engine or NetSuite master works cleanly, leave it untouched. Build owned companion apps and MCP layers around it where per-seat fees or spreadsheet chaos hurt most.',
    },
    {
      title: 'When NOT to hire Akemis',
      body: 'If an off-the-shelf €40/month tool already fits 90% of your workflow with zero seat-tax pain, keep using it. Custom owned software wins when your team’s real processes, margins, or license scale outgrow generic SaaS.',
    },
  ],
}

const FR_COPY: FieldProofCopy = {
  navProof: 'Réalisations',
  navMcp: 'Pilotable par IA (MCP)',
  portfolioKicker: 'SYSTÈMES ÉPROUVÉS SUR LE TERRAIN · PROJETS ANONYMISÉS',
  portfolioH2: 'De vrais remplacements SaaS et plateformes métier livrés en production',
  portfolioP:
    'N’importe qui peut générer un beau site vitrine avec une IA. Ce qui ne s’invente pas, ce sont les cas réels résolus en production : cloisonnement par bureau, empreintes fiscales, SSO fail-closed, cohabitation ERP legacy et pilotage MCP audité.',
  confidentialNote:
    'Les noms de clients sont anonymisés sous NDA. Toutes les architectures, fonctionnalités et phases ci-dessous reflètent des réalisations réelles menées par l’équipe Akemis.',
  filterLabels: {
    all: 'Tous les systèmes (8)',
    saas: 'Remplacements SaaS',
    core: 'Apps métier sur-mesure',
    mcp: 'Pilotables par IA (MCP)',
    pilots: 'Pilotes actifs & Web',
  },
  mcpTag: 'MCP natif',
  lessonLabel: 'Retour terrain',
  cases: [
    {
      id: 'confluence-playbook',
      category: 'saas',
      hasMcp: true,
      statusBadge: 'En production',
      replacedLabel: 'Remplacement de Confluence',
      title: 'Base de connaissances & Playbook propriétaire',
      sector: 'Conseil multi-pays & services RH internationaux',
      summary:
        'Remplacement des licences Confluence par siège par un espace collaboratif propriétaire : espaces hiérarchiques, édition riche, permissions par page/bloc et import direct depuis Confluence.',
      highlights: [
        'Éditeur collaboratif TipTap + Yjs, historique de versions, commentaires & export PDF',
        'Permissions par page et par bloc appliquées sur un stockage fichiers privé',
        'Microsoft Entra SSO + 10 outils MCP authentifiés pour rédiger et interroger le corpus via IA',
      ],
      lesson:
        'Des URL de fichiers publiques contournent silencieusement les droits d’un wiki : le stockage privé vérifié par page est indispensable.',
    },
    {
      id: 'peoplegoal-perf',
      category: 'saas',
      hasMcp: true,
      statusBadge: 'En production',
      replacedLabel: 'Remplacement de PeopleGoal',
      title: 'Plateforme Objectifs, Entretiens 1:1 & Évaluations',
      sector: 'Cabinet de conseil international',
      summary:
        'Remplacement d’un SaaS RH rigide par une application métier calée sur la gouvernance réelle de l’entreprise plutôt que sur des modèles génériques.',
      highlights: [
        '6 rôles métier, cloisonnement par bureau régional & validations RH indépendantes',
        'Historique d’évaluations verrouillé, heatmaps de performance & réconciliation ERP',
        'MCP OAuth par utilisateur Microsoft pour préparer ses revues directement depuis le chat',
      ],
      lesson:
        'Les vraies apps RH se jouent sur les cas limites (délégation « agir au nom de », mobilités en cours d’année, historique immuable) — pas sur les formulaires simples.',
    },
    {
      id: 'ats-cats-zoho',
      category: 'saas',
      statusBadge: 'Pilote cloud & refonte',
      replacedLabel: 'Remplacement CATS & Zoho Recruit',
      title: 'ATS propriétaire & placement de consultants',
      sector: 'Conseil & portage / EOR international',
      summary:
        'Développement de modules de recrutement et placement propriétaires avec reprise des dossiers actifs et archivage lecture seule des anciens ATS.',
      highlights: [
        'SSO Microsoft Entra « fail-closed » limité aux rôles explicitement attribués',
        'Stockage privé des CV/pièces jointes avec scan antivirus obligatoire avant accès',
        'Workflows candidat → contrat alignés directement sur la facturation opérationnelle',
      ],
      lesson:
        'Conserver une archive historique en lecture seule permet de basculer proprement sans porter 10 ans de dettes de schéma.',
    },
    {
      id: 'vanta-isms',
      category: 'saas',
      hasMcp: true,
      statusBadge: 'Module prêt production',
      replacedLabel: 'Remplacement de Vanta',
      title: 'Hub Conformité ISO 27001 & RGPD (ISMS) propriétaire',
      sector: 'Groupe international de services',
      summary:
        'Remplacement d’un SaaS de conformité coûteux par un module ISMS intégré à la plateforme cœur via des contrats de domaine propres.',
      highlights: [
        'Contrôles, politiques, coffre de preuves, registres équipements, fournisseurs, risques & audits',
        'SSO Entra sans mot de passe pour les auditeurs externes + journal d’activité immuable',
        'Interfaces découplées (Annuaire, Wiki, Matériel, Validations) + connecteurs MCP natifs',
      ],
      lesson:
        'La conformité est 10× plus fiable reliée directement à vos propres registres RH/IT plutôt que dupliquée dans un SaaS tiers.',
    },
    {
      id: 'akemis-ledger',
      category: 'core',
      hasMcp: true,
      statusBadge: 'En production · Notre outil',
      replacedLabel: 'Développé from scratch',
      title: 'Ledger Finance multi-devises & portail prestataires',
      sector: 'Services transfrontaliers Europe / Hong Kong',
      summary:
        'Construit de zéro pour piloter notre propre facturation, le rapprochement bancaire multi-banques, le portail prestataires et le suivi commercial.',
      highlights: [
        'Rapprochement automatique Airwallex + HSBC, avoirs & pack d’audit annuel',
        'Plus de 855 tests automatisés et portes CI isolées avant chaque mise en production',
        'Serveur MCP Streamable HTTP complet pour piloter finance et CRM depuis le chat',
      ],
      lesson:
        'Tenir notre propre comptabilité sur notre code impose une rigueur absolue : chaque friction est corrigée en réel, jamais masquée dans une démo.',
    },
    {
      id: 'training-institute',
      category: 'core',
      hasMcp: true,
      statusBadge: 'En production · Évolution continue',
      replacedLabel: 'Plateforme cœur propriétaire',
      title: 'Suite opérationnelle pour institut de formation multi-sites',
      sector: 'Formation réglementée & certifications (Asie)',
      summary:
        'Colonne vertébrale quotidienne couvrant inscriptions, plannings instructeurs, suivi documentaire, tableaux Kanban, portails web publics et MCP v2.',
      highlights: [
        'Exploitation quotidienne continue entre back-office, plannings et sites publics',
        'Modernisation itérative maîtrisée d’un socle historique vers serverless + MCP',
        '0 €/siège malgré les variations saisonnières d’équipes et de centres',
      ],
      lesson:
        'Un logiciel métier vit des années : les migrations additives et la clarté des frontières comptent bien plus que les effets de mode.',
    },
    {
      id: 'erp-whatsapp-pilot',
      category: 'pilots',
      statusBadge: 'Pilote actif (UE)',
      replacedLabel: 'Compagnon ERP legacy',
      title: 'Compagnon ERP & prise de commandes WhatsApp automatisée',
      sector: 'Agroalimentaire & distribution B2B (Espagne)',
      summary:
        'Conserve l’ERP bureautique existant intact pour la facturation fiscale réglementaire TicketBAI tout en ajoutant une couche web & IA hébergée en Europe.',
      highlights: [
        'API officielle WhatsApp Cloud lisant les commandes libres en brouillons vérifiés',
        'Planification des lots/cuves de production, alertes stock et écran de validation humaine',
        'Évalué sur jeux synthétiques chiffrés avant toute connexion aux canaux réels',
      ],
      lesson:
        'Ne cassez pas un moteur fiscal qui fonctionne au Jour 1 : entourez-le d’abord de modules opérationnels à fort ROI.',
    },
    {
      id: 'multibrand-web',
      category: 'pilots',
      statusBadge: 'En production',
      replacedLabel: 'Sortie de WordPress',
      title: 'Écosystème web multilingue B2B & 4 sites associés',
      sector: 'Conseil international & marques associées (EN / FR / ZH)',
      summary:
        'Migration de cinq sites WordPress fragiles vers des architectures statiques/serverless rapides, sans maintenance de plugins, avec préservation SEO complète.',
      highlights: [
        'Architecture EN / FR / ZH avec pipeline CI de tests et redirections historiques',
        'Formulaires SMTP durcis (vérification d’origine, honeypot, chiffrement TLS)',
        'Coût d’hébergement quasi nul et surface d’attaque réduite à l’essentiel',
      ],
      lesson:
        'Supprimer l’empilement de plugins CMS élimine d’un coup les failles récurrentes et les forfaits de maintenance stériles.',
    },
  ],
  rdBadge: 'Lab R&D actif',
  rdTitle: 'Piste expérimentale : chiffrage industriel assisté depuis plans CAD',
  rdText:
    'En parallèle des remplacements SaaS éprouvés, nous expérimentons le chiffrage d’heures atelier à partir de plans techniques (DWG/DXF, STEP, PDF) calibré sur l’historique réel — sous NDA strict et isolation totale des données.',

  mcpKicker: 'L’AVANTAGE POST-SAAS · MCP NATIF',
  mcpH2: 'Au-delà de remplacer un SaaS : rendez votre app pilotable par votre IA',
  mcpP:
    'Les SaaS traditionnels enferment vos données derrière des clics et des rapports figés. Chaque application Akemis expose une même couche métier auditée à la fois en interface Web claire et via un serveur MCP authentifié — pour que vos équipes puissent opérer directement depuis Claude ou ChatGPT des actions transverses impossibles dans un écran isolé.',
  uiPaneLabel: 'Interface Web propriétaire · Structurée & Déterministe',
  chatPaneLabel: 'Même app via Claude / ChatGPT · MCP authentifié',
  toolsLabel: 'Appels d’outils MCP autorisés et exécutés',
  guardrailNote:
    'Chaque action depuis le chat passe par la même identité OAuth utilisateur, les mêmes droits RBAC, les mêmes calculs déterministes et le même journal d’audit que l’interface Web.',
  scenarios: [
    {
      id: 'finance',
      tab: 'Finance & Ledger',
      uiTitle: 'Rapprochement multi-devises & facturation',
      uiRows: [
        { label: 'FAC-2026-0148 · EUR', value: '18 400 €', status: 'Rapprochée · HSBC' },
        { label: 'FAC-2026-0151 · USD', value: '12 950 $', status: 'Non lettrée · 9j' },
        { label: 'Lot prestataires · Nov', value: '14 200 €', status: 'Attente validation DAF' },
      ],
      chatPrompt:
        '« Croise nos factures EUR et USD impayées avec les flux Airwallex et HSBC de la semaine, liste les retards > 7 jours et prépare les relances en brouillon sans les envoyer. »',
      mcpTools: ['invoices_list(status=UNPAID)', 'reconciliation_unmatched()', 'email_drafts_create()'],
      chatOutcome:
        'Croise 2 banques + 47 factures en 6 secondes, signale FAC-2026-0151 (12 950 $) avec écart de change et enregistre 1 brouillon prêt pour validation humaine.',
    },
    {
      id: 'knowledge',
      tab: 'Playbook & ISMS',
      uiTitle: 'Playbook interne + Hub ISO 27001',
      uiRows: [
        { label: 'Politique d’accès v3.2', value: 'ISO A.5.15', status: 'Vérifiée · T4' },
        { label: 'Revue fournisseur · Cloud', value: 'Risque faible', status: 'Échéance 12j' },
        { label: 'SOP Onboarding (UE/HK)', value: 'Playbook', status: 'Publiée' },
      ],
      chatPrompt:
        '« Liste les contrôles ISO 27001 dont les preuves datent de plus de 90 jours, récupère les pages de politique liées dans le Playbook et prépare le résumé pour l’auditeur. »',
      mcpTools: ['isms_controls_audit_due()', 'wiki_search(tag=iso27001)', 'isms_report_draft()'],
      chatOutcome:
        'Relie deux applications distinctes (Conformité + Playbook) dans un seul fil — produisant une synthèse sourcée impossible à assembler à la souris dans des SaaS cloisonnés.',
    },
    {
      id: 'talent',
      tab: 'RH & Performance',
      uiTitle: 'Objectifs, 1:1 & placement de talents',
      uiRows: [
        { label: 'Validations T4 · EMEA', value: '42 / 48', status: '6 en attente' },
        { label: 'Couverture 1:1 · Ops', value: '91 %', status: 'Conforme' },
        { label: 'Poste ouvert · Lead ERP', value: '3 finalistes', status: 'RBAC Entra' },
      ],
      chatPrompt:
        '« Résume l’avancement des objectifs T4 de mon périmètre Paris/Hong Kong, signale les collaborateurs sans 1:1 depuis 30 jours et propose l’ordre du jour des points. »',
      mcpTools: ['goals_team_summary(scope=my_office)', 'one_on_ones_coverage(days=30)'],
      chatOutcome:
        'Strictement borné au périmètre Entra du manager — zéro fuite entre bureaux, synthèse de pilotage immédiate.',
    },
  ],

  sovereigntyKicker: 'CONFIANCE & CONFIDENTIALITÉ DES DONNÉES',
  sovereigntyH3: 'Inquiet d’exposer vos données à des LLM ? Vous choisissez votre niveau de souveraineté.',
  tiers: [
    {
      badge: 'Niveau 1 · Défaut Anti-SaaS',
      title: 'Zéro LLM en exécution',
      llmTouch: '0 octet envoyé à un LLM en production',
      summary:
        'L’IA accélère notre ingénierie pendant la construction. Une fois déployée, l’application tourne en code 100 % déterministe + Postgres dans votre propre environnement.',
      bestFor: 'Idéal pour : remplacements SaaS, compagnons ERP, directions finance et RH prudentes.',
    },
    {
      badge: 'Niveau 2 · Extraction supervisée',
      title: 'API Entreprise Zéro Rétention',
      llmTouch: 'Uniquement sur les étapes ciblées (PDF, commandes) · Aucun entraînement',
      summary:
        'Quand l’IA apporte un vrai levier en production (lecture de PDF fournisseurs ou commandes WhatsApp), les flux passent par des API zéro-rétention UE/US avec calculs déterministes et validation humaine.',
      bestFor: 'Idéal pour : saisie de commandes, lecture bancaire, workflows documentaires.',
    },
    {
      badge: 'Niveau 3 · Privé / Local-First',
      title: 'Infrastructure locale ou VPC privé',
      llmTouch: 'Tourne uniquement sur le matériel ou VPC que vous contrôlez',
      summary:
        'Modèles ouverts et indexation locale (comme nos outils de transcription et recherche MCP 100 % locaux) garantissent qu’aucun plan industriel ou document sensible ne quitte votre réseau.',
      bestFor: 'Idéal pour : PI industrielle, plans CAD, opérations sensibles ou réglementées.',
    },
  ],

  methodKicker: 'NOTRE MÉTHODE TERRAIN · COMMENT NOUS LIVRONS VRAIMENT',
  methodH2: 'La rigueur des projets grands comptes, dimensionnée pour livrer vite',
  methodP:
    'Les cycles lourds de grands programmes sont conçus pour des transformations réglementées sur plusieurs années — pas pour une équipe de 30 à 150 personnes qui veut remplacer un SaaS rigide en quelques semaines. À l’autre extrême, bricoler un prototype IA sans cadre casse dès les vrais rôles et cas limites. Nous réunissons le meilleur des deux.',
  compareCards: [
    {
      badge: 'Programmes lourds',
      title: 'Conçus pour les grands déploiements pluriannuels',
      tone: 'muted',
      points: [
        'Les dossiers documentaires exhaustifs ont du sens pour les très grands programmes ERP réglementés multi-filiales.',
        'Pour un remplacement SaaS ciblé ou une PME agile, cette lourdeur ralentit la boucle de retour avant même de tester un écran.',
        'Un rythme hérité d’une époque où coder prenait des mois, avant les prototypes rapides.',
      ],
    },
    {
      badge: 'DIY / Vibe-Coding',
      title: 'Démo brillante le dimanche, fragile le lundi',
      tone: 'warn',
      points: [
        'Premier écran rapide, puis blocage sur les droits multi-rôles, migrations, règles fiscales et piste d’audit.',
        'Spécifications IA trop bavardes et modifications non testées qui noient les vraies règles métier.',
        'Le dirigeant se retrouve à déboguer du code au lieu de développer son activité.',
      ],
    },
    {
      badge: 'Boucle Terrain Akemis',
      title: 'Centrée utilisateur engagé & app vivante',
      tone: 'accent',
      points: [
        'On observe 1 utilisateur clé traiter 3 vrais dossiers à l’écran pour capter les vraies exceptions métier.',
        'On valide une Fiche Décision d’1 page claire (règles exactes, hors-périmètre, 3 tests clics — zéro remplissage IA).',
        'On livre un sandbox vivant sous 48–72 h avec tests automatisés, migrations additives et MCP natif.',
      ],
    },
  ],
  decisionCard: {
    badge: 'Exemple réel · Format strict 1 page',
    title: 'Fiche Décision #04 — Verrouillage Avoirs & Rapprochement',
    meta: 'Temps de lecture : 90 secondes · Concis, vérifiable, zéro remplissage IA',
    triggerLabel: '1. Déclencheur & objectif',
    triggerText:
      'Quand la finance émet un avoir partiel sur une facture EUR déjà encaissée, le solde net doit s’ajuster automatiquement sans jamais modifier le PDF fiscal d’origine.',
    rulesLabel: '2. Règles métier exactes & cas limites',
    rules: [
      'Le montant d’un avoir ne peut jamais dépasser le solde restant non crédité de la facture mère.',
      'Numérotation séquentielle fiscale stricte (CN-AAAA-NNNN) ; suppression interdite après émission.',
      'Le rapprochement bancaire multi-devises conserve la devise facture et isole l’écart de change.',
      'Seul le rôle ADMIN peut émettre ; l’outil MCP crée uniquement un BROUILLON à valider dans l’UI.',
    ],
    outOfScopeLabel: '3. Explicitement hors périmètre ce cycle',
    outOfScope: 'Déclenchement automatique de virement et export TVA en masse (prévus en Cycle 05).',
    checksLabel: '4. Vérification sandbox en 3 minutes par l’utilisateur',
    checks: [
      'Tenter un avoir supérieur à la facture → bloqué avec affichage exact du plafond disponible.',
      'Émettre un avoir partiel valide → solde net mis à jour + trace d’audit immuable.',
      'Déclencher via Claude MCP → brouillon uniquement, visible dans la boîte de validation.',
    ],
  },
  fieldNotesTitle: 'Quatre convictions issues du terrain',
  fieldNotes: [
    {
      title: 'Coder va vite ; comprendre le vrai métier reste le cœur du défi',
      body: 'L’IA nous permet de livrer une évolution ou un correctif en quelques heures. La vraie valeur réside dans la compréhension fine de vos règles et un format décisionnel concis que vos équipes lisent vraiment.',
    },
    {
      title: 'Un utilisateur interne motivé vaut dix comités de pilotage',
      body: 'Chaque remplacement SaaS réussi s’appuie sur un opérationnel enthousiaste à l’idée d’obtenir enfin l’outil sur-mesure qu’il attendait. Sans ce relais interne, nous préférons vous déconseiller de lancer le projet.',
    },
    {
      title: 'Gardez ce qui marche — remplacez ce qui vous enferme',
      body: 'Si votre ERP comptable ou votre facturation fiscale fonctionne, ne la touchez pas. Ajoutez autour des applications propriétaires et une couche MCP là où les licences et fichiers Excel freinent l’équipe.',
    },
    {
      title: 'Savoir quand ne PAS faire de sur-mesure',
      body: 'Si un outil standard à 40 €/mois couvre proprement 90 % de votre besoin sans dérive de licences, gardez-le. Le logiciel propriétaire devient imbattable dès que vos processus métier ou votre nombre d’utilisateurs dépassent le moule SaaS.',
    },
  ],
}

const ES_COPY: FieldProofCopy = {
  ...EN_COPY,
  navProof: 'Casos Reales',
  navMcp: 'App Operable por IA (MCP)',
  portfolioKicker: 'SISTEMAS PROBADOS EN CAMPO · PROYECTOS ANONIMIZADOS',
  portfolioH2: 'Reemplazos reales de SaaS y plataformas operativas construidas en producción',
  portfolioP:
    'Cualquiera puede generar una web atractiva con IA. Lo que no se puede fingir son los casos límite resueltos en producción: permisos por oficina, facturación TicketBAI, SSO fail-closed, convivencia con ERPs legacy y control MCP auditado.',
  confidentialNote:
    'Identidades de clientes anonimizadas bajo NDA. Todas las arquitecturas y fases reflejan proyectos reales de ingeniería de Akemis.',
  filterLabels: {
    all: 'Todos (8)',
    saas: 'Reemplazos SaaS',
    core: 'Apps Core Propias',
    mcp: 'Operables por IA (MCP)',
    pilots: 'Pilotos Activos & Web',
  },
  mcpTag: 'MCP nativo',
  lessonLabel: 'Lección de campo',
  rdBadge: 'Laboratorio I+D',
  rdTitle: 'Línea experimental: presupuestos industriales asistidos desde planos CAD',
  rdText:
    'Junto a los reemplazos SaaS probados, pilotamos la estimación de horas de taller desde planos (DWG/DXF, STEP, PDF) calibrada con históricos reales — bajo NDA estricto y repositorios aislados.',
  mcpKicker: 'LA VENTAJA POST-SAAS · MCP NATIVO',
  mcpH2: 'Más allá de sustituir SaaS: haga su aplicación operable desde su chat IA',
  mcpP:
    'El SaaS tradicional encierra sus datos en pantallas rígidas. Cada app de Akemis expone una única capa de negocio auditada tanto en Web UI como en un servidor MCP autenticado — permitiendo operar procesos complejos desde Claude o ChatGPT con los mismos permisos.',
  uiPaneLabel: 'Web App Propia · Estructurada y Determinista',
  chatPaneLabel: 'Misma App desde Claude / ChatGPT · MCP Autenticado',
  toolsLabel: 'Herramientas MCP autorizadas ejecutadas',
  guardrailNote:
    'Cada acción desde el chat respeta exactamente la misma identidad OAuth, permisos RBAC, cálculo determinista y registro de auditoría que la interfaz web.',
  sovereigntyKicker: 'CONFIANZA Y PRIVACIDAD DE DATOS',
  sovereigntyH3: '¿Preocupado por exponer datos a LLMs? Elija su nivel de soberanía.',
  methodKicker: 'METODOLOGÍA DE CAMPO · CÓMO ENTREGAMOS REALMENTE',
  methodH2: 'Rigor de ingeniería corporativa, adaptado a la velocidad de entregas reales',
  methodP:
    'Los programas corporativos pesados están pensados para despliegues regulados de varios años, no para un equipo de 30–150 personas que necesita sustituir un SaaS rígido en semanas. En el extremo opuesto, prototipar con IA sin estructura falla en cuanto llegan roles reales, auditoría y excepciones.',
  fieldNotesTitle: 'Cuatro lecciones reales de nuestro equipo de entrega',
}

const DE_COPY: FieldProofCopy = {
  ...EN_COPY,
  navProof: 'Praxis-Systeme',
  navMcp: 'KI-Steuerbar (MCP)',
  portfolioKicker: 'PRAXISERPROBTE SYSTEME · ANONYMISIERTE PROJEKTE',
  portfolioH2: 'Echte SaaS-Ablösungen und Kernplattformen aus dem produktiven Einsatz',
  portfolioP:
    'Eine ansprechende Website kann heute jeder per KI generieren. Was sich nicht vortäuschen lässt, sind gelöste Praxis-Grenzfälle: regionale Standortgrenzen, steuerliche Festschreibung, Fail-Closed-SSO, Legacy-ERP-Koexistenz und auditierte MCP-Steuerung.',
  confidentialNote:
    'Kundennamen sind unter NDA anonymisiert. Alle Architekturen und Statusangaben entsprechen realen Akemis-Projekten.',
  filterLabels: {
    all: 'Alle Systeme (8)',
    saas: 'SaaS-Ablösungen',
    core: 'Eigenentwicklungen',
    mcp: 'KI-Steuerbar (MCP)',
    pilots: 'Aktive Piloten & Web',
  },
  mcpTag: 'Natives MCP',
  lessonLabel: 'Praxiserfahrung',
  rdBadge: 'Aktives F&E-Labor',
  rdTitle: 'Experimenteller Bereich: Industrielle CAD-Angebotskalkulation',
  rdText:
    'Neben bewährten SaaS-Ablösungen pilotieren wir die Stundenkalkulation direkt aus technischen Zeichnungen (DWG/DXF, STEP, PDF) kalibriert auf historische Werkstattzeiten — unter striktem NDA.',
  mcpKicker: 'DER POST-SAAS-VORTEIL · NATIVES MCP',
  mcpH2: 'Nicht nur SaaS ersetzen — Ihre Anwendung direkt per KI-Chat steuerbar machen',
  mcpP:
    'Klassische SaaS-Tools sperren Daten in starre Menüs. Jede Akemis-Anwendung stellt dieselbe geprüfte Geschäftslogik als klare Web-UI und als authentifizierten MCP-Server bereit — für übergreifende Abläufe direkt in Claude oder ChatGPT.',
  uiPaneLabel: 'Eigene Web-App · Strukturiert & Deterministisch',
  chatPaneLabel: 'Dieselbe App via Claude / ChatGPT · Authentifiziertes MCP',
  toolsLabel: 'Ausgeführte berechtigte MCP-Tools',
  guardrailNote:
    'Jede Chat-Aktion durchläuft exakt dieselbe OAuth-Identität, Rollenprüfung, deterministische Logik und Audit-Protokollierung wie die Web-Oberfläche.',
  sovereigntyKicker: 'DATENVERTRAUEN & LLM-DATENSCHUTZ',
  sovereigntyH3: 'Bedenken bei Unternehmensdaten in LLMs? Wählen Sie Ihre Souveränitätsstufe.',
  methodKicker: 'UNSERE PRAXISMETHODE · WIE WIR WIRKLICH LIEFERN',
  methodH2: 'Enterprise-Ingenieursdisziplin — passend dimensioniert für schnelle Umsetzung',
  methodP:
    'Umfangreiche Mehrphasen-Programme sind für mehrjährige regulierte Großprojekte gemacht, nicht für Teams mit 30–150 Mitarbeitenden, die in wenigen Wochen ein starres SaaS ablösen wollen. Umgekehrt bricht unstrukturiertes Vibe-Coding bei Rollenrechten, Migrationen und Sonderfällen zusammen.',
  fieldNotesTitle: 'Vier ehrliche Erkenntnisse aus unserer Projektpraxis',
}

const ZH_HANS_COPY: FieldProofCopy = {
  ...EN_COPY,
  navProof: '实战案例',
  navMcp: 'AI 原生操控 (MCP)',
  portfolioKicker: '真实一线交付系统 · 匿名客户案例',
  portfolioH2: '在生产环境中真实落地的 SaaS 替代与核心业务平台',
  portfolioP:
    '任何人都能用 AI 生成一个好看的官网，但无法伪造的是真实业务中的复杂边界：跨区域权限隔离、税务锁死、默认拒绝型 SSO、传统 ERP 并行运行，以及带审计的 MCP 协议操控。',
  confidentialNote:
    '客户名称基于保密协议匿名呈现。以下架构、模块能力与阶段均来自 Akemis 真实工程实践。',
  filterLabels: {
    all: '全部系统 (8)',
    saas: 'SaaS 替代项目',
    core: '自研核心应用',
    mcp: '支持 AI 操控 (MCP)',
    pilots: '活跃试点与网站',
  },
  mcpTag: '原生 MCP',
  lessonLabel: '一线复盘',
  rdBadge: '前沿研发试点',
  rdTitle: '探索方向：工业图纸（CAD）辅助工时与报价估算',
  rdText:
    '在成熟 SaaS 替代之外，我们正严格在 NDA 与隔离测试数据下推进基于 DWG/DXF、STEP 与 PDF 图纸并结合历史车间工时的辅助报价试点。',
  mcpKicker: '后 SaaS 时代核心优势 · 原生 MCP',
  mcpH2: '不只是替代 SaaS — 让您的业务系统原生支持 AI 对话操控',
  mcpP:
    '传统 SaaS 把数据困在僵硬的菜单里。Akemis 交付的每一套自有应用，都将同一套受审计的业务层同时暴露给简洁 Web 界面与 OAuth 认证的 MCP 服务器，让团队在 Claude 或 ChatGPT 中直接完成跨模块的复杂操作。',
  uiPaneLabel: '自有 Web 应用 · 结构化与确定性规则',
  chatPaneLabel: '同一系统接入 Claude / ChatGPT · 认证 MCP',
  toolsLabel: '已执行的授权 MCP 工具调用',
  guardrailNote:
    '每一次对话指令都经过与 Web 界面完全一致的 OAuth 身份、RBAC 权限、确定性计算与审计日志。',
  sovereigntyKicker: '数据主权与大模型隐私架构',
  sovereigntyH3: '担心企业数据暴露给大模型？三种主权级别任您选择。',
  methodKicker: '真实交付方法论 · 恰如其分的工程节奏',
  methodH2: '兼具大型项目工程严谨度与敏捷落地的交付闭环',
  methodP:
    '重型多阶段流程适合跨年度的强监管大型项目，但对于希望在数周内替换僵化 SaaS 的 30–150 人团队则显得过重；而缺乏架构约束的随手编码一遇到多角色权限、数据迁移与异常流程就会崩塌。我们用清晰可读的 1 页决策卡与快速沙盒兼得两者优势。',
  fieldNotesTitle: '来自交付一线的四条坦诚经验',
}

const ZH_HANT_COPY: FieldProofCopy = {
  ...EN_COPY,
  navProof: '實戰案例',
  navMcp: 'AI 原生操控 (MCP)',
  portfolioKicker: '真實一線交付系統 · 匿名客戶案例',
  portfolioH2: '在正式環境真實落地的 SaaS 替代與核心業務平台',
  portfolioP:
    '任何人都能用 AI 做出漂亮的官網，但無法偽造的是真實業務中的複雜邊界：跨區權限隔離、稅務鎖定、預設拒絕型 SSO、舊版 ERP 並行運作，以及具稽核軌跡的 MCP 操控。',
  confidentialNote:
    '客戶名稱依保密協議匿名呈現。以下架構、能力與階段皆源自 Akemis 團隊真實工程實務。',
  filterLabels: {
    all: '全部系統 (8)',
    saas: 'SaaS 替代專案',
    core: '自研核心系統',
    mcp: '支援 AI 操控 (MCP)',
    pilots: '活躍試點與網站',
  },
  mcpTag: '原生 MCP',
  lessonLabel: '一線覆盤',
  rdBadge: '前沿研發試點',
  rdTitle: '探索方向：工業圖紙（CAD）輔助工時與報價估算',
  rdText:
    '在成熟的 SaaS 替代專案之外，我們正於嚴格 NDA 與隔離資料下推進讀取 DWG/DXF、STEP、PDF 並校準歷史工時的輔助報價試點。',
  mcpKicker: '後 SaaS 時代核心優勢 · 原生 MCP',
  mcpH2: '不只是替代 SaaS — 讓您的業務系統原生支援 AI 對話操控',
  mcpP:
    '傳統 SaaS 將資料困於僵化的選單中。Akemis 交付的每套自有應用，皆將同一套經稽核的業務邏輯同時提供給 Web 介面與 OAuth 認證的 MCP 伺服器，讓團隊可直接於 Claude 或 ChatGPT 執行跨系統的高階作業。',
  uiPaneLabel: '自有 Web 應用 · 結構化與確定性規則',
  chatPaneLabel: '同一系統接入 Claude / ChatGPT · 認證 MCP',
  toolsLabel: '已執行的授權 MCP 工具呼叫',
  guardrailNote:
    '每次對話指令均通過與 Web 介面完全相同的 OAuth 身份、RBAC 權限、確定性計算與稽核日誌。',
  sovereigntyKicker: '資料主權與模型隱私架構',
  sovereigntyH3: '擔心企業資料暴露給大模型？三種資料主權層級任您選擇。',
  methodKicker: '真實交付方法論 · 恰如其分的工程節奏',
  methodH2: '兼具大型專案工程嚴謹度與敏捷落地的交付閉環',
  methodP:
    '重型多階段流程適合跨年度的強監管大型專案，但對希望於數週內替代僵化 SaaS 的 30–150 人團隊則過於沉重；而缺乏邊界約束的即興開發一旦遇到多角色權限、資料遷移與例外規則就會崩潰。我們以精煉的 1 頁決策卡與快速沙盒兼顧效率與品質。',
  fieldNotesTitle: '來自交付一線的四條坦誠心得',
}

export const FIELD_PROOF_COPY: Record<V4Locale, FieldProofCopy> = {
  en: EN_COPY,
  fr: FR_COPY,
  es: ES_COPY,
  de: DE_COPY,
  'zh-Hans': ZH_HANS_COPY,
  'zh-Hant': ZH_HANT_COPY,
}
