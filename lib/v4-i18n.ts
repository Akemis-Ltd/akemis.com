export const V4_LOCALES = ['en', 'fr', 'es', 'de', 'zh-Hans', 'zh-Hant'] as const
export type V4Locale = (typeof V4_LOCALES)[number]

export function isV4Locale(val: string | null | undefined): val is V4Locale {
  return Boolean(val && (V4_LOCALES as readonly string[]).includes(val))
}

export function normalizeV4Locale(tag?: string | null): V4Locale | null {
  if (!tag) return null
  const t = tag.trim().toLowerCase()
  if (t.startsWith('fr')) return 'fr'
  if (t.startsWith('es')) return 'es'
  if (t.startsWith('de')) return 'de'
  if (t.startsWith('zh')) {
    if (t.includes('hant') || t.includes('tw') || t.includes('hk') || t.includes('mo')) {
      return 'zh-Hant'
    }
    return 'zh-Hans'
  }
  if (t.startsWith('en')) return 'en'
  return null
}

export function detectLocaleFromAcceptLanguage(header?: string | null): V4Locale {
  if (!header) return 'en'
  const parts = header
    .split(',')
    .map((segment) => {
      const [tag, qPart] = segment.trim().split(';')
      const q = qPart && qPart.trim().startsWith('q=') ? parseFloat(qPart.trim().slice(2)) : 1
      return { tag: tag?.trim() || '', q: Number.isFinite(q) ? q : 0 }
    })
    .sort((a, b) => b.q - a.q)

  for (const p of parts) {
    const match = normalizeV4Locale(p.tag)
    if (match) return match
  }
  return 'en'
}

export interface ProcessStepCopy {
  num: string
  short: string
  duration: string
  title: string
  tags: string[]
  summary: string
  akemisDoes: string
  clientDoes: string
  deliverable: string
  guarantee: string
}

export interface V4Copy {
  metaTitle: string
  metaDesc: string
  ogLocale: string
  brandSub: string
  navApps: string
  navProcess: string
  navRoi: string
  navCompare: string
  navFaq: string
  navCta: string
  eyebrow: string
  heroH1Prefix: string
  heroH1Em: string
  heroH1Suffix: string
  heroSub: string
  ctaPrimary: string
  ctaSecondary: string
  coords: string
  hcTitle: string
  hcBadge: string
  hcTabs: { devis: string; saas: string; finance: string }
  scenarios: Record<'devis' | 'saas' | 'finance', Array<{ t: string; s: string; b: string }>>
  metrics: Array<{ v: string; l: string }>
  casesKicker: string
  casesH2: string
  casesP: string
  cases: Array<{
    bars: Array<[string, string, 'blue' | 'mint' | 'amber']>
    h: string
    p: string
  }>
  procKicker: string
  procH2: string
  procP: string
  procHint: string
  lblStep: string
  lblPrev: string
  lblNext: string
  lblAkemisDoes: string
  lblClientDoes: string
  lblDeliverable: string
  lblGuarantee: string
  steps: ProcessStepCopy[]
  roiKicker: string
  roiH2: string
  roiP: string
  roiUsers: string
  roiSeat: string
  roiHours: string
  roiBarSaas: string
  roiBarAk: string
  roiNetLabel: string
  roiPaybackLabel: string
  roiNewHireLabel: string
  roiNewHireVal: string
  roiCta: string
  roiUnits: {
    users: string
    month: string
    week: string
    months: string
    timeRoi: string
    viaAi: string
  }
  roiNotePrefix: string
  roiNoteSuffix: string
  cmpKicker: string
  cmpH2: string
  cmpHeaders: string[]
  cmpRows: string[][]
  ledgerKicker: string
  ledgerH3: string
  ledgerPBold: string
  ledgerPRest: string
  indepKicker: string
  indepH3: string
  indepP: string
  indepCta: string
  faqKicker: string
  faqH2: string
  faqP: string
  faqs: Array<[string, string]>
  contactKicker: string
  contactH2: string
  contactP: string
  commits: string[]
  directEmail: string
  formTopicLbl: string
  formTopics: string[]
  formName: string
  formEmail: string
  formCompany: string
  formHorizon: string
  formHorizons: string[]
  formMsg: string
  formMsgPh: string
  formSubmit: string
  formSending: string
  formSuccess: string
  formFallbackMail: string
  footerCopy: string
  chatLauncher: string
  chatBadge: string
  chatTitle: string
  chatNotice: string
  chatWelcome: string
  chatQuick: Array<{ id: string; label: string }>
  chatAskSize: string
  chatSizes: string[]
  chatPlaceholder: string
  chatSend: string
  chatPrefillBtn: string
  chatReset: string
  chatReplyTpl: {
    header: string
    line1: string
    line2: string
    line3: string
    cta: string
  }
}

export const V4_DICT: Record<V4Locale, V4Copy> = {
  en: {
    metaTitle: 'Akemis — Rapid Custom & Agentic AI Applications · Worldwide',
    metaDesc:
      'Since 2003, Akemis designs and deploys custom business applications and supervised AI agents in 3 to 6 weeks worldwide. Real-data prototype in 10 days, 100% code ownership, zero per-seat fees.',
    ogLocale: 'en_US',
    brandSub: 'Global · Since 2003',
    navApps: 'Applications',
    navProcess: '5-Step Method',
    navRoi: 'SaaS Calculator',
    navCompare: 'Compare',
    navFaq: 'FAQ',
    navCta: 'Book a free audit →',
    eyebrow: 'Custom Software & Agentic AI Studio · Serving Clients Worldwide Since 2003',
    heroH1Prefix: 'Your custom & ',
    heroH1Em: 'agentic',
    heroH1Suffix: ' applications, delivered in weeks.',
    heroSub:
      'We turn critical spreadsheets, operational documents, and rigid SaaS subscriptions into proprietary applications powered by supervised AI agents. Zero per-seat licensing. 100% code ownership.',
    ctaPrimary: 'Start a 10-day prototype →',
    ctaSecondary: 'Explore our 5-step process',
    coords: 'Founded in 2003 · Hong Kong Hub · Serving Teams Worldwide',
    hcTitle: 'Live production examples',
    hcBadge: 'Human-in-the-Loop',
    hcTabs: { devis: 'AI Quoting', saas: 'Anti-SaaS', finance: 'Finance Docs' },
    scenarios: {
      devis: [
        { t: 'Supplier PDFs & RFQs', s: 'Structured extraction of specs, lead times & pricing', b: 'Automated' },
        { t: 'Margin & Cost Engine', s: 'Real-time vendor comparison with source citations', b: '98% confidence' },
        { t: '1-Click Human Approval', s: 'Client-ready quote synced directly to your ERP', b: '5× faster' },
      ],
      saas: [
        { t: 'Built Around Your Rules', s: 'No more Excel workarounds around rigid SaaS tools', b: '3–6 weeks' },
        { t: 'Zero Per-Seat Tax', s: 'Scale from 10 to 200+ users at a fixed cost', b: '€0 / seat' },
        { t: '100% Code Ownership', s: 'Hosted in your preferred cloud region worldwide', b: 'Zero lock-in' },
      ],
      finance: [
        { t: 'Invoices & Purchase Orders', s: 'Multi-currency extraction & 3-way reconciliation', b: 'Zero re-entry' },
        { t: 'Anomaly Detection', s: 'Duplicates, tax errors & price variances flagged', b: 'Auditable' },
        { t: 'CFO Approval & Export', s: 'Human sign-off preserved before every payment', b: '4× faster close' },
      ],
    },
    metrics: [
      { v: 'Since 2003', l: '23+ years of operational engineering worldwide' },
      { v: '7–10 days', l: 'Working prototype connected to your real data' },
      { v: '3–6 weeks', l: 'Full production rollout, audited and secure' },
      { v: '100% owned', l: 'Full source code ownership & zero per-seat fees' },
    ],
    casesKicker: 'What we build',
    casesH2: 'Software shaped around your operations, never the reverse.',
    casesP:
      'Unlike off-the-shelf SaaS that forces rigid workflows and rising per-seat fees, every Akemis application is tailored to your data, margins, and teams.',
    cases: [
      {
        bars: [
          ['Supplier Catalog · 140 pages', 'Indexed', 'blue'],
          ['Quote #418 · 42 line items', 'Margin verified ✓', 'mint'],
          ['Line-by-line source links', '1 click', 'blue'],
        ],
        h: 'Agentic Industrial Quoting',
        p: 'AI agents read client RFQs, cross-check supplier catalogs and lead times, and draft fully sourced quotes 5× faster while your team keeps final approval.',
      },
      {
        bars: [
          ['SaaS seats eliminated (35 users)', '€0 / seat', 'mint'],
          ['Proprietary CRM & Ops', '100% Code', 'blue'],
          ['Automated follow-ups & briefs', 'Active', 'mint'],
        ],
        h: 'Costly SaaS Replacement',
        p: 'Replace stacked per-user subscriptions with a fast proprietary web app hosted in your cloud, typically paying for itself in 6 to 14 months.',
      },
      {
        bars: [
          ['38 vendor invoices received', 'Extracted', 'blue'],
          ['1 line variance flagged', 'Review', 'amber'],
          ['ERP / Akemis Ledger export', 'Ready ✓', 'mint'],
        ],
        h: 'Document & Finance Workflows',
        p: 'Multi-format extraction, 3-way order matching, and anomaly detection before payment—complete with audit trail and finance sign-off.',
      },
    ],
    procKicker: 'Our 5-step delivery method',
    procH2: 'From raw sources to production, with complete clarity.',
    procP:
      'Click any glowing step directly inside the 3D trajectory to walk through what Akemis delivers, the minimal time required from your team, and our guarantees.',
    procHint: 'Click any 3D step to explore the delivery process',
    lblStep: 'Step',
    lblPrev: '← Previous',
    lblNext: 'Next step →',
    lblAkemisDoes: 'What Akemis does',
    lblClientDoes: "Your team's involvement",
    lblDeliverable: 'Concrete deliverable',
    lblGuarantee: 'Akemis guarantee',
    steps: [
      {
        num: '01', short: 'Sources', duration: 'Days 1–2',
        title: 'Data inventory & secure source connections',
        tags: ['Excel / CSV', 'Supplier PDFs', 'ERP / CRM', 'Emails'],
        summary: 'We start from your real operational landscape—critical spreadsheets, PDF catalogs, inboxes, and ERP history—to structure a clean, AI-ready foundation.',
        akemisDoes: 'Source audit, data schema cleanup, and secure read-only connectors.',
        clientDoes: 'Share a representative sample of files/documents (under NDA on request).',
        deliverable: 'Data flow map & validated architecture schema',
        guarantee: 'Zero disruption to your live systems during design.',
      },
      {
        num: '02', short: 'Process', duration: 'Days 3–4',
        title: 'Business rules & agentic workflow design',
        tags: ['Margin rules', 'Workflows', 'RBAC roles', 'AI Guardrails'],
        summary: 'We formalize your pricing formulas, lead times, exceptions, user permissions, and the exact boundary between AI preparation and human approval.',
        akemisDoes: 'Workflow design, specialized agent specs, deterministic guardrails, and fixed quote.',
        clientDoes: 'One focused 2-hour workshop with 1–2 business owners.',
        deliverable: 'Application & agentic blueprint + fixed-price plan',
        guarantee: 'Clear scope and guaranteed budget before full build starts.',
      },
      {
        num: '03', short: 'Prototype', duration: 'Days 5–10',
        title: 'Working prototype on your real data',
        tags: ['Clickable app', 'Real data', 'AI Agents v1', 'Cited sources'],
        summary: 'Within 10 business days, you test a live clickable application built on our proven engineering blocks (from Akemis Ledger) with AI agents wired to your real sample.',
        akemisDoes: 'Rapid UI assembly, first agents live, and transparent source citations.',
        clientDoes: 'Hands-on testing on 3 to 5 real cases to validate fit and accuracy.',
        deliverable: 'Live clickable prototype accessible online at Day 10',
        guarantee: 'Judge the actual product on your own data before scaling.',
      },
      {
        num: '04', short: 'Validation', duration: 'Weeks 3–4',
        title: 'Field validation, accuracy & governance',
        tags: ['Pilot tests', 'Human-in-Loop', 'Audit trail', 'Security'],
        summary: 'Fast iterations with real users, strict AI reliability controls (mandatory citations, confidence thresholds, 1-click human approval), RBAC, and security testing.',
        akemisDoes: 'UX refinements, accuracy benchmarks, role permissions, and full audit logging.',
        clientDoes: 'Pilot run on live cases and functional sign-off.',
        deliverable: 'Business & security acceptance signed off by your team',
        guarantee: 'No critical action ever runs without explicit human sign-off.',
      },
      {
        num: '05', short: 'Production', duration: 'Weeks 5–6',
        title: 'Production rollout & 100% ownership',
        tags: ['Your Cloud', '100% Git Code', '€0 / seat', 'Onboarding'],
        summary: 'Deployment to your chosen cloud region worldwide, live ERP/billing integration, team onboarding, and complete handover of your source code.',
        akemisDoes: 'Secure deployment, Git repository transfer, documentation, and launch support.',
        clientDoes: 'Team rollout—the software becomes a permanent company asset.',
        deliverable: 'Production application + 100% source code ownership',
        guarantee: 'Zero per-seat licensing fees, zero vendor lock-in.',
      },
    ],
    roiKicker: 'Economic simulator · SaaS replacement',
    roiH2: 'Measure your 36-month financial impact.',
    roiP: 'Adjust your team size and monthly SaaS spend per seat to compare against an owned Akemis application.',
    roiUsers: 'Number of users',
    roiSeat: 'Combined SaaS cost / user / month',
    roiHours: 'Manual hours saved / week (AI agents)',
    roiBarSaas: 'Cumulative SaaS cost (36 months)',
    roiBarAk: 'Owned Akemis app (build + cloud 36 months)',
    roiNetLabel: 'Estimated 3-year net savings (licenses alone)',
    roiPaybackLabel: 'Estimated payback',
    roiNewHireLabel: 'Cost per new hire',
    roiNewHireVal: '€0 / month',
    roiCta: 'Request my tailored ROI breakdown →',
    roiUnits: { users: 'users', month: '/ mo', week: 'h / wk', months: 'months', timeRoi: 'Time-saved ROI', viaAi: 'Via AI gains' },
    roiNotePrefix: 'Plus ~',
    roiNoteSuffix: ' hours/year freed up across your team by integrated AI agents.',
    cmpKicker: 'Transparent comparison',
    cmpH2: 'Akemis vs. Generic SaaS vs. Traditional Agencies.',
    cmpHeaders: ['Decision criterion', 'Akemis (Custom & Agentic)', 'Generic SaaS', 'Traditional Agency'],
    cmpRows: [
      ['Working prototype on real data', '✓ 7 to 10 business days', 'Instant, but rigid', '6 to 12 weeks'],
      ['Full production delivery', '✓ 3 to 6 weeks', 'Permanent Excel workarounds', '4 to 9 months'],
      ['Private-data AI agents', '✓ Native, cited, human-approved', 'Expensive generic add-ons', 'Heavy R&D surcharge'],
      ['Cost when your team doubles', '✓ Flat (€0 / extra seat)', 'Bill doubles forever', 'Heavy maintenance'],
      ['Code & data ownership', '✓ 100% client · Cloud of choice', '0% (vendor lock-in)', 'Contract-dependent'],
    ],
    ledgerKicker: 'Proof by usage · Akemis Ledger',
    ledgerH3: 'We build the mission-critical tools we rely on every day.',
    ledgerPBold: 'Akemis Ledger',
    ledgerPRest: ' runs our own international billing and operations. Building and operating our own software enforces the discipline we bring to clients: speed, clarity, and total control.',
    indepKicker: 'Dedicated track · Independents',
    indepH3: 'Working as an independent consultant?',
    indepP: 'To keep our B2B application studio razor-focused, administrative support for independent consultants and Ledger access have their own dedicated pathway.',
    indepCta: 'Contact the Independents desk →',
    faqKicker: 'Frequently asked questions',
    faqH2: 'Key answers before getting started.',
    faqP: 'Direct answers on timelines, data privacy, AI governance, and source code ownership.',
    faqs: [
      ['How much time does our team need to commit?', 'Very little: one focused 2-hour workshop in Step 02 to confirm business rules, followed by two 45-minute sessions to test the Day-10 prototype and sign off production.'],
      ['Is our company data ever used to train public AI models?', 'Never. We deploy on your chosen cloud region worldwide using enterprise zero-retention / zero-training LLM APIs or private models.'],
      ['Who owns the source code once live?', 'You own 100% of the source code, data schemas, and agentic workflows—with zero vendor lock-in and zero per-seat fees.'],
    ],
    contactKicker: 'Contact brief · Reply within 24 business hours',
    contactH2: "Let's scope your custom application.",
    contactP: 'Share a critical spreadsheet, slow manual workflow, or expensive SaaS tool. A senior Akemis architect prepares a concrete brief (architecture, timeline, ROI estimate) for a complimentary 30-minute call.',
    commits: [
      'Direct discussion with a senior architect (global timezone coverage)',
      'Clear timeline and ROI estimate from the very first call',
      'Mutual NDA signed on request before sharing any sample data',
    ],
    directEmail: 'Direct email:',
    formTopicLbl: 'What is your primary goal?',
    formTopics: ['Agentic AI Application', 'SaaS Replacement', 'Quoting / Excel Automation', 'Independents / Ledger'],
    formName: 'Full name *',
    formEmail: 'Work email *',
    formCompany: 'Company',
    formHorizon: 'Target timeline',
    formHorizons: ['Immediate (< 1 month)', 'This quarter (1–3 months)', 'Exploring / ROI study'],
    formMsg: 'Your current sources or workflow to simplify *',
    formMsgPh: 'e.g., Our team spends 3 hours per quote cross-checking Excel sheets and supplier PDFs...',
    formSubmit: 'Send my diagnostic brief →',
    formSending: 'Sending…',
    formSuccess: 'Thank you! Your brief has been received by the Akemis team—expect a reply within 24 business hours.',
    formFallbackMail: 'Or open directly in your email client →',
    footerCopy: '© 2026 Akemis Limited · Worldwide · Custom & Agentic Applications Since 2003',
    chatLauncher: 'Scope my project (AI)',
    chatBadge: 'Akemis Scoping Agent',
    chatTitle: 'Interactive Project Scoper',
    chatNotice: 'Zero-data-retention enterprise privacy. Contact details are only sent to Akemis if you choose to submit.',
    chatWelcome: 'Hello! In 30 seconds, I can estimate the timeline, architecture, and ROI for your custom or agentic app—then pre-fill your contact brief. What would you like to build?',
    chatQuick: [
      { id: 'devis', label: 'Automate quotes / Excel' },
      { id: 'saas', label: 'Replace a costly SaaS' },
      { id: 'finance', label: 'Document / Finance AI' },
      { id: 'custom', label: 'Custom business portal' },
    ],
    chatAskSize: 'Got it. Roughly how many people in your team will use this application?',
    chatSizes: ['5–15 users', '15–50 users', '50+ users'],
    chatPlaceholder: 'Or describe your workflow in your own words...',
    chatSend: 'Send',
    chatPrefillBtn: 'Pre-fill my contact form with this brief ↓',
    chatReset: 'Restart',
    chatReplyTpl: {
      header: 'Recommended Akemis Plan',
      line1: 'Day 10: Live clickable prototype wired to your real sample data',
      line2: 'Weeks 3–6: Supervised AI agents + ERP/API connectors + 100% code handover',
      line3: 'Licensing: €0 / user / month — full ownership in your chosen cloud',
      cta: 'Click below to transfer this structured brief directly into the contact form.',
    },
  },

  fr: {
    metaTitle: "Akemis — Applications sur mesure & agentiques IA · International",
    metaDesc:
      "Depuis 2003, Akemis conçoit et déploie en 3 à 6 semaines vos applications métier sur mesure et agents IA supervisés pour une clientèle internationale. Prototype en 10 jours, 100 % propriété du code.",
    ogLocale: 'fr_FR',
    brandSub: 'International · Depuis 2003',
    navApps: 'Applications',
    navProcess: 'Méthode 5 étapes',
    navRoi: 'Calculateur SaaS',
    navCompare: 'Comparatif',
    navFaq: 'FAQ',
    navCta: 'Demander un diagnostic →',
    eyebrow: 'Studio logiciel & IA agentique · Clientèle internationale depuis 2003',
    heroH1Prefix: 'Vos applications sur mesure et ',
    heroH1Em: 'agentiques',
    heroH1Suffix: ', livrées en semaines.',
    heroSub:
      'Nous transformons vos tableurs critiques, documents métier et abonnements SaaS rigides en logiciels propriétaires augmentés par des agents IA sous contrôle humain. Zéro licence par siège. 100 % du code chez vous.',
    ctaPrimary: 'Lancer un prototype en 10 jours →',
    ctaSecondary: 'Voir notre méthode en 5 étapes',
    coords: 'Fondé en 2003 · Hub Hong Kong · Opérations Internationales',
    hcTitle: 'Exemples livrés en production',
    hcBadge: 'Contrôle humain actif',
    hcTabs: { devis: 'Devis IA', saas: 'Anti-SaaS', finance: 'Finance PDF' },
    scenarios: {
      devis: [
        { t: 'Catalogues PDF & Cahiers des charges', s: 'Extraction structurée des références et délais', b: 'Automatisé' },
        { t: 'Calcul marges & fournisseurs', s: 'Croisement temps réel + citation des sources', b: 'Confiance 98 %' },
        { t: 'Validation humaine 1 clic', s: 'Devis prêt à envoyer & synchronisé ERP', b: '5× plus vite' },
      ],
      saas: [
        { t: 'Interface taillée pour vos statuts', s: "Fini les contournements Excel d'un CRM rigide", b: '3–6 sem.' },
        { t: 'Zéro taxe par utilisateur', s: 'De 10 à 200+ collaborateurs à coût fixe', b: '0 € / siège' },
        { t: 'Propriété intégrale du code', s: 'Hébergement dans la région cloud de votre choix', b: '100 % IP' },
      ],
      finance: [
        { t: 'Factures & Bons de commande', s: 'Extraction multi-devises et rapprochement', b: '0 ressaisie' },
        { t: "Détection d'anomalies", s: 'Doublons, TVA ou écarts tarifaires isolés', b: 'Auditable' },
        { t: 'Validation DAF & Export Ledger', s: 'Contrôle humain conservé avant paiement', b: 'Clôture ×4' },
      ],
    },
    metrics: [
      { v: 'Depuis 2003', l: "23+ ans d'ingénierie pour des clients internationaux" },
      { v: '7 à 10 jours', l: 'Premier prototype fonctionnel sur vos données réelles' },
      { v: '3 à 6 semaines', l: 'Mise en production complète, sécurisée et auditée' },
      { v: '100 % client', l: 'Propriété intégrale du code et 0 € / siège supplémentaire' },
    ],
    casesKicker: 'Ce que nous construisons',
    casesH2: "Des outils conçus autour de vos opérations, pas l'inverse.",
    casesP:
      'Contrairement aux logiciels génériques qui imposent leurs écrans et leurs tarifs par utilisateur, chaque application Akemis épouse vos données, vos marges et votre façon de travailler.',
    cases: [
      {
        bars: [
          ['Catalogue PDF · 140 pages', 'Indexé', 'blue'],
          ['Devis #418 · 42 lignes', 'Marge vérifiée ✓', 'mint'],
          ['Sources vérifiables ligne à ligne', '1 clic', 'blue'],
        ],
        h: 'Chiffrage & devis industriel agentique',
        p: "Vos agents IA lisent les cahiers des charges clients, croisent tarifs fournisseurs et délais d'achat, puis préparent un devis sourcé prêt à valider 5× plus vite.",
      },
      {
        bars: [
          ['Licences SaaS évitées (35 pers.)', '0 € / siège', 'mint'],
          ['CRM & Ops propriétaire', 'Code 100 %', 'blue'],
          ['Relances & synthèses auto', 'Actif', 'mint'],
        ],
        h: 'Remplacement de SaaS coûteux',
        p: "Remplacez un empilement d'abonnements par siège par une application web rapide, hébergée chez vous, amortie en 6 à 14 mois et sans verrouillage éditeur.",
      },
      {
        bars: [
          ['38 factures fournisseurs reçues', 'Extraites', 'blue'],
          ['1 écart de ligne détecté', 'À valider', 'amber'],
          ['Export ERP / Akemis Ledger', 'Prêt ✓', 'mint'],
        ],
        h: 'Workflows documentaires & finance',
        p: "Extraction multi-formats, rapprochement 3 voies avec vos commandes et détection d'anomalies avant paiement, avec piste d'audit complète et validation DAF.",
      },
    ],
    procKicker: 'Notre processus de mise en place · 5 étapes',
    procH2: "De vos sources brutes à la mise en production, sans zone d'ombre.",
    procP:
      "Cliquez sur chaque étape directement dans la trajectoire 3D pour explorer notre méthode, l'implication demandée à vos équipes, le livrable remis et nos garanties.",
    procHint: 'Cliquez sur une étape dans la scène 3D pour avancer',
    lblStep: 'Étape',
    lblPrev: '← Précédente',
    lblNext: 'Étape suivante →',
    lblAkemisDoes: 'Ce que fait Akemis',
    lblClientDoes: 'Implication de votre équipe',
    lblDeliverable: 'Livrable remis à cette étape',
    lblGuarantee: 'Garantie Akemis',
    steps: [
      {
        num: '01', short: 'Sources', duration: 'Jours 1 – 2',
        title: 'Inventaire & connexion de vos sources',
        tags: ['Excel / CSV', 'Catalogues PDF', 'ERP / CRM', 'Emails'],
        summary: 'Nous partons de votre matière réelle : tableurs Excel critiques, catalogues PDF, boîtes mail, ERP/CRM et historiques de devis. Nous structurons une base fiable et prête pour vos agents IA.',
        akemisDoes: 'Cartographie des sources, nettoyage de structure et mise en place des connecteurs sécurisés en lecture seule.',
        clientDoes: "Partage d'un échantillon représentatif de documents et fichiers (sous NDA si souhaité).",
        deliverable: 'Cartographie des flux & schéma de données validé',
        guarantee: 'Zéro perturbation de vos outils en production pendant toute la conception.',
      },
      {
        num: '02', short: 'Processus', duration: 'Jours 3 – 4',
        title: 'Modélisation des processus & règles métier',
        tags: ['Règles de marge', 'Workflows', 'Droits RBAC', 'Garde-fous IA'],
        summary: "Nous formalisons avec précision vos règles de calcul, marges, délais, exceptions et droits d'accès — en traçant la frontière exacte entre ce que prépare l'agent IA et ce que décide votre équipe.",
        akemisDoes: 'Design des workflows, architecture des agents IA, garde-fous déterministes et budget forfaitaire fixe.',
        clientDoes: 'Atelier ciblé de 2h avec 1 ou 2 référents métier pour trancher les règles clés.',
        deliverable: 'Architecture applicative & agentique + forfait garanti',
        guarantee: 'Périmètre limpide et chiffrage ferme avant de lancer la construction.',
      },
      {
        num: '03', short: 'Prototype', duration: 'Jours 5 – 10',
        title: 'Prototype fonctionnel sur vos vraies données',
        tags: ['App cliquable', 'Données réelles', 'Agents IA v1', 'Sources citées'],
        summary: "En 10 jours ouvrés, vous manipulez une première application réelle assemblée sur nos briques éprouvées (issues d'Akemis Ledger), avec vos premiers agents IA connectés à votre échantillon.",
        akemisDoes: "Développement rapide de l'interface, des premiers agents et de l'affichage des sources citées.",
        clientDoes: "Test concret sur 3 à 5 dossiers réels pour valider l'ergonomie et la justesse métier.",
        deliverable: 'Application prototype cliquable en ligne dès J+10',
        guarantee: "Vous jugez sur pièce avec vos propres données avant d'industrialiser.",
      },
      {
        num: '04', short: 'Validation', duration: 'Semaines 3 – 4',
        title: 'Validation terrain, fiabilité & gouvernance',
        tags: ['Tests terrain', 'Human-in-Loop', 'Audit trail', 'Sécurité'],
        summary: 'Itérations courtes avec vos utilisateurs clés, renforcement de la fiabilité IA (citation obligatoire des sources, seuils de confiance, validation humaine en 1 clic), permissions par rôle et tests sécurité.',
        akemisDoes: "Ajustements ergonomiques, tests de précision, contrôle d'accès (RBAC) et piste d'audit complète.",
        clientDoes: 'Pilote sur dossiers réels et validation de la recette fonctionnelle.',
        deliverable: 'Recette métier & sécurité validée par vos équipes',
        guarantee: "Aucune décision sensible n'est exécutée sans validation humaine explicite.",
      },
      {
        num: '05', short: 'Mise en prod', duration: 'Semaines 5 – 6',
        title: 'Mise en production & propriété intégrale',
        tags: ['Votre Cloud', '100 % Code Git', '0 € / siège', 'Formation'],
        summary: "Déploiement sur l'infrastructure cloud de votre choix (dans votre région), connexion définitive à votre ERP/facturation, prise en main équipe et transfert complet du code source.",
        akemisDoes: 'Mise en production sécurisée, transfert du dépôt Git, documentation et accompagnement au lancement.',
        clientDoes: "Déploiement auprès de vos utilisateurs — l'application devient votre actif durable.",
        deliverable: 'Application en production + 100 % du code source',
        guarantee: '0 € de licence par utilisateur supplémentaire, zéro verrouillage fournisseur.',
      },
    ],
    roiKicker: 'Simulateur économique · Remplacement SaaS',
    roiH2: "Mesurez l'impact financier sur 36 mois.",
    roiP: 'Ajustez la taille de votre équipe et vos licences mensuelles pour comparer avec une application propriétaire Akemis.',
    roiUsers: "Nombre d'utilisateurs",
    roiSeat: 'Coût SaaS cumulé / utilisateur / mois',
    roiHours: 'Heures manuelles libérées / semaine (agents IA)',
    roiBarSaas: 'Coût SaaS cumulé (36 mois)',
    roiBarAk: 'Application propriétaire Akemis (build + cloud 36 mois)',
    roiNetLabel: 'Économie nette estimée sur 3 ans (licences seules)',
    roiPaybackLabel: 'Amortissement estimé',
    roiNewHireLabel: 'Surcoût par recrue',
    roiNewHireVal: '0 € / mois',
    roiCta: 'Demander mon chiffrage précis →',
    roiUnits: { users: 'utilisateurs', month: '/ mois', week: 'h / sem.', months: 'mois', timeRoi: 'ROI temps gagné', viaAi: 'Via gains IA' },
    roiNotePrefix: "Auxquels s'ajoutent ~",
    roiNoteSuffix: ' h/an libérées par vos agents IA.',
    cmpKicker: 'Comparatif transparent',
    cmpH2: 'Akemis face au SaaS générique et aux ESN classiques.',
    cmpHeaders: ['Critère décisif', 'Akemis (Sur mesure & Agentique)', 'Logiciel SaaS générique', 'ESN traditionnelle'],
    cmpRows: [
      ['1er prototype sur données réelles', '✓ 7 à 10 jours ouvrés', 'Immédiat mais figé', '6 à 12 semaines'],
      ['Mise en production', '✓ 3 à 6 semaines', 'Contournements Excel durables', '4 à 9 mois'],
      ['Agents IA sur données privées', '✓ Natifs, sourcés, validation humaine', 'Options génériques coûteuses', 'Surcoût R&D important'],
      ['Évolution de la facture (équipe ×2)', '✓ Fixe (0 € / siège supplémentaire)', 'Facture doublée à vie', 'TMA lourde'],
      ['Propriété intellectuelle & code', '✓ 100 % client · Cloud au choix', '0 % (lock-in éditeur)', 'Variable'],
    ],
    ledgerKicker: "Preuve par l'usage · Akemis Ledger",
    ledgerH3: 'Nous utilisons nos propres applications critiques au quotidien.',
    ledgerPBold: 'Akemis Ledger',
    ledgerPRest: ' pilote notre facturation et nos opérations internationales. Concevoir nos propres outils nous impose la même discipline pour nos clients : simplicité, fiabilité et maîtrise complète des données.',
    indepKicker: 'Parcours dédié · Indépendants',
    indepH3: 'Vous travaillez en indépendant ?',
    indepP: "Pour préserver une lisibilité maximale sur notre studio d'applications B2B, l'accompagnement administratif des consultants indépendants et l'accès à Ledger disposent de leur propre canal.",
    indepCta: "Contacter l'équipe Indépendants →",
    faqKicker: 'Questions fréquentes',
    faqH2: "L'essentiel avant de démarrer.",
    faqP: 'Réponses directes sur les délais, la sécurité de vos données, la gouvernance IA et la propriété du code.',
    faqs: [
      ['Quelle implication est nécessaire de la part de nos équipes ?', "Un atelier ciblé de 2 heures à l'étape 02 pour valider vos règles métier, puis deux sessions de 45 minutes pour tester le prototype à J+10 et valider la mise en production."],
      ["Nos données servent-elles à entraîner des modèles d'IA publics ?", 'Non, jamais. Nous déployons sur le cloud de votre choix (dans votre région) avec des API professionnelles sous contrat zéro rétention et zéro entraînement.'],
      ["Qui détient le code source une fois l'application en production ?", 'Vous êtes propriétaire à 100 % du code source, des schémas de données et des workflows agentiques, sans aucune dépendance ni licence par utilisateur.'],
    ],
    contactKicker: 'Fiche de contact · Réponse sous 24h ouvrées',
    contactH2: "Parlons de votre projet d'application.",
    contactP: 'Décrivez un tableur critique, un processus manuel ou un SaaS coûteux à remplacer. Un architecte senior Akemis prépare un premier diagnostic concret (architecture, délai, estimation ROI) pour un échange offert de 30 minutes.',
    commits: [
      'Échange direct avec un architecte senior (tous fuseaux internationaux)',
      'Estimation claire du délai et du retour sur investissement dès le 1er appel',
      'Accord de confidentialité (NDA) signé sur simple demande',
    ],
    directEmail: 'Contact direct :',
    formTopicLbl: 'Quel est votre besoin prioritaire ?',
    formTopics: ['Application agentique IA', 'Remplacement SaaS', 'Devis / Automatisation Excel', 'Indépendants / Ledger'],
    formName: 'Nom & Prénom *',
    formEmail: 'Email professionnel *',
    formCompany: 'Entreprise',
    formHorizon: 'Horizon souhaité',
    formHorizons: ['Immédiat (< 1 mois)', 'Ce trimestre (1–3 mois)', 'Exploration / Étude ROI'],
    formMsg: 'Vos sources actuelles ou processus à simplifier *',
    formMsgPh: 'Ex : Nos équipes croisent 5 fichiers Excel et des PDF fournisseurs pour chiffrer nos devis...',
    formSubmit: 'Envoyer ma demande de diagnostic →',
    formSending: 'Envoi en cours…',
    formSuccess: "Merci ! Votre demande a bien été transmise à l'équipe Akemis — réponse sous 24h ouvrées.",
    formFallbackMail: 'Ou ouvrir dans votre messagerie →',
    footerCopy: '© 2026 Akemis Limited · International · Applications sur mesure & agentiques depuis 2003',
    chatLauncher: 'Cadrer mon projet (IA)',
    chatBadge: 'Agent de Cadrage Akemis',
    chatTitle: 'Cadrage Express Interactif',
    chatNotice: "Confidentialité entreprise zéro rétention. Vos coordonnées ne sont transmises qu'à Akemis si vous validez l'envoi.",
    chatWelcome: "Bonjour ! En 30 secondes, je vous aide à estimer le délai, l'architecture et le ROI de votre application agentique — puis je pré-remplis votre fiche de contact. Quel est votre objectif ?",
    chatQuick: [
      { id: 'devis', label: 'Automatiser devis / Excel' },
      { id: 'saas', label: 'Remplacer un SaaS coûteux' },
      { id: 'finance', label: 'Workflow Finance / PDF' },
      { id: 'custom', label: 'Application métier sur mesure' },
    ],
    chatAskSize: 'Parfait. Combien de personnes dans votre équipe utiliseront cet outil ?',
    chatSizes: ['5–15 utilisateurs', '15–50 utilisateurs', '50+ utilisateurs'],
    chatPlaceholder: 'Ou décrivez votre besoin en quelques mots...',
    chatSend: 'Envoyer',
    chatPrefillBtn: 'Pré-remplir ma fiche de contact avec ce cadrage ↓',
    chatReset: 'Recommencer',
    chatReplyTpl: {
      header: 'Plan Akemis recommandé',
      line1: 'J+10 : Prototype cliquable sur un échantillon de vos vraies données',
      line2: 'Semaines 3–6 : Agents IA supervisés + connecteurs ERP/API + remise 100 % du code',
      line3: 'Licences : 0 € / utilisateur / mois — hébergement dans votre cloud',
      cta: 'Cliquez ci-dessous pour transférer ce brief structuré directement dans la fiche de contact.',
    },
  },

  es: {
    metaTitle: 'Akemis — Aplicaciones a medida y agénticas de IA · Internacional',
    metaDesc:
      'Desde 2003, Akemis diseña y despliega en 3 a 6 semanas aplicaciones empresariales a medida y agentes de IA supervisados para clientes internacionales. Prototipo en 10 días y 100 % propiedad del código.',
    ogLocale: 'es_ES',
    brandSub: 'Internacional · Desde 2003',
    navApps: 'Aplicaciones',
    navProcess: 'Método 5 pasos',
    navRoi: 'Calculadora SaaS',
    navCompare: 'Comparativa',
    navFaq: 'FAQ',
    navCta: 'Solicitar diagnóstico →',
    eyebrow: 'Estudio de software e IA agéntica · Clientes internacionales desde 2003',
    heroH1Prefix: 'Sus aplicaciones a medida y ',
    heroH1Em: 'agénticas',
    heroH1Suffix: ', listas en semanas.',
    heroSub:
      'Transformamos hojas de cálculo críticas, documentos y suscripciones SaaS rígidas en software propio potenciado por agentes de IA bajo control humano. Sin licencias por usuario. 100 % propiedad del código.',
    ctaPrimary: 'Prototipo en 10 días →',
    ctaSecondary: 'Ver nuestro método en 5 pasos',
    coords: 'Fundado en 2003 · Hub Hong Kong · Operaciones Internacionales',
    hcTitle: 'Ejemplos en producción',
    hcBadge: 'Control humano activo',
    hcTabs: { devis: 'Presupuestos IA', saas: 'Anti-SaaS', finance: 'Finanzas PDF' },
    scenarios: {
      devis: [
        { t: 'Catálogos PDF y licitaciones', s: 'Extracción estructurada de referencias y plazos', b: 'Automatizado' },
        { t: 'Cálculo de costes y márgenes', s: 'Cruce en tiempo real con fuentes citadas', b: '98 % precisión' },
        { t: 'Validación humana en 1 clic', s: 'Oferta lista para enviar y sincronizada con ERP', b: '5× más rápido' },
      ],
      saas: [
        { t: 'Diseñado según sus reglas', s: 'Adiós a los parches en Excel sobre CRM rígidos', b: '3–6 sem.' },
        { t: 'Sin coste por usuario', s: 'Escale de 10 a 200+ personas con coste fijo', b: '0 € / usuario' },
        { t: '100 % propiedad intelectual', s: 'Alojado en la región cloud que usted elija', b: 'Sin lock-in' },
      ],
      finance: [
        { t: 'Facturas y órdenes de compra', s: 'Extracción multidivisa y conciliación 3 vías', b: 'Cero tecleo' },
        { t: 'Detección de anomalías', s: 'Duplicados, impuestos o desvíos detectados al instante', b: 'Auditable' },
        { t: 'Aprobación financiera y ERP', s: 'Firma humana obligatoria antes de cada pago', b: 'Cierre ×4' },
      ],
    },
    metrics: [
      { v: 'Desde 2003', l: 'Más de 23 años de ingeniería internacional' },
      { v: '7–10 días', l: 'Primer prototipo funcional con sus datos reales' },
      { v: '3–6 semanas', l: 'Despliegue completo en producción, auditado y seguro' },
      { v: '100 % propio', l: 'Propiedad total del código y 0 € por asiento extra' },
    ],
    casesKicker: 'Qué construimos',
    casesH2: 'Software diseñado alrededor de su operativa, no al revés.',
    casesP: 'A diferencia del SaaS genérico que impone flujos rígidos y tarifas crecientes por usuario, cada aplicación Akemis se adapta exactamente a sus datos y márgenes.',
    cases: [
      {
        bars: [
          ['Catálogo PDF · 140 páginas', 'Indexado', 'blue'],
          ['Oferta #418 · 42 partidas', 'Margen verificado ✓', 'mint'],
          ['Fuentes verificables línea a línea', '1 clic', 'blue'],
        ],
        h: 'Presupuestos industriales con IA',
        p: 'Los agentes leen especificaciones, cruzan tarifas de proveedores y plazos de compra, y preparan presupuestos documentados 5× más rápido.',
      },
      {
        bars: [
          ['Licencias SaaS eliminadas (35 usr.)', '0 € / asiento', 'mint'],
          ['CRM y Operaciones propio', '100 % Código', 'blue'],
          ['Seguimientos automáticos', 'Activo', 'mint'],
        ],
        h: 'Sustitución de SaaS costosos',
        p: 'Reemplace suscripciones mensuales por asiento con una aplicación web propia alojada en su nube, amortizada habitualmente en 6 a 14 meses.',
      },
      {
        bars: [
          ['38 facturas recibidas', 'Extraídas', 'blue'],
          ['1 desvío detectado', 'Revisar', 'amber'],
          ['Exportación ERP / Ledger', 'Listo ✓', 'mint'],
        ],
        h: 'Flujos documentales y finanzas',
        p: 'Extracción multiformato, conciliación con pedidos y alerta de anomalías antes del pago, con trazabilidad total y validación directiva.',
      },
    ],
    procKicker: 'Nuestro método de implantación · 5 pasos',
    procH2: 'De sus fuentes actuales a producción, sin zonas grises.',
    procP: 'Haga clic directamente en cada paso de la trayectoria 3D para ver qué hace Akemis, la mínima carga para su equipo, el entregable y nuestras garantías.',
    procHint: 'Haga clic en un paso 3D para recorrer el proceso',
    lblStep: 'Paso',
    lblPrev: '← Anterior',
    lblNext: 'Siguiente paso →',
    lblAkemisDoes: 'Qué hace Akemis',
    lblClientDoes: 'Implicación de su equipo',
    lblDeliverable: 'Entregable concreto',
    lblGuarantee: 'Garantía Akemis',
    steps: [
      {
        num: '01', short: 'Fuentes', duration: 'Días 1–2',
        title: 'Inventario y conexión segura de fuentes',
        tags: ['Excel / CSV', 'Catálogos PDF', 'ERP / CRM', 'Emails'],
        summary: 'Partimos de su operativa real: hojas de cálculo críticas, catálogos PDF, correos y datos ERP para estructurar una base sólida lista para agentes de IA.',
        akemisDoes: 'Auditoría de formatos, diseño del modelo de datos y conectores seguros de solo lectura.',
        clientDoes: 'Compartir una muestra representativa de documentos (bajo NDA si se solicita).',
        deliverable: 'Mapa de flujos y esquema de datos validado',
        guarantee: 'Cero interrupción en sus sistemas actuales durante el diseño.',
      },
      {
        num: '02', short: 'Procesos', duration: 'Días 3–4',
        title: 'Modelado de procesos y reglas de negocio',
        tags: ['Márgenes', 'Flujos', 'Permisos RBAC', 'Controles IA'],
        summary: 'Formalizamos sus fórmulas de cálculo, márgenes, excepciones y permisos, definiendo la frontera exacta entre la preparación agéntica y la decisión humana.',
        akemisDoes: 'Arquitectura de agentes, reglas deterministas y presupuesto cerrado.',
        clientDoes: 'Taller enfocado de 2 horas con 1–2 responsables de negocio.',
        deliverable: 'Arquitectura aplicativa y agéntica + precio cerrado',
        guarantee: 'Alcance transparente y coste fijo antes de construir.',
      },
      {
        num: '03', short: 'Prototipo', duration: 'Días 5–10',
        title: 'Prototipo funcional con sus datos reales',
        tags: ['App navegable', 'Datos reales', 'Agentes IA v1', 'Citas exactas'],
        summary: 'En 10 días laborables prueba una primera aplicación navegable construida sobre nuestros módulos probados (Akemis Ledger) conectada a su muestra real.',
        akemisDoes: 'Desarrollo ágil de interfaz, primeros agentes y citas verificables de fuentes.',
        clientDoes: 'Prueba práctica sobre 3 a 5 casos reales de su empresa.',
        deliverable: 'Prototipo navegable en línea desde el día 10',
        guarantee: 'Valida el valor real con sus propios datos antes de pasar a producción.',
      },
      {
        num: '04', short: 'Validación', duration: 'Semanas 3–4',
        title: 'Validación en campo, precisión y gobernanza',
        tags: ['Piloto real', 'Control humano', 'Auditoría', 'Seguridad'],
        summary: 'Iteraciones rápidas con usuarios reales, controles estrictos de fiabilidad IA, permisos por rol y pruebas de seguridad completas.',
        akemisDoes: 'Ajustes de usabilidad, pruebas de precisión, control RBAC y trazabilidad.',
        clientDoes: 'Piloto en casos reales y firma de aceptación funcional.',
        deliverable: 'Aceptación funcional y de seguridad firmada',
        guarantee: 'Ninguna acción crítica se ejecuta sin validación humana explícita.',
      },
      {
        num: '05', short: 'Producción', duration: 'Semanas 5–6',
        title: 'Puesta en producción y propiedad total',
        tags: ['Su Cloud', '100 % Código Git', '0 € / usuario', 'Formación'],
        summary: 'Despliegue en su región cloud preferida, integración definitiva con su ERP/facturación, formación del equipo y entrega íntegra del código fuente.',
        akemisDoes: 'Despliegue seguro, traspaso del repositorio Git, documentación y soporte de arranque.',
        clientDoes: 'Adopción por el equipo: la aplicación es un activo permanente suyo.',
        deliverable: 'Aplicación en producción + 100 % del código fuente',
        guarantee: '0 € por usuario adicional y cero dependencia de proveedor.',
      },
    ],
    roiKicker: 'Simulador financiero · Sustitución SaaS',
    roiH2: 'Calcule su ahorro en 36 meses.',
    roiP: 'Ajuste el número de usuarios y el coste mensual de sus licencias SaaS para comparar con una aplicación propia Akemis.',
    roiUsers: 'Número de usuarios',
    roiSeat: 'Coste SaaS acumulado / usuario / mes',
    roiHours: 'Horas manuales ahorradas / semana (agentes IA)',
    roiBarSaas: 'Coste SaaS acumulado (36 meses)',
    roiBarAk: 'App propia Akemis (desarrollo + cloud 36 meses)',
    roiNetLabel: 'Ahorro neto estimado en 3 años (solo licencias)',
    roiPaybackLabel: 'Amortización estimada',
    roiNewHireLabel: 'Coste por nuevo miembro',
    roiNewHireVal: '0 € / mes',
    roiCta: 'Solicitar mi cálculo ROI detallado →',
    roiUnits: { users: 'usuarios', month: '/ mes', week: 'h / sem.', months: 'meses', timeRoi: 'ROI por tiempo', viaAi: 'Vía eficiencia IA' },
    roiNotePrefix: 'Además de ~',
    roiNoteSuffix: ' h/año liberadas en su equipo por los agentes de IA.',
    cmpKicker: 'Comparativa transparente',
    cmpH2: 'Akemis frente al SaaS genérico y consultoras tradicionales.',
    cmpHeaders: ['Criterio clave', 'Akemis (A medida & Agéntico)', 'SaaS genérico', 'Consultora tradicional'],
    cmpRows: [
      ['Prototipo con datos reales', '✓ 7 a 10 días laborables', 'Inmediato pero rígido', '6 a 12 semanas'],
      ['Puesta en producción', '✓ 3 a 6 semanas', 'Parches constantes en Excel', '4 a 9 meses'],
      ['Agentes IA en datos privados', '✓ Nativos, citados, supervisados', 'Extras genéricos caros', 'Sobrecoste I+D'],
      ['Coste al duplicar equipo', '✓ Fijo (0 € / asiento extra)', 'Factura duplicada siempre', 'Mantenimiento pesado'],
      ['Propiedad del código', '✓ 100 % cliente · Cloud propio', '0 % (lock-in)', 'Variable'],
    ],
    ledgerKicker: 'Prueba real · Akemis Ledger',
    ledgerH3: 'Construimos las herramientas críticas que usamos cada día.',
    ledgerPBold: 'Akemis Ledger',
    ledgerPRest: ' gestiona nuestra propia facturación y operaciones internacionales. Operar nuestro propio software garantiza a nuestros clientes simplicidad, robustez y control total.',
    indepKicker: 'Canal dedicado · Independientes',
    indepH3: '¿Trabaja como consultor independiente?',
    indepP: 'Para mantener un enfoque claro en nuestro estudio B2B, el soporte administrativo a independientes y el acceso a Ledger cuentan con su propio canal dedicado.',
    indepCta: 'Contactar al equipo de Independientes →',
    faqKicker: 'Preguntas frecuentes',
    faqH2: 'Respuestas clave antes de empezar.',
    faqP: 'Plazos reales, confidencialidad de datos, gobernanza de IA y propiedad intelectual.',
    faqs: [
      ['¿Cuánto tiempo requiere de nuestro equipo?', 'Un taller enfocado de 2 horas en el paso 02 y dos sesiones de 45 minutos para validar el prototipo del día 10 y la salida a producción.'],
      ['¿Se usan nuestros datos para entrenar modelos públicos de IA?', 'Nunca. Desplegamos en su nube preferida con APIs empresariales de cero retención y cero entrenamiento.'],
      ['¿Quién es propietario del código fuente?', 'Usted posee el 100 % del código fuente, las bases de datos y los flujos agénticos, sin costes por usuario.'],
    ],
    contactKicker: 'Ficha de contacto · Respuesta en 24h laborables',
    contactH2: 'Hablemos de su aplicación a medida.',
    contactP: 'Cuéntenos qué hoja de cálculo crítica, proceso lento o SaaS costoso desea sustituir. Un arquitecto senior prepara un diagnóstico concreto para una sesión gratuita de 30 minutos.',
    commits: [
      'Conversación directa con un arquitecto senior (cobertura horaria global)',
      'Estimación clara de plazos y ROI desde la primera llamada',
      'Acuerdo de confidencialidad (NDA) disponible bajo solicitud',
    ],
    directEmail: 'Email directo:',
    formTopicLbl: '¿Cuál es su prioridad?',
    formTopics: ['Aplicación agéntica de IA', 'Sustitución de SaaS', 'Presupuestos / Excel', 'Independientes / Ledger'],
    formName: 'Nombre y apellidos *',
    formEmail: 'Email profesional *',
    formCompany: 'Empresa',
    formHorizon: 'Horizonte deseado',
    formHorizons: ['Inmediato (< 1 mes)', 'Este trimestre (1–3 meses)', 'Exploración / Estudio ROI'],
    formMsg: 'Sus fuentes actuales o proceso a simplificar *',
    formMsgPh: 'Ej.: Nuestro equipo cruza 5 Excel y PDFs de proveedores para preparar cada oferta...',
    formSubmit: 'Enviar mi solicitud de diagnóstico →',
    formSending: 'Enviando…',
    formSuccess: '¡Gracias! Su solicitud ha sido enviada al equipo de Akemis — respuesta en 24h laborables.',
    formFallbackMail: 'O abrir en su cliente de correo →',
    footerCopy: '© 2026 Akemis Limited · Internacional · Aplicaciones a medida y agénticas desde 2003',
    chatLauncher: 'Definir mi proyecto (IA)',
    chatBadge: 'Agente de Alcance Akemis',
    chatTitle: 'Diagnóstico Interactivo Express',
    chatNotice: 'Privacidad empresarial sin retención ni entrenamiento. Sus datos solo se envían a Akemis si decide remitir el formulario.',
    chatWelcome: '¡Hola! En 30 segundos puedo estimar el plazo, la arquitectura y el ROI de su aplicación agéntica y rellenar su ficha de contacto. ¿Qué desea construir?',
    chatQuick: [
      { id: 'devis', label: 'Automatizar presupuestos / Excel' },
      { id: 'saas', label: 'Sustituir un SaaS costoso' },
      { id: 'finance', label: 'Flujos Finanzas / PDF' },
      { id: 'custom', label: 'Portal empresarial a medida' },
    ],
    chatAskSize: 'Perfecto. ¿Aproximadamente cuántas personas utilizarán la aplicación?',
    chatSizes: ['5–15 usuarios', '15–50 usuarios', '50+ usuarios'],
    chatPlaceholder: 'O describa su proceso con sus propias palabras...',
    chatSend: 'Enviar',
    chatPrefillBtn: 'Rellenar la ficha de contacto con este resumen ↓',
    chatReset: 'Reiniciar',
    chatReplyTpl: {
      header: 'Plan Akemis recomendado',
      line1: 'Día 10: Prototipo navegable con datos reales',
      line2: 'Semanas 3–6: Agentes IA supervisados + conectores ERP/API + 100 % código propio',
      line3: 'Licencias: 0 € / usuario / mes en su propia nube',
      cta: 'Pulse abajo para cargar este resumen en la ficha de contacto.',
    },
  },

  de: {
    metaTitle: 'Akemis — Maßgeschneiderte & Agentische KI-Anwendungen · International',
    metaDesc:
      'Seit 2003 entwickelt und liefert Akemis in 3 bis 6 Wochen maßgeschneiderte Geschäftsanwendungen und überwachte KI-Agenten weltweit. Prototyp in 10 Tagen, 100 % Code-Eigentum.',
    ogLocale: 'de_DE',
    brandSub: 'International · Seit 2003',
    navApps: 'Anwendungen',
    navProcess: '5-Schritte-Methode',
    navRoi: 'SaaS-Rechner',
    navCompare: 'Vergleich',
    navFaq: 'FAQ',
    navCta: 'Kostenlose Analyse →',
    eyebrow: 'Studio für Individualsoftware & Agentische KI · International seit 2003',
    heroH1Prefix: 'Ihre maßgeschneiderten & ',
    heroH1Em: 'agentischen',
    heroH1Suffix: ' Apps, in Wochen live.',
    heroSub:
      'Wir verwandeln kritische Tabellen, Dokumente und starre SaaS-Abos in eigene Software mit überwachten KI-Agenten. Keine Lizenzkosten pro Nutzer. 100 % Code-Eigentum.',
    ctaPrimary: 'Prototyp in 10 Tagen starten →',
    ctaSecondary: 'Unsere 5-Schritte-Methode ansehen',
    coords: 'Gegründet 2003 · Hub Hongkong · Internationale Kunden',
    hcTitle: 'Beispiele aus der Praxis',
    hcBadge: 'Human-in-the-Loop',
    hcTabs: { devis: 'KI-Angebote', saas: 'Anti-SaaS', finance: 'Finanz-PDFs' },
    scenarios: {
      devis: [
        { t: 'Lieferanten-PDFs & RFQs', s: 'Strukturierte Extraktion von Spezifikationen & Lieferzeiten', b: 'Automatisiert' },
        { t: 'Kalkulation & Margen', s: 'Echtzeit-Preisabgleich mit exakten Quellenangaben', b: '98 % Präzision' },
        { t: '1-Klick-Freigabe', s: 'Angebotsentwurf direkt mit Ihrem ERP synchronisiert', b: '5× schneller' },
      ],
      saas: [
        { t: 'Exakt nach Ihren Regeln', s: 'Schluss mit Excel-Workarounds um starre SaaS-Tools', b: '3–6 Wochen' },
        { t: 'Keine Nutzergebühren', s: 'Wachsen Sie von 10 auf 200+ Nutzer zum Festpreis', b: '0 € / Platz' },
        { t: '100 % Code-Eigentum', s: 'Hosting in Ihrer bevorzugten Cloud-Region weltweit', b: 'Kein Lock-in' },
      ],
      finance: [
        { t: 'Rechnungen & Bestellungen', s: 'Mehrwährungs-Extraktion & 3-Wege-Abgleich', b: 'Kein Abtippen' },
        { t: 'Anomalie-Erkennung', s: 'Dubletten, Steuerfehler & Preisabweichungen sofort erkannt', b: 'Auditierbar' },
        { t: 'CFO-Freigabe & Export', s: 'Menschliche Kontrolle vor jeder Zahlung', b: '4× schneller' },
      ],
    },
    metrics: [
      { v: 'Seit 2003', l: 'Über 23 Jahre internationale Software-Erfahrung' },
      { v: '7–10 Tage', l: 'Klickbarer Prototyp mit Ihren echten Daten' },
      { v: '3–6 Wochen', l: 'Sicherer Produktivstart inkl. Audit-Trail' },
      { v: '100 % Eigentum', l: 'Voller Quellcode & 0 € pro zusätzlichem Nutzer' },
    ],
    casesKicker: 'Was wir entwickeln',
    casesH2: 'Software für Ihre Prozesse — nicht umgekehrt.',
    casesP: 'Anders als Standard-SaaS mit starren Masken und steigenden Pro-Kopf-Gebühren bildet jede Akemis-App Ihre Daten, Margen und Abläufe exakt ab.',
    cases: [
      {
        bars: [
          ['Lieferantenkatalog · 140 S.', 'Indexiert', 'blue'],
          ['Angebot #418 · 42 Positionen', 'Marge geprüft ✓', 'mint'],
          ['Quellen je Position verlinkt', '1 Klick', 'blue'],
        ],
        h: 'Agentische Angebotskalkulation',
        p: 'KI-Agenten lesen Ausschreibungen, gleichen Lieferantenpreise und Lieferzeiten ab und erstellen quellenbasierte Angebote 5× schneller.',
      },
      {
        bars: [
          ['Gesparte SaaS-Lizenzen (35 Plätze)', '0 € / Platz', 'mint'],
          ['Eigenes CRM & Operations', '100 % Code', 'blue'],
          ['Automatische Follow-ups', 'Aktiv', 'mint'],
        ],
        h: 'Ablösung teurer SaaS-Abos',
        p: 'Ersetzen Sie nutzerabhängige Abos durch eine schnelle eigene Web-App in Ihrer Cloud — meist in 6 bis 14 Monaten amortisiert.',
      },
      {
        bars: [
          ['38 Eingangsrechnungen', 'Extrahiert', 'blue'],
          ['1 Positionsabweichung', 'Prüfen', 'amber'],
          ['ERP / Akemis Ledger Export', 'Bereit ✓', 'mint'],
        ],
        h: 'Dokumenten- & Finanz-Workflows',
        p: 'Automatisierte Extraktion, Bestellabgleich und Anomalieprüfung vor Freigabe — vollständig nachvollziehbar für Ihr Finanzteam.',
      },
    ],
    procKicker: 'Unsere 5-Schritte-Methode',
    procH2: 'Von Ihren Rohdaten bis zum Produktivbetrieb — transparent geplant.',
    procP: 'Klicken Sie direkt auf einen Schritt in der 3D-Ansicht, um Leistungen, den geringen Zeitaufwand Ihres Teams, Ergebnisse und Garantien zu prüfen.',
    procHint: 'Klicken Sie auf einen 3D-Schritt zur Navigation',
    lblStep: 'Schritt',
    lblPrev: '← Zurück',
    lblNext: 'Nächster Schritt →',
    lblAkemisDoes: 'Leistung von Akemis',
    lblClientDoes: 'Aufwand Ihres Teams',
    lblDeliverable: 'Konkretes Ergebnis',
    lblGuarantee: 'Akemis-Garantie',
    steps: [
      {
        num: '01', short: 'Datenquellen', duration: 'Tage 1–2',
        title: 'Bestandsaufnahme & sichere Datenanbindung',
        tags: ['Excel / CSV', 'Lieferanten-PDFs', 'ERP / CRM', 'E-Mails'],
        summary: 'Wir starten mit Ihrer realen Datenbasis — kritischen Excel-Tabellen, PDF-Katalogen, E-Mails und ERP-Daten — für ein sauberes KI-Fundament.',
        akemisDoes: 'Datenanalyse, Strukturierung und Einrichtung sicherer Lese-Konnektoren.',
        clientDoes: 'Bereitstellung einer repräsentativen Datenprobe (auf Wunsch unter NDA).',
        deliverable: 'Datenfluss-Karte & validiertes Datenmodell',
        guarantee: 'Keine Beeinträchtigung Ihrer laufenden Systeme.',
      },
      {
        num: '02', short: 'Prozesse', duration: 'Tage 3–4',
        title: 'Prozessmodellierung & Geschäftsregeln',
        tags: ['Margenregeln', 'Workflows', 'RBAC-Rechte', 'KI-Leitplanken'],
        summary: 'Wir definieren Berechnungsregeln, Ausnahmen, Zugriffsrechte und die klare Grenze zwischen KI-Vorbereitung und menschlicher Entscheidung.',
        akemisDoes: 'Workflow-Architektur, Agenten-Spezifikation, deterministische Prüfregeln & Festpreis.',
        clientDoes: 'Ein fokussierter 2-Stunden-Workshop mit 1–2 Fachverantwortlichen.',
        deliverable: 'Anwendungs- & Agenten-Architektur + Festpreis',
        guarantee: 'Klarer Umfang und verbindliches Budget vor Entwicklungsstart.',
      },
      {
        num: '03', short: 'Prototyp', duration: 'Tage 5–10',
        title: 'Klickbarer Prototyp mit Ihren echten Daten',
        tags: ['Klickbare App', 'Echtdaten', 'KI-Agenten v1', 'Quellenbelege'],
        summary: 'Innerhalb von 10 Arbeitstagen testen Sie eine erste echte Anwendung auf Basis bewährter Bausteine (aus Akemis Ledger) mit Ihren realen Beispieldaten.',
        akemisDoes: 'Schneller UI-Aufbau, erste KI-Agenten und transparente Quellenverweise.',
        clientDoes: 'Praxistest anhand von 3 bis 5 echten Vorgängen.',
        deliverable: 'Online testbarer Prototyp ab Tag 10',
        guarantee: 'Sie bewerten das reale Ergebnis vor dem Rollout.',
      },
      {
        num: '04', short: 'Validierung', duration: 'Wochen 3–4',
        title: 'Praxistest, Qualität & KI-Governance',
        tags: ['Pilotbetrieb', 'Human-in-Loop', 'Audit-Trail', 'Sicherheit'],
        summary: 'Kurze Feedback-Schleifen mit Ihren Nutzern, Präzisionsprüfungen, verpflichtende Quellenangaben, Rollenrechte (RBAC) und Sicherheitstests.',
        akemisDoes: 'Feinschliff, Genauigkeitstests, Rechtekonzept und lückenlose Protokollierung.',
        clientDoes: 'Pilotdurchlauf an realen Fällen und fachliche Abnahme.',
        deliverable: 'Abgenommene Fach- und Sicherheitsprüfung',
        guarantee: 'Keine kritische Aktion ohne ausdrückliche menschliche Freigabe.',
      },
      {
        num: '05', short: 'Produktivstart', duration: 'Wochen 5–6',
        title: 'Go-Live & 100 % Code-Eigentum',
        tags: ['Ihre Cloud', '100 % Git-Code', '0 € / Nutzer', 'Training'],
        summary: 'Deployment in Ihrer Wunsch-Cloud-Region, produktive ERP-Anbindung, Team-Onboarding und vollständige Übergabe des Quellcodes.',
        akemisDoes: 'Sicheres Deployment, Git-Übergabe, Dokumentation und Startbegleitung.',
        clientDoes: 'Rollout im Team — die Anwendung wird Ihr nachhaltiges Eigentum.',
        deliverable: 'Produktiv-App + 100 % Quellcode-Übergabe',
        guarantee: '0 € pro zusätzlichem Nutzer, kein Vendor-Lock-in.',
      },
    ],
    roiKicker: 'Wirtschaftlichkeitsrechner · SaaS-Ablösung',
    roiH2: 'Berechnen Sie Ihr Einsparpotenzial über 36 Monate.',
    roiP: 'Passen Sie Teamgröße und monatliche SaaS-Lizenzkosten an, um sie mit einer eigenen Akemis-App zu vergleichen.',
    roiUsers: 'Anzahl der Nutzer',
    roiSeat: 'Gesamte SaaS-Kosten / Nutzer / Monat',
    roiHours: 'Gesparte manuelle Stunden / Woche (KI-Agenten)',
    roiBarSaas: 'Kumulierte SaaS-Kosten (36 Monate)',
    roiBarAk: 'Eigene Akemis-App (Aufbau + Cloud 36 Monate)',
    roiNetLabel: 'Geschätzte Netto-Ersparnis in 3 Jahren (nur Lizenzen)',
    roiPaybackLabel: 'Geschätzte Amortisation',
    roiNewHireLabel: 'Zusatzkosten pro neuem Mitarbeiter',
    roiNewHireVal: '0 € / Monat',
    roiCta: 'Individuelle ROI-Kalkulation anfragen →',
    roiUnits: { users: 'Nutzer', month: '/ Mon.', week: 'Std. / Wo.', months: 'Monate', timeRoi: 'ROI über Zeitgewinn', viaAi: 'Über KI-Effizienz' },
    roiNotePrefix: 'Zusätzlich werden ~',
    roiNoteSuffix: ' Std./Jahr durch integrierte KI-Agenten eingespart.',
    cmpKicker: 'Transparenter Vergleich',
    cmpH2: 'Akemis vs. Standard-SaaS vs. klassische IT-Agenturen.',
    cmpHeaders: ['Kriterium', 'Akemis (Maßgeschneidert & Agentisch)', 'Standard-SaaS', 'Klassische Agentur'],
    cmpRows: [
      ['Prototyp mit Echtdaten', '✓ 7 bis 10 Arbeitstage', 'Sofort, aber starr', '6 bis 12 Wochen'],
      ['Produktivstart', '✓ 3 bis 6 Wochen', 'Dauerhafte Excel-Workarounds', '4 bis 9 Monate'],
      ['KI-Agenten auf eigenen Daten', '✓ Nativ, belegt, freigegeben', 'Teure Standard-Add-ons', 'Hoher F&E-Aufschlag'],
      ['Kosten bei doppelter Teamgröße', '✓ Konstant (0 € / Platz)', 'Doppelte Rechnung dauerhaft', 'Hohe Wartungskosten'],
      ['Code- & Dateneigentum', '✓ 100 % Kunde · Cloud nach Wahl', '0 % (Vendor-Lock-in)', 'Vertragsabhängig'],
    ],
    ledgerKicker: 'Praxisbeweis · Akemis Ledger',
    ledgerH3: 'Wir nutzen unsere eigenen kritischen Systeme jeden Tag.',
    ledgerPBold: 'Akemis Ledger',
    ledgerPRest: ' steuert unsere eigene internationale Abrechnung und Operations. Diese Produktdisziplin prägt jedes Kundenprojekt: klar, schnell und vollständig unter Ihrer Kontrolle.',
    indepKicker: 'Eigener Bereich · Selbstständige',
    indepH3: 'Arbeiten Sie als unabhängiger Berater?',
    indepP: 'Um unser B2B-App-Studio klar fokussiert zu halten, verfügen die administrative Begleitung für Selbstständige und Akemis Ledger über einen eigenen Kontaktkanal.',
    indepCta: 'Team für Selbstständige kontaktieren →',
    faqKicker: 'Häufige Fragen',
    faqH2: 'Das Wichtigste vor dem Start.',
    faqP: 'Klare Antworten zu Zeitplan, Datenschutz, KI-Governance und Code-Eigentum.',
    faqs: [
      ['Wie hoch ist der Zeitaufwand für unser Team?', 'Sehr gering: ein 2-stündiger Workshop in Schritt 02 sowie zwei 45-Minuten-Termine für den Tag-10-Prototyp und die Abnahme.'],
      ['Werden unsere Daten zum Training öffentlicher KI-Modelle genutzt?', 'Niemals. Wir betreiben Ihre App in Ihrer gewählten Cloud-Region mit Zero-Retention-/Zero-Training-APIs.'],
      ['Wem gehört der Quellcode?', 'Ihnen gehören 100 % des Quellcodes, der Datenbankschemata und der Agenten-Workflows — ohne Nutzerlizenzen.'],
    ],
    contactKicker: 'Kontaktformular · Antwort innerhalb von 24 Werkstunden',
    contactH2: 'Sprechen wir über Ihre individuelle Anwendung.',
    contactP: 'Beschreiben Sie eine kritische Excel-Datei, einen langsamen Prozess oder ein teures SaaS-Abo. Ein Senior-Architekt erstellt eine konkrete Einschätzung für ein kostenloses 30-Minuten-Gespräch.',
    commits: [
      'Direkter Austausch mit einem Senior-Architekten (weltweite Zeitzonen)',
      'Klare Einschätzung zu Zeitplan und ROI bereits im ersten Gespräch',
      'Vertraulichkeitsvereinbarung (NDA) auf Wunsch vorab',
    ],
    directEmail: 'Direkte E-Mail:',
    formTopicLbl: 'Was ist Ihr wichtigstes Ziel?',
    formTopics: ['Agentische KI-Anwendung', 'SaaS-Ablösung', 'Angebote / Excel-Automatisierung', 'Selbstständige / Ledger'],
    formName: 'Vor- & Nachname *',
    formEmail: 'Geschäftliche E-Mail *',
    formCompany: 'Unternehmen',
    formHorizon: 'Gewünschter Zeitrahmen',
    formHorizons: ['Sofort (< 1 Monat)', 'Dieses Quartal (1–3 Monate)', 'Orientierung / ROI-Prüfung'],
    formMsg: 'Aktuelle Datenquellen oder zu vereinfachender Prozess *',
    formMsgPh: 'z. B. Unser Team prüft für jedes Angebot 5 Excel-Dateien und Lieferanten-PDFs...',
    formSubmit: 'Kostenlose Analyse anfordern →',
    formSending: 'Wird gesendet…',
    formSuccess: 'Vielen Dank! Ihre Anfrage wurde an das Akemis-Team übermittelt — Antwort innerhalb von 24 Werkstunden.',
    formFallbackMail: 'Oder direkt im E-Mail-Programm öffnen →',
    footerCopy: '© 2026 Akemis Limited · International · Maßgeschneiderte & Agentische Apps seit 2003',
    chatLauncher: 'Projekt eingrenzen (KI)',
    chatBadge: 'Akemis Scoping-Agent',
    chatTitle: 'Interaktiver Projekt-Check',
    chatNotice: 'Enterprise-Datenschutz ohne Speicherung oder KI-Training. Kontaktdaten werden nur bei aktiver Übermittlung an Akemis gesendet.',
    chatWelcome: 'Hallo! In 30 Sekunden schätze ich Zeitplan, Architektur und ROI Ihrer Anwendung ein und fülle das Kontaktformular vor. Was möchten Sie umsetzen?',
    chatQuick: [
      { id: 'devis', label: 'Angebote / Excel automatisieren' },
      { id: 'saas', label: 'Teures SaaS ablösen' },
      { id: 'finance', label: 'Finanz- / PDF-Workflows' },
      { id: 'custom', label: 'Individuelles Kundenportal' },
    ],
    chatAskSize: 'Verstanden. Wie viele Personen werden die Anwendung etwa nutzen?',
    chatSizes: ['5–15 Nutzer', '15–50 Nutzer', '50+ Nutzer'],
    chatPlaceholder: 'Oder beschreiben Sie Ihren Ablauf kurz selbst...',
    chatSend: 'Senden',
    chatPrefillBtn: 'Kontaktformular mit dieser Zusammenfassung vorfüllen ↓',
    chatReset: 'Neu starten',
    chatReplyTpl: {
      header: 'Empfohlener Akemis-Plan',
      line1: 'Tag 10: Klickbarer Prototyp mit Ihren echten Daten',
      line2: 'Wochen 3–6: Überwachte KI-Agenten + ERP/API-Anbindung + 100 % Code-Übergabe',
      line3: 'Lizenzen: 0 € / Nutzer / Monat in Ihrer eigenen Cloud',
      cta: 'Klicken Sie unten, um dieses Briefing direkt ins Kontaktformular zu übernehmen.',
    },
  },

  'zh-Hans': {
    metaTitle: 'Akemis — 快速定制企业应用与智能体（Agentic AI）· 面向全球',
    metaDesc:
      '始于2003年，Akemis 在 3 至 6 周内为全球企业设计与部署定制业务应用及可控 AI 智能体。10 天交付真实数据原型，100% 源代码归属，零按席位收费。',
    ogLocale: 'zh_CN',
    brandSub: '国际服务 · 始于 2003',
    navApps: '应用场景',
    navProcess: '五步实施法',
    navRoi: 'SaaS 成本测算',
    navCompare: '方案对比',
    navFaq: '常见问题',
    navCta: '预约免费诊断 →',
    eyebrow: '定制软件与智能体 AI 工作室 · 自 2003 年服务全球客户',
    heroH1Prefix: '数周内交付您的定制与',
    heroH1Em: '智能体',
    heroH1Suffix: '业务应用。',
    heroSub:
      '我们将您关键的 Excel 表格、业务文档与昂贵的 SaaS 订阅，转化为由可控 AI 智能体驱动的自有软件。无按人头月费，100% 源代码归您所有。',
    ctaPrimary: '10 天启动真实原型 →',
    ctaSecondary: '了解五步交付流程',
    coords: '始于 2003 · 香港枢纽 · 面向全球企业',
    hcTitle: '生产级应用示例',
    hcBadge: '人工审核可控',
    hcTabs: { devis: 'AI 报价', saas: '替代 SaaS', finance: '财务文档' },
    scenarios: {
      devis: [
        { t: '供应商 PDF 与询价单', s: '自动提取技术规格、交期与阶梯报价', b: '全自动' },
        { t: '成本与利润核算引擎', s: '实时比对多家供应商并标注原始出处', b: '98% 置信度' },
        { t: '一键人工审批', s: '确认后直接生成报价单并同步至 ERP', b: '提速 5 倍' },
      ],
      saas: [
        { t: '完全贴合您的业务规则', s: '告别为迁就通用 CRM 而维护的大量表格', b: '3–6 周交付' },
        { t: '零按席位收费', s: '团队从 10 人扩展至 200+ 人成本不变', b: '€0 / 席位' },
        { t: '100% 源代码所有权', s: '部署在您指定的任意全球云区域', b: '无供应商锁定' },
      ],
      finance: [
        { t: '发票与采购订单处理', s: '多币种自动识别与三单智能核对', b: '零重复录入' },
        { t: '异常自动预警', s: '即时标记重复账单、税率或单价差异', b: '全程可审计' },
        { t: '财务审批与账务导出', s: '每笔付款前保留人工最终确认', b: '结账提速 4 倍' },
      ],
    },
    metrics: [
      { v: '始于 2003', l: '23+ 年面向国际客户的工程交付经验' },
      { v: '7–10 天', l: '基于您真实业务数据的可交互原型' },
      { v: '3–6 周', l: '完整上线生产环境，安全且可审计' },
      { v: '100% 自有', l: '完整源代码归属，零按席位续费' },
    ],
    casesKicker: '核心解决方案',
    casesH2: '围绕您的业务量身打造，而非削足适履。',
    casesP: '不同于强加固定流程并按人数持续收费的通用 SaaS，每一款 Akemis 应用都深度契合您的数据、利润规则与团队习惯。',
    cases: [
      {
        bars: [
          ['供应商目录 · 140 页 PDF', '已索引', 'blue'],
          ['报价单 #418 · 42 条明细', '毛利已校验 ✓', 'mint'],
          ['逐行可溯源至原始条款', '一键核查', 'blue'],
        ],
        h: '工业与贸易 AI 智能报价',
        p: 'AI 智能体读取客户询价文件，自动比对供应商价格与交期，以 5 倍速度起草可溯源报价单，最终决定权始终归属团队。',
      },
      {
        bars: [
          ['节省 SaaS 席位费（35 人）', '€0 / 席位', 'mint'],
          ['专属 CRM 与运营系统', '100% 源码', 'blue'],
          ['自动跟进与摘要生成', '运行中', 'mint'],
        ],
        h: '替代高昂 SaaS 订阅',
        p: '用部署在自有云端的专属高速 Web 应用替代层叠的按人头 SaaS 费用，通常在 6 至 14 个月内收回全部投入。',
      },
      {
        bars: [
          ['收到 38 份供应商发票', '已提取', 'blue'],
          ['发现 1 项行级偏差', '待复核', 'amber'],
          ['导出至 ERP / Akemis Ledger', '就绪 ✓', 'mint'],
        ],
        h: '文档与财务智能工作流',
        p: '多格式票据提取、订单匹配及付款前异常拦截，具备完整审计追踪与财务主管一键审批。',
      },
    ],
    procKicker: '五步交付方法论',
    procH2: '从原始数据到上线投产，每一步清晰透明。',
    procP: '直接点击下方 3D 轨迹中的任意步骤，查看 Akemis 的交付内容、您团队所需的极少配合时间、阶段交付物与风险保障。',
    procHint: '点击 3D 轨迹中的步骤即可切换浏览',
    lblStep: '步骤',
    lblPrev: '← 上一步',
    lblNext: '下一步 →',
    lblAkemisDoes: 'Akemis 负责的工作',
    lblClientDoes: '贵方团队配合',
    lblDeliverable: '本阶段交付成果',
    lblGuarantee: 'Akemis 保障承诺',
    steps: [
      {
        num: '01', short: '数据源', duration: '第 1–2 天',
        title: '业务数据源盘点与安全接入',
        tags: ['Excel / CSV', 'PDF 目录', 'ERP / CRM', '邮件'],
        summary: '立足您的真实业务现状，梳理关键表格、PDF 目录、邮件与 ERP 历史记录，构建清晰可靠的 AI 数据底座。',
        akemisDoes: '梳理数据格式、规范数据结构并配置安全只读连接器。',
        clientDoes: '提供具代表性的样本文件（可按需先签署保密协议 NDA）。',
        deliverable: '数据流向图与确认的数据架构方案',
        guarantee: '设计阶段对您现有线上系统零干扰。',
      },
      {
        num: '02', short: '业务流程', duration: '第 3–4 天',
        title: '业务规则建模与智能体设计',
        tags: ['利润规则', '业务流程', 'RBAC 权限', 'AI 护栏'],
        summary: '明确计算公式、利润阈值、例外情况与角色权限，清晰界定 AI 自动准备与人工审批的边界。',
        akemisDoes: '设计工作流、智能体职责、确定性校验护栏及固定总价方案。',
        clientDoes: '与 1–2 位业务负责人进行 1 次约 2 小时的聚焦研讨。',
        deliverable: '应用与智能体架构蓝图 + 固定报价',
        guarantee: '启动开发前范围清晰、预算锁定。',
      },
      {
        num: '03', short: '原型验证', duration: '第 5–10 天',
        title: '基于真实数据的可交互原型',
        tags: ['可点击应用', '真实样本', '智能体 v1', '出处引用'],
        summary: '10 个工作日内，复用经 Akemis Ledger 验证的成熟模块，交付接入您真实样本数据与首批 AI 智能体的可交互原型。',
        akemisDoes: '快速搭建界面、运行首批智能体并呈现逐项原始出处。',
        clientDoes: '用 3 至 5 个真实业务案例直接试用体验。',
        deliverable: '第 10 天即可在线试用的可交互原型',
        guarantee: '先用真实数据验证实效，再推进全面投产。',
      },
      {
        num: '04', short: '测试验收', duration: '第 3–4 周',
        title: '一线验证、精准度与治理合规',
        tags: ['一线试点', '人工把关', '审计日志', '安全测试'],
        summary: '根据一线用户反馈快速迭代，强化 AI 准确性控制（强制来源引用、置信度阈值、一键人工确认）、角色权限及安全测试。',
        akemisDoes: '体验打磨、准确率评测、权限隔离（RBAC）与完整审计日志。',
        clientDoes: '真实业务试点运行并签署功能验收。',
        deliverable: '团队签署的业务与安全验收报告',
        guarantee: '未经人工明确批准，绝不执行关键业务动作。',
      },
      {
        num: '05', short: '正式投产', duration: '第 5–6 周',
        title: '正式上线与 100% 源码移交',
        tags: ['专属云部署', '100% Git 源码', '€0 / 席位', '团队培训'],
        summary: '部署至您指定的全球云区域，完成 ERP/财务正式对接、团队上手培训，并完整移交全部源代码。',
        akemisDoes: '安全部署上线、移交 Git 代码库、交付文档并提供启动支持。',
        clientDoes: '团队正式启用——软件成为企业长期自有资产。',
        deliverable: '生产环境应用 + 100% 源代码所有权',
        guarantee: '新增用户零授权费，零供应商锁定。',
      },
    ],
    roiKicker: '成本收益测算 · 替代 SaaS',
    roiH2: '测算 36 个月的财务回报。',
    roiP: '拖动团队人数与人均月度 SaaS 费用，立即对比自建 Akemis 专属应用的长期成本。',
    roiUsers: '团队使用人数',
    roiSeat: '人均月度 SaaS 总费用',
    roiHours: '每周节省人工工时（AI 智能体）',
    roiBarSaas: '36 个月 SaaS 累计订阅支出',
    roiBarAk: 'Akemis 专属应用（开发 + 36 个月云托管）',
    roiNetLabel: '预计 3 年净节省费用（仅软件许可）',
    roiPaybackLabel: '预计回本周期',
    roiNewHireLabel: '每新增一名员工费用',
    roiNewHireVal: '€0 / 月',
    roiCta: '获取专属 ROI 测算报告 →',
    roiUnits: { users: '人', month: '/ 月', week: '小时 / 周', months: '个月', timeRoi: '工时回报为主', viaAi: '由 AI 提效实现' },
    roiNotePrefix: '此外，集成的 AI 智能体每年还将释放约 ',
    roiNoteSuffix: ' 小时人工工时。',
    cmpKicker: '透明对比',
    cmpH2: 'Akemis vs. 通用 SaaS vs. 传统外包公司。',
    cmpHeaders: ['核心指标', 'Akemis（定制 + 智能体）', '通用 SaaS 软件', '传统软件外包'],
    cmpRows: [
      ['真实数据首版原型', '✓ 7 至 10 个工作日', '即开即用但僵化', '6 至 12 周'],
      ['正式上线生产', '✓ 3 至 6 周', '长期依赖 Excel 补丁', '4 至 9 个月'],
      ['私有数据 AI 智能体', '✓ 原生内置、可溯源、人工把关', '昂贵且通用化', '高额研发附加费'],
      ['团队规模翻倍时成本', '✓ 保持不变（€0 / 新增席位）', '月费永久翻倍', '高昂运维变更费'],
      ['代码与数据所有权', '✓ 100% 归属客户 · 自选云端', '0%（平台锁定）', '视合同而定'],
    ],
    ledgerKicker: '自用验证 · Akemis Ledger',
    ledgerH3: '我们每日都在使用自己打造的核心平台。',
    ledgerPBold: 'Akemis Ledger',
    ledgerPRest: ' 支撑着我们自身的国际账务与运营管理。坚持自研自用，确保我们交付给客户的每一款软件都简洁、稳健且完全可控。',
    indepKicker: '独立通道 · 独立顾问',
    indepH3: '您是独立顾问或自由职业者？',
    indepP: '为保持 B2B 企业应用工作室的清晰聚焦，我们的独立顾问行政支持与 Ledger 平台设有专属对接通道。',
    indepCta: '联系独立顾问支持团队 →',
    faqKicker: '常见问题',
    faqH2: '启动前的关键解答。',
    faqP: '关于交付周期、数据隐私、AI 治理与源码归属的直接说明。',
    faqs: [
      ['需要贵方团队投入多少时间？', '极少：在第 02 步进行 1 次约 2 小时的业务规则研讨，以及两次各 45 分钟的原型体验与上线验收。'],
      ['企业数据会被用于训练公开 AI 模型吗？', '绝不。应用部署在您指定的云区域，并采用企业级零留存、零训练的大模型接口。'],
      ['上线后源代码归谁所有？', '您拥有 100% 的源代码、数据结构和智能体工作流所有权，无任何按人头费用或厂商锁定。'],
    ],
    contactKicker: '联系表单 · 24 个工作小时内回复',
    contactH2: '聊聊您的定制应用构想。',
    contactP: '告诉我们您希望替换的复杂表格、低效流程或昂贵 SaaS。Akemis 资深架构师将为您准备针对性的架构与周期评估，并提供 30 分钟免费咨询。',
    commits: [
      '直接与资深架构师沟通（覆盖全球主要时区）',
      '首次通话即给出清晰的周期与 ROI 估算',
      '共享任何样本前均可签署双向保密协议（NDA）',
    ],
    directEmail: '直连邮箱：',
    formTopicLbl: '您的首要需求是什么？',
    formTopics: ['AI 智能体应用', '替代昂贵 SaaS', '报价 / Excel 自动化', '独立顾问 / Ledger'],
    formName: '姓名 *',
    formEmail: '工作邮箱 *',
    formCompany: '公司名称',
    formHorizon: '期望启动时间',
    formHorizons: ['立即启动（1 个月内）', '本季度（1–3 个月）', '前期评估 / ROI 研究'],
    formMsg: '请简述您当前的数据来源或希望简化的流程 *',
    formMsgPh: '例如：我们团队每次报价都要对照 5 份 Excel 与多份供应商 PDF...',
    formSubmit: '提交免费诊断需求 →',
    formSending: '提交中…',
    formSuccess: '感谢您！您的需求已发送至 Akemis 团队，我们将在 24 个工作小时内回复。',
    formFallbackMail: '或在邮件客户端中打开 →',
    footerCopy: '© 2026 Akemis Limited · 国际服务 · 自 2003 年专注定制与智能体应用',
    chatLauncher: 'AI 需求快速评估',
    chatBadge: 'Akemis 智能评估助手',
    chatTitle: '30 秒项目快速梳理',
    chatNotice: '企业级零留存、零训练隐私保护。仅在您主动提交表单时才会将联系方式发送给 Akemis。',
    chatWelcome: '您好！只需 30 秒，我可以帮您估算定制或智能体应用的交付周期与 ROI，并自动填好联系表单。您计划打造哪类应用？',
    chatQuick: [
      { id: 'devis', label: '报价 / Excel 自动化' },
      { id: 'saas', label: '替代高价 SaaS' },
      { id: 'finance', label: '财务 / PDF 文档处理' },
      { id: 'custom', label: '专属业务门户' },
    ],
    chatAskSize: '好的，请问预计有多少团队成员会使用该应用？',
    chatSizes: ['5–15 人', '15–50 人', '50 人以上'],
    chatPlaceholder: '或直接用您的话描述业务需求...',
    chatSend: '发送',
    chatPrefillBtn: '一键将评估摘要填入联系表单 ↓',
    chatReset: '重新开始',
    chatReplyTpl: {
      header: 'Akemis 推荐方案',
      line1: '第 10 天：基于真实样本数据的可交互原型',
      line2: '第 3–6 周：可控 AI 智能体 + ERP/API 集成 + 100% 源码移交',
      line3: '许可费用：€0 / 人 / 月，部署在您的专属云端',
      cta: '点击下方按钮即可将该结构化需求一键填入联系表单。',
    },
  },

  'zh-Hant': {
    metaTitle: 'Akemis — 快速客製化企業應用與智能體（Agentic AI）· 面向全球',
    metaDesc:
      '始於2003年，Akemis 在 3 至 6 週內為全球企業設計並部署客製化業務應用及可控 AI 智能體。10 天交付真實資料原型，100% 原始碼歸屬，零按席位收費。',
    ogLocale: 'zh_HK',
    brandSub: '國際服務 · 始於 2003',
    navApps: '應用場景',
    navProcess: '五步實施法',
    navRoi: 'SaaS 成本試算',
    navCompare: '方案比較',
    navFaq: '常見問題',
    navCta: '預約免費診斷 →',
    eyebrow: '客製軟體與智能體 AI 工作室 · 自 2003 年服務全球客戶',
    heroH1Prefix: '數週內交付您的客製與',
    heroH1Em: '智能體',
    heroH1Suffix: '業務應用。',
    heroSub:
      '我們將您關鍵的 Excel 試算表、業務文件與昂貴的 SaaS 訂閱，轉化為由可控 AI 智能體驅動的自有軟體。無按人頭月費，100% 原始碼歸您所有。',
    ctaPrimary: '10 天啟動真實原型 →',
    ctaSecondary: '了解五步交付流程',
    coords: '始於 2003 · 香港樞紐 · 面向全球企業',
    hcTitle: '正式上線應用範例',
    hcBadge: '人工審核可控',
    hcTabs: { devis: 'AI 報價', saas: '替代 SaaS', finance: '財務文件' },
    scenarios: {
      devis: [
        { t: '供應商 PDF 與詢價單', s: '自動擷取技術規格、交期與階梯報價', b: '全自動' },
        { t: '成本與利潤核算引擎', s: '即時比對多家供應商並標註原始出處', b: '98% 信心度' },
        { t: '一鍵人工核准', s: '確認後直接產出報價單並同步至 ERP', b: '提速 5 倍' },
      ],
      saas: [
        { t: '完全貼合您的業務規則', s: '告別為遷就通用 CRM 而維護的大量試算表', b: '3–6 週交付' },
        { t: '零按席位收費', s: '團隊從 10 人擴展至 200+ 人成本不變', b: '€0 / 席位' },
        { t: '100% 原始碼所有權', s: '部署在您指定的任意全球雲端區域', b: '無廠商鎖定' },
      ],
      finance: [
        { t: '發票與採購訂單處理', s: '多幣別自動辨識與三單智慧核對', b: '零重複輸入' },
        { t: '異常自動預警', s: '即時標記重複帳單、稅率或單價差異', b: '全程可稽核' },
        { t: '財務核准與帳務匯出', s: '每筆付款前保留人工最終確認', b: '結帳提速 4 倍' },
      ],
    },
    metrics: [
      { v: '始於 2003', l: '23+ 年面向國際客戶的工程交付經驗' },
      { v: '7–10 天', l: '基於您真實業務資料的可互動原型' },
      { v: '3–6 週', l: '完整上線正式環境，安全且可稽核' },
      { v: '100% 自有', l: '完整原始碼歸屬，零按席位續費' },
    ],
    casesKicker: '核心解決方案',
    casesH2: '圍繞您的業務量身打造，而非削足適履。',
    casesP: '不同於強加固定流程並按人數持續收費的通用 SaaS，每一款 Akemis 應用都深度契合您的資料、利潤規則與團隊習慣。',
    cases: [
      {
        bars: [
          ['供應商型錄 · 140 頁 PDF', '已索引', 'blue'],
          ['報價單 #418 · 42 項明細', '毛利已校驗 ✓', 'mint'],
          ['逐行可溯源至原始條款', '一鍵核查', 'blue'],
        ],
        h: '工業與貿易 AI 智慧報價',
        p: 'AI 智能體讀取客戶詢價文件，自動比對供應商價格與交期，以 5 倍速度起草可溯源報價單，最終決定權始終歸屬團隊。',
      },
      {
        bars: [
          ['節省 SaaS 席位費（35 人）', '€0 / 席位', 'mint'],
          ['專屬 CRM 與營運系統', '100% 源碼', 'blue'],
          ['自動跟進與摘要生成', '運行中', 'mint'],
        ],
        h: '替代高昂 SaaS 訂閱',
        p: '以部署在自有雲端的專屬高速 Web 應用替代層疊的按人頭 SaaS 費用，通常在 6 至 14 個月內回收全部投入。',
      },
      {
        bars: [
          ['收到 38 份供應商發票', '已擷取', 'blue'],
          ['發現 1 項行級偏差', '待複核', 'amber'],
          ['匯出至 ERP / Akemis Ledger', '就緒 ✓', 'mint'],
        ],
        h: '文件與財務智慧工作流',
        p: '多格式單據擷取、訂單比對及付款前異常攔截，具備完整稽核軌跡與財務主管一鍵核准。',
      },
    ],
    procKicker: '五步交付方法論',
    procH2: '從原始資料到上線投產，每一步清晰透明。',
    procP: '直接點擊下方 3D 軌跡中的任意步驟，檢視 Akemis 的交付內容、貴團隊所需的極少配合時間、階段交付物與風險保障。',
    procHint: '點擊 3D 軌跡中的步驟即可切換瀏覽',
    lblStep: '步驟',
    lblPrev: '← 上一步',
    lblNext: '下一步 →',
    lblAkemisDoes: 'Akemis 負責的工作',
    lblClientDoes: '貴方團隊配合',
    lblDeliverable: '本階段交付成果',
    lblGuarantee: 'Akemis 保障承諾',
    steps: [
      {
        num: '01', short: '資料來源', duration: '第 1–2 天',
        title: '業務資料來源盤點與安全串接',
        tags: ['Excel / CSV', 'PDF 型錄', 'ERP / CRM', '電子郵件'],
        summary: '立足您的真實業務現況，梳理關鍵試算表、PDF 型錄、郵件與 ERP 歷史紀錄，建構清晰可靠的 AI 資料底座。',
        akemisDoes: '梳理資料格式、規範資料結構並配置安全唯讀連接器。',
        clientDoes: '提供具代表性的樣本檔案（可按需先簽署保密協議 NDA）。',
        deliverable: '資料流向圖與確認的資料架構方案',
        guarantee: '設計階段對您現有線上系統零干擾。',
      },
      {
        num: '02', short: '業務流程', duration: '第 3–4 天',
        title: '業務規則建模與智能體設計',
        tags: ['利潤規則', '業務流程', 'RBAC 權限', 'AI 護欄'],
        summary: '明確計算公式、利潤門檻、例外情況與角色權限，清晰界定 AI 自動準備與人工審核的邊界。',
        akemisDoes: '設計工作流、智能體職責、確定性檢核護欄及固定總價方案。',
        clientDoes: '與 1–2 位業務負責人進行 1 次約 2 小時的聚焦研討。',
        deliverable: '應用與智能體架構藍圖 + 固定報價',
        guarantee: '啟動開發前範圍清晰、預算鎖定。',
      },
      {
        num: '03', short: '原型驗證', duration: '第 5–10 天',
        title: '基於真實資料的可互動原型',
        tags: ['可點擊應用', '真實樣本', '智能體 v1', '出處引用'],
        summary: '10 個工作日內，複用經 Akemis Ledger 驗證的成熟模組，交付串接您真實樣本資料與首批 AI 智能體的可互動原型。',
        akemisDoes: '快速搭建介面、運行首批智能體並呈現逐項原始出處。',
        clientDoes: '用 3 至 5 個真實業務案例直接試用體驗。',
        deliverable: '第 10 天即可線上試用的可互動原型',
        guarantee: '先用真實資料驗證實效，再推進全面投產。',
      },
      {
        num: '04', short: '測試驗收', duration: '第 3–4 週',
        title: '一線驗證、精準度與治理合規',
        tags: ['一線試點', '人工把關', '稽核日誌', '資安測試'],
        summary: '依一線使用者回饋快速迭代，強化 AI 準確性控制（強制來源引用、信心度門檻、一鍵人工確認）、角色權限及資安測試。',
        akemisDoes: '體驗打磨、準確率評測、權限隔離（RBAC）與完整稽核日誌。',
        clientDoes: '真實業務試點運行並簽署功能驗收。',
        deliverable: '團隊簽署的業務與資安驗收報告',
        guarantee: '未經人工明確核准，絕不執行關鍵業務動作。',
      },
      {
        num: '05', short: '正式上線', duration: '第 5–6 週',
        title: '正式上線與 100% 原始碼移交',
        tags: ['專屬雲端', '100% Git 源碼', '€0 / 席位', '團隊培訓'],
        summary: '部署至您指定的全球雲端區域，完成 ERP/財務正式串接、團隊上手培訓，並完整移交全部原始碼。',
        akemisDoes: '安全部署上線、移交 Git 程式碼庫、交付文件並提供啟動支援。',
        clientDoes: '團隊正式啟用——軟體成為企業長期自有資產。',
        deliverable: '正式環境應用 + 100% 原始碼所有權',
        guarantee: '新增使用者零授權費，零廠商鎖定。',
      },
    ],
    roiKicker: '成本效益試算 · 替代 SaaS',
    roiH2: '試算 36 個月的財務回報。',
    roiP: '調整團隊人數與人均月度 SaaS 費用，立即對比自建 Akemis 專屬應用的長期成本。',
    roiUsers: '團隊使用人數',
    roiSeat: '人均月度 SaaS 總費用',
    roiHours: '每週節省人工工時（AI 智能體）',
    roiBarSaas: '36 個月 SaaS 累計訂閱支出',
    roiBarAk: 'Akemis 專屬應用（開發 + 36 個月雲端託管）',
    roiNetLabel: '預計 3 年淨節省費用（僅軟體授權）',
    roiPaybackLabel: '預計回收週期',
    roiNewHireLabel: '每新增一名員工費用',
    roiNewHireVal: '€0 / 月',
    roiCta: '取得專屬 ROI 試算報告 →',
    roiUnits: { users: '人', month: '/ 月', week: '小時 / 週', months: '個月', timeRoi: '工時回報為主', viaAi: '由 AI 提效實現' },
    roiNotePrefix: '此外，整合的 AI 智能體每年還將釋放約 ',
    roiNoteSuffix: ' 小時人工工時。',
    cmpKicker: '透明比較',
    cmpH2: 'Akemis vs. 通用 SaaS vs. 傳統外包公司。',
    cmpHeaders: ['核心指標', 'Akemis（客製 + 智能體）', '通用 SaaS 軟體', '傳統軟體外包'],
    cmpRows: [
      ['真實資料首版原型', '✓ 7 至 10 個工作日', '即開即用但僵化', '6 至 12 週'],
      ['正式上線投產', '✓ 3 至 6 週', '長期依賴 Excel 補丁', '4 至 9 個月'],
      ['私有資料 AI 智能體', '✓ 原生內建、可溯源、人工把關', '昂貴且通用化', '高額研發附加費'],
      ['團隊規模翻倍時成本', '✓ 保持不變（€0 / 新增席位）', '月費永久翻倍', '高昂維運變更費'],
      ['程式碼與資料所有權', '✓ 100% 歸屬客戶 · 自選雲端', '0%（平台鎖定）', '視合約而定'],
    ],
    ledgerKicker: '自用驗證 · Akemis Ledger',
    ledgerH3: '我們每日都在使用自己打造的核心平台。',
    ledgerPBold: 'Akemis Ledger',
    ledgerPRest: ' 支撐著我們自身的國際帳務與營運管理。堅持自研自用，確保我們交付給客戶的每一款軟體都簡潔、穩健且完全可控。',
    indepKicker: '獨立通道 · 獨立顧問',
    indepH3: '您是獨立顧問或自由工作者？',
    indepP: '為保持 B2B 企業應用工作室的清晰聚焦，我們的獨立顧問行政支援與 Ledger 平台設有專屬對接通道。',
    indepCta: '聯繫獨立顧問支援團隊 →',
    faqKicker: '常見問題',
    faqH2: '啟動前的關鍵解答。',
    faqP: '關於交付週期、資料隱私、AI 治理與原始碼歸屬的直接說明。',
    faqs: [
      ['需要貴方團隊投入多少時間？', '極少：在第 02 步進行 1 次約 2 小時的業務規則研討，以及兩次各 45 分鐘的原型體驗與上線驗收。'],
      ['企業資料會被用於訓練公開 AI 模型嗎？', '絕不。應用部署在您指定的雲端區域，並採用企業級零留存、零訓練的大型語言模型介面。'],
      ['上線後原始碼歸誰所有？', '您擁有 100% 的原始碼、資料結構和智能體工作流所有權，無任何按人頭費用或廠商鎖定。'],
    ],
    contactKicker: '聯絡表單 · 24 個工作小時內回覆',
    contactH2: '聊聊您的客製應用構想。',
    contactP: '告訴我們您希望替換的複雜試算表、低效流程或昂貴 SaaS。Akemis 資深架構師將為您準備針對性的架構與週期評估，並提供 30 分鐘免費諮詢。',
    commits: [
      '直接與資深架構師溝通（涵蓋全球主要時區）',
      '首次通話即提供清晰的週期與 ROI 估算',
      '分享任何樣本前均可簽署雙向保密協議（NDA）',
    ],
    directEmail: '直連信箱：',
    formTopicLbl: '您的首要需求是什麼？',
    formTopics: ['AI 智能體應用', '替代昂貴 SaaS', '報價 / Excel 自動化', '獨立顧問 / Ledger'],
    formName: '姓名 *',
    formEmail: '工作信箱 *',
    formCompany: '公司名稱',
    formHorizon: '期望啟動時間',
    formHorizons: ['立即啟動（1 個月內）', '本季度（1–3 個月）', '前期評估 / ROI 研究'],
    formMsg: '請簡述您目前的資料來源或希望簡化的流程 *',
    formMsgPh: '例如：我們團隊每次報價都要對照 5 份 Excel 與多份供應商 PDF...',
    formSubmit: '提交免費診斷需求 →',
    formSending: '傳送中…',
    formSuccess: '感謝您！您的需求已傳送至 Akemis 團隊，我們將在 24 個工作小時內回覆。',
    formFallbackMail: '或在郵件客戶端中開啟 →',
    footerCopy: '© 2026 Akemis Limited · 國際服務 · 自 2003 年專注客製與智能體應用',
    chatLauncher: 'AI 需求快速評估',
    chatBadge: 'Akemis 智慧評估助手',
    chatTitle: '30 秒專案快速梳理',
    chatNotice: '企業級零留存、零訓練隱私保護。僅在您主動提交表單時才會將聯絡方式傳送給 Akemis。',
    chatWelcome: '您好！只需 30 秒，我可以幫您估算客製或智能體應用的交付週期與 ROI，並自動填好聯絡表單。您計畫打造哪類應用？',
    chatQuick: [
      { id: 'devis', label: '報價 / Excel 自動化' },
      { id: 'saas', label: '替代高價 SaaS' },
      { id: 'finance', label: '財務 / PDF 文件處理' },
      { id: 'custom', label: '專屬業務入口' },
    ],
    chatAskSize: '好的，請問預計有多少團隊成員會使用該應用？',
    chatSizes: ['5–15 人', '15–50 人', '50 人以上'],
    chatPlaceholder: '或直接用您的話描述業務需求...',
    chatSend: '傳送',
    chatPrefillBtn: '一鍵將評估摘要填入聯絡表單 ↓',
    chatReset: '重新開始',
    chatReplyTpl: {
      header: 'Akemis 推薦方案',
      line1: '第 10 天：基於真實樣本資料的可互動原型',
      line2: '第 3–6 週：可控 AI 智能體 + ERP/API 串接 + 100% 原始碼移交',
      line3: '授權費用：€0 / 人 / 月，部署在您的專屬雲端',
      cta: '點擊下方按鈕即可將該結構化需求一鍵填入聯絡表單。',
    },
  },
}

export interface RoiMagnetCopy {
  toggleBtn: string
  hint: string
  emailPh: string
  companyPh: string
  submitBtn: string
  doneMsg: string
  printBtn: string
  bookingBtn: string
  bookingShort: string
  bookingDirectTitle: string
  bookingDirectSub: string
  docTitle: string
}

export const ROI_MAGNET_COPY: Record<V4Locale, RoiMagnetCopy> = {
  en: {
    toggleBtn: 'Download / email my 1-page ROI Business Case (PDF) →',
    hint: 'Enter your work email to open a print-ready 1-page CFO summary and receive our tailored review.',
    emailPh: 'Work email *',
    companyPh: 'Company (optional)',
    submitBtn: 'Generate my 1-page Business Case',
    doneMsg: 'Ready! Your ROI Business Case has been generated and shared with our architects.',
    printBtn: 'Open / Print 1-page PDF ↗',
    bookingBtn: 'Book an Architecture Call now →',
    bookingShort: 'Book a call ↗',
    bookingDirectTitle: 'Prefer to talk directly?',
    bookingDirectSub: 'Pick a live slot on our calendar — instant confirmation and video link.',
    docTitle: 'Akemis — 36-Month SaaS Replacement Business Case',
  },
  fr: {
    toggleBtn: 'Télécharger / recevoir mon Business Case ROI 1 page (PDF) →',
    hint: 'Indiquez votre email pro pour ouvrir votre synthèse DAF prête à imprimer et recevoir notre retour.',
    emailPh: 'Email professionnel *',
    companyPh: 'Entreprise (optionnel)',
    submitBtn: 'Générer mon Business Case 1 page',
    doneMsg: 'Prêt ! Votre Business Case ROI a été généré et transmis à nos architectes.',
    printBtn: 'Ouvrir / Imprimer le PDF 1 page ↗',
    bookingBtn: 'Réserver mon appel Architecture →',
    bookingShort: 'Prendre RDV ↗',
    bookingDirectTitle: 'Préférez-vous échanger directement ?',
    bookingDirectSub: 'Choisissez un créneau en direct sur notre agenda — confirmation et lien visio immédiats.',
    docTitle: 'Akemis — Business Case Remplacement SaaS (36 mois)',
  },
  es: {
    toggleBtn: 'Descargar / recibir mi Business Case ROI de 1 página (PDF) →',
    hint: 'Indique su email profesional para abrir el resumen ejecutivo listo para imprimir.',
    emailPh: 'Email profesional *',
    companyPh: 'Empresa (opcional)',
    submitBtn: 'Generar mi Business Case de 1 página',
    doneMsg: '¡Listo! Su Business Case ROI se ha generado y enviado a nuestros arquitectos.',
    printBtn: 'Abrir / Imprimir PDF de 1 página ↗',
    bookingBtn: 'Reservar llamada de arquitectura →',
    bookingShort: 'Reservar cita ↗',
    bookingDirectTitle: '¿Prefiere hablar directamente?',
    bookingDirectSub: 'Elija un horario en nuestro calendario — confirmación y enlace de videollamada al instante.',
    docTitle: 'Akemis — Business Case Sustitución SaaS (36 meses)',
  },
  de: {
    toggleBtn: '1-Seiten ROI Business Case herunterladen / anfordern (PDF) →',
    hint: 'Geben Sie Ihre geschäftliche E-Mail ein, um die druckfertige CFO-Übersicht zu öffnen.',
    emailPh: 'Geschäftliche E-Mail *',
    companyPh: 'Unternehmen (optional)',
    submitBtn: '1-Seiten Business Case erstellen',
    doneMsg: 'Bereit! Ihr ROI Business Case wurde erstellt und an unser Architektenteam übermittelt.',
    printBtn: '1-Seiten PDF öffnen / drucken ↗',
    bookingBtn: 'Architektur-Gespräch direkt buchen →',
    bookingShort: 'Termin buchen ↗',
    bookingDirectTitle: 'Lieber direkt sprechen?',
    bookingDirectSub: 'Wählen Sie direkt einen freien Termin im Kalender — sofortige Bestätigung & Video-Link.',
    docTitle: 'Akemis — 36-Monats SaaS-Ablösung Business Case',
  },
  'zh-Hans': {
    toggleBtn: '获取 1 页 ROI 商业测算报告（PDF）→',
    hint: '输入工作邮箱，即可生成适合管理层审阅的 1 页可打印 ROI 报告并同步至架构师团队。',
    emailPh: '工作邮箱 *',
    companyPh: '公司名称（选填）',
    submitBtn: '生成 1 页商业测算报告',
    doneMsg: '已生成！您的 ROI 商业测算报告已准备就绪并同步给 Akemis 架构师团队。',
    printBtn: '打开 / 打印 1 页 PDF ↗',
    bookingBtn: '立即预约架构师评估通话 →',
    bookingShort: '预约通话 ↗',
    bookingDirectTitle: '更倾向直接沟通？',
    bookingDirectSub: '在我们的日历中直接选择时段 — 即时确认并自动生成视频会议链接。',
    docTitle: 'Akemis — 36 个月 SaaS 替代 ROI 商业测算',
  },
  'zh-Hant': {
    toggleBtn: '取得 1 頁 ROI 商業試算報告（PDF）→',
    hint: '輸入工作信箱，即可生成適合管理層審閱的 1 頁可列印 ROI 報告並同步給架構師團隊。',
    emailPh: '工作信箱 *',
    companyPh: '公司名稱（選填）',
    submitBtn: '生成 1 頁商業試算報告',
    doneMsg: '已生成！您的 ROI 商業試算報告已準備就緒並同步給 Akemis 架構師團隊。',
    printBtn: '開啟 / 列印 1 頁 PDF ↗',
    bookingBtn: '立即預約架構師評估通話 →',
    bookingShort: '預約通話 ↗',
    bookingDirectTitle: '更傾向直接溝通？',
    bookingDirectSub: '在我們的行事曆中直接選擇時段 — 即時確認並自動產生視訊會議連結。',
    docTitle: 'Akemis — 36 個月 SaaS 替代 ROI 商業試算',
  },
}
