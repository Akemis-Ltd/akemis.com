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
    metaTitle: 'Akemis — Custom Business Software Built in Weeks · Worldwide',
    metaDesc:
      'Since 2003, Akemis builds simple, tailor-made software for growing businesses in 3 to 6 weeks. Replace messy spreadsheets and costly monthly per-employee subscriptions. Working preview on your own files in 10 days.',
    ogLocale: 'en_US',
    brandSub: 'Global · Since 2003',
    navApps: 'What We Solve',
    navProcess: 'How It Works',
    navRoi: 'Savings Calculator',
    navCompare: 'Compare',
    navFaq: 'FAQ',
    navCta: 'Book a free call →',
    eyebrow: 'Custom Business Software · Helping Teams Worldwide Since 2003',
    heroH1Prefix: 'Software built for how your business ',
    heroH1Em: 'actually works',
    heroH1Suffix: ', ready in weeks.',
    heroSub:
      'Stop running your company on fragile Excel sheets or paying every month for clunky software that doesn’t fit. We build simple, tailor-made business tools you own outright—with smart automation that handles repetitive work while your team stays in control.',
    ctaPrimary: 'See a preview on your files in 10 days →',
    ctaSecondary: 'How it works (5 simple steps)',
    coords: 'Founded in 2003 · Hong Kong Hub · Serving Businesses Worldwide',
    hcTitle: 'Example workflows',
    hcBadge: 'Your team always approves',
    hcTabs: { devis: 'Faster Quotes', saas: 'Lower Software Bills', finance: 'Invoices & Admin' },
    scenarios: {
      devis: [
        { t: 'Your supplier PDFs & emails', s: 'Instead of 3 hours digging through catalogs and price sheets', b: 'Read in seconds' },
        { t: 'Automatic pricing & margins', s: 'Applies your exact rules and shows every source price', b: 'Zero formula errors' },
        { t: 'Your team reviews & sends', s: 'Client-ready quote—nothing goes out without 1-click approval', b: 'Every price sourced' },
      ],
      saas: [
        { t: 'Matches your exact workflow', s: 'No more exporting to Excel every Friday to fix rigid software', b: '3–6 weeks' },
        { t: 'No monthly fee per employee', s: 'Grow from 10 to 200+ team members without your bill doubling', b: '€0 / extra user' },
        { t: 'You own the software outright', s: 'Hosted in your chosen region—never trapped by a vendor', b: '100% yours' },
      ],
      finance: [
        { t: 'Invoices read automatically', s: 'No manual re-typing of supplier bills, currencies, or totals', b: 'Zero re-entry' },
        { t: 'Mistakes caught before payment', s: 'Duplicate bills, VAT errors & price mismatches flagged early', b: 'Protected' },
        { t: 'Manager approves in 1 click', s: 'Clean export to your accounting software—you stay in charge', b: 'Ready for accounting' },
      ],
    },
    metrics: [
      { v: 'Since 2003', l: '23+ years building reliable software for businesses worldwide' },
      { v: '7–10 days', l: 'First working preview tested on your own real files' },
      { v: '3–6 weeks', l: 'Ready for your whole team to use daily, tested and secure' },
      { v: '€0 / user', l: 'You own the software—no recurring monthly fee per employee' },
    ],
    casesKicker: 'Sound familiar?',
    casesH2: 'Software shaped around your team—never the other way around.',
    casesP:
      'Instead of forcing your staff to bend around generic software or copy-paste between spreadsheets, we build simple tools tailored to the exact work that slows you down.',
    cases: [
      {
        bars: [
          ['Supplier price list · 140 pages', 'Read in seconds', 'blue'],
          ['Client Quote #418 · 42 lines', 'Margins checked ✓', 'mint'],
          ['Source prices linked line by line', '1-click verify', 'blue'],
        ],
        h: 'Draft Client Quotes with Every Price Sourced',
        p: 'Today: spending hours cross-checking supplier PDFs and Excel price lists. With Akemis: drop in a client request and get a ready-to-check quote with verified margins in minutes—your team always approves before sending.',
      },
      {
        bars: [
          ['Monthly per-user bills cut (35 staff)', '€0 / extra user', 'mint'],
          ['One tool built around your process', '100% owned', 'blue'],
          ['Automatic reminders & summaries', 'Built in', 'mint'],
        ],
        h: 'Stop Overpaying for Monthly Subscriptions',
        p: 'Today: paying every month for 3 or 4 separate tools that everyone still exports to Excel. With Akemis: one clean, fast web tool built for your company. Try the savings calculator below with your own numbers.',
      },
      {
        bars: [
          ['38 supplier invoices received', 'Read automatically', 'blue'],
          ['1 price mismatch caught early', 'Flagged for review', 'amber'],
          ['Ready for accounting export', '1-click approve ✓', 'mint'],
        ],
        h: 'End Manual Invoice & Admin Re-Typing',
        p: 'Today: re-typing supplier bills, chasing approvals by email, and spotting billing errors too late. With Akemis: bills are read automatically, matched against orders, and queued for 1-click manager approval.',
      },
    ],
    procKicker: 'How it works · 5 simple steps',
    procH2: 'From your current spreadsheets to a finished tool—with zero guesswork.',
    procP:
      'Click any step below to see what we handle, how little time your team needs to spend, and what you receive at every stage.',
    procHint: 'Click any step to explore how we work together',
    lblStep: 'Step',
    lblPrev: '← Previous',
    lblNext: 'Next step →',
    lblAkemisDoes: 'What Akemis handles',
    lblClientDoes: 'Your team’s time',
    lblDeliverable: 'What you receive',
    lblGuarantee: 'Our promise',
    steps: [
      {
        num: '01', short: 'Your Files', duration: 'Days 1–2',
        title: 'Look at your current files & daily tools',
        tags: ['Excel files', 'Supplier PDFs', 'Emails', 'Current tools'],
        summary: 'We start from what your team actually uses today—your key spreadsheets, supplier price lists, emails, and existing software—so we understand your real workflow.',
        akemisDoes: 'Review your files, map out how information flows today, and plan the cleanest way to simplify it.',
        clientDoes: 'Share a few sample files or screenshots (with a confidentiality agreement signed first if you wish).',
        deliverable: 'Clear visual map of your workflow & simplification plan',
        guarantee: 'Zero disruption to your daily operations while we plan.',
      },
      {
        num: '02', short: 'Your Rules', duration: 'Days 3–4',
        title: 'Confirm your rules in one 2-hour meeting',
        tags: ['Pricing rules', 'Approvals', 'Staff access', 'Fixed quote'],
        summary: 'In plain language, we confirm your pricing formulas, exception rules, who is allowed to see what, and exactly where your team wants to click “Approve”.',
        akemisDoes: 'Design the screens, document every business rule, and give you a fixed, guaranteed price.',
        clientDoes: 'One focused 2-hour meeting with 1 or 2 people who know the job best.',
        deliverable: 'Simple screen plan + guaranteed fixed price & timeline',
        guarantee: 'No surprises: clear scope and fixed price before we build.',
      },
      {
        num: '03', short: 'Preview', duration: 'Days 5–10',
        title: 'Test a real working preview on your own files',
        tags: ['Clickable tool', 'Your real files', 'Clear sources', 'Day 10'],
        summary: 'Within 10 working days, you open a real clickable preview online loaded with your own sample files—so you can try it yourself instead of reading slides.',
        akemisDoes: 'Assemble the working screens and connect the smart automation to your sample files.',
        clientDoes: 'Try 3 to 5 real cases for 45 minutes and tell us what to tweak.',
        deliverable: 'Live clickable preview online by Day 10',
        guarantee: 'Judge the actual tool on your real work before going further.',
      },
      {
        num: '04', short: 'Team Test', duration: 'Weeks 3–4',
        title: 'Fine-tune with your team & lock down safety',
        tags: ['Real-world pilot', '1-click approval', 'Activity history', 'Security'],
        summary: 'We polish the tool based on real team feedback, double-check accuracy, set up role permissions so everyone sees only their area, and log every action.',
        akemisDoes: 'Adjust screens for ease of use, verify calculations, set user permissions, and run security checks.',
        clientDoes: 'Run a short pilot with your key staff and sign off when everything feels effortless.',
        deliverable: 'Fully tested tool approved by your team',
        guarantee: 'Nothing important is ever sent, changed, or paid without human approval.',
      },
      {
        num: '05', short: 'Launch', duration: 'Weeks 5–6',
        title: 'Go live—you own the software outright',
        tags: ['Your hosting', 'Full ownership', '€0 / extra user', 'Team training'],
        summary: 'We launch your tool in your chosen region, connect it to your accounting or existing software if needed, train your team, and hand over full ownership.',
        akemisDoes: 'Smooth launch, team onboarding session, plain-English user guide, and full ownership handover.',
        clientDoes: 'Your team starts using it daily—the software is now a permanent asset you own.',
        deliverable: 'Live daily tool + 100% ownership (zero per-employee fees)',
        guarantee: 'No recurring per-seat license bills, and you are never locked into us.',
      },
    ],
    roiKicker: 'Software savings calculator',
    roiH2: 'See what you could save over 3 years.',
    roiP: 'Adjust your team size and what you currently pay per person each month for software subscriptions to compare against owning your own Akemis tool.',
    roiUsers: 'People on your team',
    roiSeat: 'Current monthly software spend / person',
    roiHours: 'Hours of repetitive work saved / week',
    roiBarSaas: 'Current monthly subscriptions (3 years)',
    roiBarAk: 'Your owned Akemis software (build + hosting over 3 years)',
    roiNetLabel: 'Estimated 3-year savings (subscriptions alone)',
    roiPaybackLabel: 'Estimated payback',
    roiNewHireLabel: 'Cost per new hire',
    roiNewHireVal: '€0 / month',
    roiCta: 'Get my free savings & timeline estimate →',
    roiUnits: { users: 'people', month: '/ mo', week: 'h / wk', months: 'months', timeRoi: 'Time saved', viaAi: 'In reclaimed hours' },
    roiNotePrefix: 'Plus ~',
    roiNoteSuffix: ' hours/year given back to your team from eliminating repetitive manual work.',
    cmpKicker: 'Simple comparison',
    cmpH2: 'Akemis vs. Monthly Subscriptions vs. Traditional IT Agencies.',
    cmpHeaders: ['What matters to you', 'Akemis (Custom & Owned)', 'Off-the-Shelf Subscriptions', 'Traditional IT Agency'],
    cmpRows: [
      ['See a working version on your real files', '✓ 7 to 10 working days', 'Instant, but rigid', '6 to 12 weeks'],
      ['Ready for your team to use daily', '✓ 3 to 6 weeks', 'Endless Excel workarounds', '4 to 9 months'],
      ['Built-in automation on your documents', '✓ Tailored, transparent, human-approved', 'Expensive generic add-ons', 'Slow & costly custom R&D'],
      ['What happens when your team doubles', '✓ Same flat cost (€0 / extra person)', 'Monthly bill doubles forever', 'Heavy support retainers'],
      ['Who owns the software & data', '✓ 100% yours · Hosted where you choose', '0% (rented forever)', 'Often locked by contract'],
    ],
    ledgerKicker: 'We use what we build · Akemis Ledger',
    ledgerH3: 'We run our own international company on our own software.',
    ledgerPBold: 'Akemis Ledger',
    ledgerPRest: ' handles our own multi-currency invoicing, bank matching, and contractor payments every day. Relying on our own tools keeps us obsessive about what matters: simplicity, accuracy, and total peace of mind.',
    indepKicker: 'Dedicated desk · Independent consultants',
    indepH3: 'Working as an independent consultant?',
    indepP: 'Administrative support for independent consultants and Akemis Ledger access have their own dedicated contact path.',
    indepCta: 'Contact the Independents desk →',
    faqKicker: 'Frequently asked questions',
    faqH2: 'Plain answers before getting started.',
    faqP: 'Everything you need to know—no technical background required.',
    faqs: [
      ['Do we need to understand AI or have an IT team to work with you?', 'Not at all. We handle 100% of the technical side and explain everything in plain business language. You simply show us how your team works today (your spreadsheets, PDFs, or current tools), and we turn it into a simple application anyone can use on day one.'],
      ['How much time does my team need to spend?', 'Very little: one focused 2-hour meeting in Week 1 to confirm your rules, followed by two 45-minute sessions to test the Day-10 preview and approve launch.'],
      ['Is our company data safe—and is it ever shared with public AI?', 'Your data stays strictly private and is never used to train public AI. You can even choose our Standard Mode where zero live data ever touches AI—or keep everything hosted on your own private servers.'],
      ['Do we really own the software—with no monthly per-employee fees?', 'Yes. Once delivered, you own 100% of your software and data outright. Whether you have 10 staff or 200, you pay €0 per extra user and are never locked into a vendor.'],
    ],
    contactKicker: 'Free 30-minute consultation · Reply within 24 hours',
    contactH2: 'Tell us what slows your team down.',
    contactP: 'Share a messy Excel file, a slow manual task, or a monthly software subscription you want to replace. A senior partner will prepare a clear, plain-English plan (timeline, budget, and expected savings) for a free 30-minute call.',
    commits: [
      'Direct conversation with a senior partner—zero sales script, zero tech jargon',
      'Clear timeline, fixed budget range, and savings estimate from the first call',
      'Confidentiality agreement (NDA) signed on request before you share any file',
    ],
    directEmail: 'Direct email:',
    formTopicLbl: 'What would help your team most?',
    formTopics: ['Automate Quotes / Excel', 'Replace Monthly Subscriptions', 'Invoices & Admin Automation', 'Independents / Ledger'],
    formName: 'Full name *',
    formEmail: 'Work email *',
    formCompany: 'Company',
    formHorizon: 'When would you like to start?',
    formHorizons: ['Right away (< 1 month)', 'This quarter (1–3 months)', 'Just exploring / estimating savings'],
    formMsg: 'Tell us what slows your team down today *',
    formMsgPh: 'e.g., Our sales team spends 3 hours per quote checking Excel sheets and supplier PDFs...',
    formSubmit: 'Request my free 30-min call →',
    formSending: 'Sending…',
    formSuccess: 'Thank you! We’ve received your message and will reply within 24 business hours.',
    formFallbackMail: 'Or open directly in your email app →',
    footerCopy: '© 2026 Akemis Limited · Worldwide · Custom Business Software Since 2003',
    chatLauncher: 'Estimate my project',
    chatBadge: 'Akemis Project Helper',
    chatTitle: '30-Second Project Estimator',
    chatNotice: 'Private & confidential. Your details are only sent to Akemis if you choose to submit.',
    chatWelcome: 'Hello! In 30 seconds, I can estimate the timeline and savings for a simple custom tool built around your team—no tech knowledge needed. What takes too much time today?',
    chatQuick: [
      { id: 'devis', label: 'Preparing quotes / messy Excel' },
      { id: 'saas', label: 'Replacing costly subscriptions' },
      { id: 'finance', label: 'Invoices & admin re-typing' },
      { id: 'custom', label: 'A custom tool for our team' },
    ],
    chatAskSize: 'Got it. Roughly how many people on your team would use it?',
    chatSizes: ['5–15 people', '15–50 people', '50+ people'],
    chatPlaceholder: 'Or tell us in your own words...',
    chatSend: 'Send',
    chatPrefillBtn: 'Copy this summary into the contact form ↓',
    chatReset: 'Start over',
    chatReplyTpl: {
      header: 'Suggested Akemis Plan',
      line1: 'Day 10: Test a real working preview loaded with your own sample files',
      line2: 'Weeks 3–6: Finalize with your team, connect your existing tools & launch',
      line3: 'Ongoing fees: €0 per employee per month — you own the software outright',
      cta: 'Click below to pre-fill your contact request for a free 30-minute call.',
    },
  },

  fr: {
    metaTitle: 'Akemis — Logiciels métier sur mesure livrés en semaines · International',
    metaDesc:
      'Depuis 2003, Akemis crée en 3 à 6 semaines des logiciels simples et sur mesure pour remplacer vos fichiers Excel complexes et vos abonnements coûteux par employé. Première version testable sur vos fichiers en 10 jours.',
    ogLocale: 'fr_FR',
    brandSub: 'International · Depuis 2003',
    navApps: 'Ce qu’on résout',
    navProcess: 'Comment ça marche',
    navRoi: 'Simulateur',
    navCompare: 'Comparatif',
    navFaq: 'FAQ',
    navCta: 'Échange offert →',
    eyebrow: 'Logiciels Métier Sur Mesure · Aux côtés des entreprises depuis 2003',
    heroH1Prefix: 'Des logiciels créés pour votre façon de ',
    heroH1Em: 'vraiment travailler',
    heroH1Suffix: ', prêts en quelques semaines.',
    heroSub:
      'Fini les fichiers Excel fragiles et les abonnements mensuels hors de prix pour des outils qui ne collent pas à votre métier. Nous construisons votre propre logiciel simple et sur mesure—avec des automatisations intelligentes qui font le travail répétitif pendant que vos équipes gardent la main.',
    ctaPrimary: 'Tester une version sur vos fichiers en 10 jours →',
    ctaSecondary: 'Comment ça marche (5 étapes simples)',
    coords: 'Fondé en 2003 · Hub Hong Kong · Aux côtés des entreprises dans le monde',
    hcTitle: 'Exemples de fonctionnement',
    hcBadge: 'Votre équipe valide toujours',
    hcTabs: { devis: 'Devis plus rapides', saas: 'Moins d’abonnements', finance: 'Factures & Admin' },
    scenarios: {
      devis: [
        { t: 'Vos PDF fournisseurs & emails', s: 'Fini les 3 heures de copier-coller dans vos catalogues et tarifs', b: 'Lu en secondes' },
        { t: 'Calcul automatique de vos marges', s: 'Applique vos propres règles et affiche chaque prix d’origine', b: 'Zéro erreur' },
        { t: 'Votre équipe vérifie et envoie', s: 'Devis prêt à partir—rien n’est envoyé sans validation en 1 clic', b: 'Chaque prix sourcé' },
      ],
      saas: [
        { t: 'Adapté à votre vrai métier', s: 'Fini les exports Excel du vendredi pour contourner un outil rigide', b: 'Prêt en 3–6 sem.' },
        { t: 'Zéro abonnement par employé', s: 'Passez de 10 à 200 collaborateurs sans que la facture double', b: '0 € / salarié' },
        { t: 'Le logiciel vous appartient', s: 'Hébergé dans la région de votre choix—sans dépendance éditeur', b: '100 % à vous' },
      ],
      finance: [
        { t: 'Factures lues automatiquement', s: 'Plus de saisie manuelle des factures fournisseurs ni des devises', b: 'Zéro ressaisie' },
        { t: 'Erreurs repérées avant paiement', s: 'Doublons, erreurs de TVA et écarts de prix signalés aussitôt', b: 'Sécurisé' },
        { t: 'Validation en 1 clic par la direction', s: 'Export propre vers votre comptabilité—vous gardez le contrôle', b: 'Prêt pour la compta' },
      ],
    },
    metrics: [
      { v: 'Depuis 2003', l: '23+ ans à bâtir des logiciels fiables pour des entreprises internationales' },
      { v: '7 à 10 jours', l: 'Première version testable directement sur vos vrais fichiers' },
      { v: '3 à 6 semaines', l: 'Prêt pour vos équipes au quotidien, testé et sécurisé' },
      { v: '0 € / salarié', l: 'Vous êtes propriétaire du logiciel—zéro licence mensuelle par personne' },
    ],
    casesKicker: 'Vous reconnaissez-vous ?',
    casesH2: 'Des outils qui s’adaptent à vos équipes—jamais l’inverse.',
    casesP:
      'Plutôt que d’imposer des logiciels génériques rigides ou de multiplier les copier-coller dans Excel, nous construisons des outils simples, taillés sur mesure pour supprimer vos tâches les plus chronophages.',
    cases: [
      {
        bars: [
          ['Catalogue fournisseur · 140 pages', 'Lu en secondes', 'blue'],
          ['Devis client #418 · 42 lignes', 'Marges vérifiées ✓', 'mint'],
          ['Prix sources liés ligne par ligne', 'Vérif. 1 clic', 'blue'],
        ],
        h: 'Préparer vos devis avec chaque prix sourcé',
        p: 'Aujourd’hui : des heures à croiser des catalogues PDF et des tableaux Excel. Avec Akemis : déposez la demande client et obtenez un devis chiffré avec vos marges en quelques minutes—votre équipe valide toujours avant l’envoi.',
      },
      {
        bars: [
          ['Abonnements supprimés (35 pers.)', '0 € / salarié', 'mint'],
          ['Un seul outil taillé sur mesure', '100 % à vous', 'blue'],
          ['Relances et résumés automatiques', 'Inclus', 'mint'],
        ],
        h: 'Arrêter de surpayer vos abonnements logiciels',
        p: 'Aujourd’hui : payer chaque mois 3 ou 4 outils facturés par employé que tout le monde contourne sur Excel. Avec Akemis : un outil web fluide conçu pour votre entreprise. Faites le calcul avec vos propres chiffres dans le simulateur ci-dessous.',
      },
      {
        bars: [
          ['38 factures fournisseurs reçues', 'Lues automatiquement', 'blue'],
          ['1 écart de tarif repéré tôt', 'Signalé à vérifier', 'amber'],
          ['Prêt pour votre comptabilité', 'Validation 1 clic ✓', 'mint'],
        ],
        h: 'Supprimer la ressaisie des factures et de l’admin',
        p: 'Aujourd’hui : ressaisir les factures fournisseurs, relancer les validations par email et découvrir les erreurs trop tard. Avec Akemis : chaque facture est lue, comparée à vos commandes et prête à valider en 1 clic.',
      },
    ],
    procKicker: 'Comment ça marche · 5 étapes simples',
    procH2: 'De vos fichiers Excel actuels à votre outil final, en toute clarté.',
    procP:
      'Cliquez sur chaque étape ci-dessous pour découvrir ce que nous faisons, le peu de temps demandé à vos équipes et ce que vous recevez.',
    procHint: 'Cliquez sur une étape pour voir notre méthode',
    lblStep: 'Étape',
    lblPrev: '← Précédente',
    lblNext: 'Étape suivante →',
    lblAkemisDoes: 'Ce que fait Akemis',
    lblClientDoes: 'Temps demandé à votre équipe',
    lblDeliverable: 'Ce que vous recevez',
    lblGuarantee: 'Notre engagement',
    steps: [
      {
        num: '01', short: 'Vos fichiers', duration: 'Jours 1 – 2',
        title: 'Regarder vos fichiers et outils actuels',
        tags: ['Fichiers Excel', 'PDF fournisseurs', 'Emails', 'Outils en place'],
        summary: 'Nous partons de ce que vos équipes utilisent vraiment au quotidien—vos tableaux Excel clés, tarifs PDF, emails et outils actuels—pour comprendre votre métier sans théorie.',
        akemisDoes: 'Analyse de vos fichiers, repérage des blocages et proposition d’une organisation simple.',
        clientDoes: 'Partage de quelques fichiers ou captures d’écran (sous accord de confidentialité si souhaité).',
        deliverable: 'Plan clair de votre organisation actuelle et des gains possibles',
        guarantee: 'Zéro perturbation de votre activité quotidienne pendant l’étude.',
      },
      {
        num: '02', short: 'Vos règles', duration: 'Jours 3 – 4',
        title: 'Valider vos règles en une réunion de 2 heures',
        tags: ['Règles de prix', 'Validations', 'Accès par rôle', 'Budget fixe'],
        summary: 'En langage clair, nous confirmons vos formules de prix, vos exceptions, qui a accès à quoi et à quel moment précis votre équipe clique sur « Valider ».',
        akemisDoes: 'Maquette des écrans, rédaction de vos règles métier et remise d’un devis forfaitaire ferme.',
        clientDoes: 'Un seul atelier ciblé de 2 heures avec 1 ou 2 personnes qui connaissent bien le terrain.',
        deliverable: 'Plan des écrans + budget fixe et calendrier garanti',
        guarantee: 'Aucune mauvaise surprise : périmètre et prix validés avant de commencer.',
      },
      {
        num: '03', short: 'Maquette', duration: 'Jours 5 – 10',
        title: 'Tester une première version sur vos vrais fichiers',
        tags: ['Outil cliquable', 'Vos vrais fichiers', 'Sources visibles', 'Jour 10'],
        summary: 'Sous 10 jours ouvrés, vous testez un vrai outil en ligne chargé avec un échantillon de vos propres fichiers—pour juger sur du concret plutôt que sur des slides.',
        akemisDoes: 'Assemblage des écrans et mise en place des premières automatisations sur vos fichiers test.',
        clientDoes: 'Tester 3 à 5 cas réels pendant 45 minutes et nous dire ce qu’il faut ajuster.',
        deliverable: 'Première version cliquable en ligne dès J+10',
        guarantee: 'Vous jugez le résultat réel sur vos données avant d’aller plus loin.',
      },
      {
        num: '04', short: 'Essai équipe', duration: 'Semaines 3 – 4',
        title: 'Peaufiner avec vos équipes et verrouiller la sécurité',
        tags: ['Pilote réel', 'Validation 1 clic', 'Historique complet', 'Sécurité'],
        summary: 'Nous ajustons l’outil selon les retours de vos utilisateurs, vérifions chaque calcul, configurons les accès par personne et traçons chaque action.',
        akemisDoes: 'Simplicité d’usage, vérifications de précision, droits d’accès par rôle et contrôles de sécurité.',
        clientDoes: 'Court test en conditions réelles avec vos utilisateurs clés puis feu vert final.',
        deliverable: 'Outil entièrement testé et validé par vos équipes',
        guarantee: 'Aucune action sensible n’est jamais envoyée ou payée sans accord humain.',
      },
      {
        num: '05', short: 'Lancement', duration: 'Semaines 5 – 6',
        title: 'Mise en service—le logiciel vous appartient à 100 %',
        tags: ['Votre hébergement', 'Propriété totale', '0 € / salarié', 'Formation'],
        summary: 'Nous mettons votre outil en ligne dans la région de votre choix, le relions si besoin à votre comptabilité, formons vos équipes et vous remettons la propriété complète.',
        akemisDoes: 'Mise en service fluide, formation des équipes, guide simple et transfert de propriété intégral.',
        clientDoes: 'Vos équipes l’utilisent au quotidien—l’outil devient un actif durable de votre entreprise.',
        deliverable: 'Logiciel en service + propriété à 100 % (zéro licence par employé)',
        guarantee: '0 € d’abonnement par nouvel employé et zéro dépendance vis-à-vis de nous.',
      },
    ],
    roiKicker: 'Simulateur d’économies',
    roiH2: 'Estimez vos économies sur 3 ans.',
    roiP: 'Indiquez la taille de votre équipe et ce que vous payez par personne chaque mois en abonnements logiciels pour comparer avec votre propre outil Akemis.',
    roiUsers: 'Nombre de personnes dans l’équipe',
    roiSeat: 'Dépense mensuelle actuelle en logiciels / personne',
    roiHours: 'Heures de tâches manuelles économisées / semaine',
    roiBarSaas: 'Abonnements mensuels actuels (3 ans)',
    roiBarAk: 'Votre outil Akemis (création + hébergement sur 3 ans)',
    roiNetLabel: 'Économie nette estimée sur 3 ans (abonnements seuls)',
    roiPaybackLabel: 'Amortissement estimé',
    roiNewHireLabel: 'Coût par nouveau salarié',
    roiNewHireVal: '0 € / mois',
    roiCta: 'Recevoir mon estimation gratuite →',
    roiUnits: { users: 'personnes', month: '/ mois', week: 'h / sem.', months: 'mois', timeRoi: 'Temps gagné', viaAi: 'En heures libérées' },
    roiNotePrefix: 'Auxquels s’ajoutent ~',
    roiNoteSuffix: ' heures/an rendues à vos équipes en supprimant les tâches répétitives.',
    cmpKicker: 'Comparatif simple',
    cmpH2: 'Akemis face aux abonnements classiques et aux agences informatiques.',
    cmpHeaders: ['Ce qui compte pour vous', 'Akemis (Sur mesure & À vous)', 'Abonnements standards', 'Agence informatique classique'],
    cmpRows: [
      ['Voir une version testable sur vos vrais fichiers', '✓ 7 à 10 jours ouvrés', 'Immédiat, mais figé', '6 à 12 semaines'],
      ['Prêt pour vos équipes au quotidien', '✓ 3 à 6 semaines', 'Contournements Excel sans fin', '4 à 9 mois'],
      ['Automatisations sur vos propres documents', '✓ Sur mesure, vérifiables, validées', 'Options génériques coûteuses', 'Développement long et cher'],
      ['Quand votre équipe double de taille', '✓ Coût fixe (0 € / salarié en plus)', 'La facture double à vie', 'Contrats de maintenance lourds'],
      ['À qui appartiennent le logiciel et les données', '✓ 100 % à vous · Hébergé où vous voulez', '0 % (loué à vie)', 'Souvent bloqué par contrat'],
    ],
    ledgerKicker: 'Nous utilisons ce que nous créons · Akemis Ledger',
    ledgerH3: 'Nous pilotons notre propre entreprise internationale sur nos propres outils.',
    ledgerPBold: 'Akemis Ledger',
    ledgerPRest: ' gère chaque jour notre facturation multi-devises, notre rapprochement bancaire et nos paiements. Utiliser nos propres logiciels nous impose une règle simple : que tout soit clair, fiable et facile à utiliser.',
    indepKicker: 'Parcours dédié · Indépendants',
    indepH3: 'Vous travaillez en indépendant ?',
    indepP: 'L’accompagnement administratif des consultants indépendants et l’accès à Akemis Ledger disposent de leur propre canal de contact.',
    indepCta: 'Contacter l’équipe Indépendants →',
    faqKicker: 'Questions fréquentes',
    faqH2: 'Des réponses simples avant de démarrer.',
    faqP: 'Tout ce qu’il faut savoir—aucune connaissance technique requise.',
    faqs: [
      ['Faut-il comprendre l’IA ou avoir une équipe informatique pour travailler avec vous ?', 'Pas du tout. Nous gérons 100 % de la technique et parlons en langage métier. Vous nous montrez simplement comment vos équipes travaillent aujourd’hui (vos fichiers Excel, PDF ou outils actuels), et nous créons un outil simple utilisable dès le premier jour.'],
      ['Combien de temps cela demande-t-il à mon équipe ?', 'Très peu : une réunion de 2 heures en semaine 1 pour confirmer vos règles, puis deux sessions de 45 minutes pour tester la version à J+10 et valider le lancement.'],
      ['Nos données d’entreprise sont-elles en sécurité—et jamais partagées avec une IA publique ?', 'Vos données restent strictement privées et ne servent jamais à entraîner une IA publique. Vous pouvez même choisir notre mode Classique où aucune donnée n’est jamais envoyée à une IA—ou tout héberger sur vos propres serveurs.'],
      ['Sommes-nous vraiment propriétaires du logiciel, sans abonnement par employé ?', 'Oui. Une fois livré, vous détenez 100 % de votre logiciel et de vos données. Que vous ayez 10 ou 200 collaborateurs, vous payez 0 € par utilisateur supplémentaire et restez totalement libre.'],
    ],
    contactKicker: 'Échange offert de 30 minutes · Réponse sous 24h',
    contactH2: 'Dites-nous ce qui fait perdre du temps à vos équipes.',
    contactP: 'Partagez un tableau Excel devenu trop lourd, une tâche répétitive ou un abonnement logiciel trop cher. Un associé senior vous prépare un plan concret et sans jargon (délai, budget, économies) pour un appel offert de 30 minutes.',
    commits: [
      'Échange direct avec un associé senior—sans discours commercial ni jargon technique',
      'Estimation claire du délai, du budget et des économies dès le 1er appel',
      'Accord de confidentialité (NDA) signé sur simple demande avant tout envoi de fichier',
    ],
    directEmail: 'Contact direct :',
    formTopicLbl: 'Qu’est-ce qui aiderait le plus votre équipe ?',
    formTopics: ['Devis / Automatisation Excel', 'Remplacer des abonnements', 'Factures & Admin', 'Indépendants / Ledger'],
    formName: 'Nom & Prénom *',
    formEmail: 'Email professionnel *',
    formCompany: 'Entreprise',
    formHorizon: 'Quand souhaitez-vous démarrer ?',
    formHorizons: ['Tout de suite (< 1 mois)', 'Ce trimestre (1–3 mois)', 'Simple réflexion / estimation'],
    formMsg: 'Qu’est-ce qui ralentit le plus vos équipes aujourd’hui ? *',
    formMsgPh: 'Ex : Notre équipe commerciale passe 3 heures par devis à croiser Excel et des PDF fournisseurs...',
    formSubmit: 'Demander mon échange offert de 30 min →',
    formSending: 'Envoi en cours…',
    formSuccess: 'Merci ! Votre message a bien été reçu — réponse sous 24h ouvrées.',
    formFallbackMail: 'Ou ouvrir directement dans votre messagerie →',
    footerCopy: '© 2026 Akemis Limited · International · Logiciels métier sur mesure depuis 2003',
    chatLauncher: 'Estimer mon projet',
    chatBadge: 'Assistant Projet Akemis',
    chatTitle: 'Estimation Express (30 sec)',
    chatNotice: 'Confidentiel. Vos coordonnées ne sont envoyées à Akemis que si vous validez l’envoi.',
    chatWelcome: 'Bonjour ! En 30 secondes, j’estime le délai et les économies possibles pour un outil simple créé sur mesure pour votre entreprise — sans aucun jargon technique. Qu’est-ce qui fait perdre le plus de temps à vos équipes ?',
    chatQuick: [
      { id: 'devis', label: 'Préparer nos devis / Excel lourds' },
      { id: 'saas', label: 'Remplacer des abonnements chers' },
      { id: 'finance', label: 'Factures & ressaisie administrative' },
      { id: 'custom', label: 'Un outil sur mesure pour l’équipe' },
    ],
    chatAskSize: 'Parfait. Environ combien de personnes dans votre équipe utiliseraient cet outil ?',
    chatSizes: ['5–15 personnes', '15–50 personnes', '50+ personnes'],
    chatPlaceholder: 'Ou expliquez-nous avec vos propres mots...',
    chatSend: 'Envoyer',
    chatPrefillBtn: 'Copier ce résumé dans le formulaire de contact ↓',
    chatReset: 'Recommencer',
    chatReplyTpl: {
      header: 'Plan Akemis suggéré',
      line1: 'J+10 : Testez une vraie version de travail avec vos propres fichiers',
      line2: 'Semaines 3–6 : Ajustements avec vos équipes, connexion à vos outils et lancement',
      line3: 'Abonnement : 0 € par employé et par mois — le logiciel vous appartient à 100 %',
      cta: 'Cliquez ci-dessous pour pré-remplir votre demande d’échange offert de 30 minutes.',
    },
  },

  es: {
    metaTitle: 'Akemis — Software de gestión a medida, listo en semanas · Internacional',
    metaDesc:
      'Desde 2003, Akemis crea en 3 a 6 semanas software sencillo y a medida para empresas en crecimiento. Sustituya hojas de Excel frágiles y suscripciones mensuales por empleado. Primera versión probada con sus propios archivos en 10 días.',
    ogLocale: 'es_ES',
    brandSub: 'Internacional · Desde 2003',
    navApps: 'Qué resolvemos',
    navProcess: 'Cómo funciona',
    navRoi: 'Calculadora de ahorro',
    navCompare: 'Comparativa',
    navFaq: 'FAQ',
    navCta: 'Llamada gratuita →',
    eyebrow: 'Software de gestión a medida · Al lado de las empresas desde 2003',
    heroH1Prefix: 'Software creado para cómo ',
    heroH1Em: 'trabaja realmente',
    heroH1Suffix: ' su empresa, listo en semanas.',
    heroSub:
      'Deje de gestionar su empresa con hojas de Excel frágiles o de pagar cada mes por programas que no encajan con su negocio. Creamos herramientas sencillas y a medida que son suyas, con automatizaciones inteligentes que hacen el trabajo repetitivo mientras su equipo mantiene el control.',
    ctaPrimary: 'Vea una versión con sus archivos en 10 días →',
    ctaSecondary: 'Cómo funciona (5 pasos sencillos)',
    coords: 'Fundada en 2003 · Sede en Hong Kong · Al servicio de empresas en todo el mundo',
    hcTitle: 'Ejemplos de funcionamiento',
    hcBadge: 'Su equipo siempre aprueba',
    hcTabs: { devis: 'Presupuestos más rápidos', saas: 'Menos suscripciones', finance: 'Facturas y administración' },
    scenarios: {
      devis: [
        { t: 'Sus PDF y correos de proveedores', s: 'En lugar de 3 horas buscando en catálogos y tarifas', b: 'Leídos en segundos' },
        { t: 'Precios y márgenes automáticos', s: 'Aplica sus reglas exactas y muestra cada precio de origen', b: 'Cero errores de fórmula' },
        { t: 'Su equipo revisa y envía', s: 'Presupuesto listo para el cliente: nada sale sin su aprobación en 1 clic', b: 'Cada precio con su origen' },
      ],
      saas: [
        { t: 'Se adapta a su forma de trabajar', s: 'Se acabó exportar a Excel cada viernes para corregir un programa rígido', b: '3–6 semanas' },
        { t: 'Sin cuota mensual por empleado', s: 'Pase de 10 a más de 200 personas sin que su factura se duplique', b: '0 € / usuario extra' },
        { t: 'El software es 100 % suyo', s: 'Alojado en la región que usted elija, sin quedar atado a un proveedor', b: '100 % suyo' },
      ],
      finance: [
        { t: 'Facturas leídas automáticamente', s: 'Sin volver a teclear facturas, divisas ni totales', b: 'Cero tecleo' },
        { t: 'Errores detectados antes de pagar', s: 'Facturas duplicadas, errores de IVA y diferencias de precio señalados a tiempo', b: 'Protegido' },
        { t: 'El responsable aprueba en 1 clic', s: 'Exportación limpia a su programa de contabilidad: usted decide', b: 'Listo para contabilidad' },
      ],
    },
    metrics: [
      { v: 'Desde 2003', l: 'Más de 23 años creando software fiable para empresas de todo el mundo' },
      { v: '7–10 días', l: 'Primera versión funcional probada con sus propios archivos' },
      { v: '3–6 semanas', l: 'Lista para el uso diario de todo su equipo, probada y segura' },
      { v: '0 € / usuario', l: 'El software es suyo: sin cuota mensual por empleado' },
    ],
    casesKicker: '¿Le suena?',
    casesH2: 'Software adaptado a su equipo, nunca al revés.',
    casesP:
      'En lugar de obligar a su personal a adaptarse a un programa genérico o a copiar y pegar entre hojas de cálculo, creamos herramientas sencillas para el trabajo exacto que le frena.',
    cases: [
      {
        bars: [
          ['Tarifa de proveedor · 140 páginas', 'Leída en segundos', 'blue'],
          ['Presupuesto n.º 418 · 42 líneas', 'Márgenes comprobados ✓', 'mint'],
          ['Precio de origen enlazado en cada línea', 'Verificación en 1 clic', 'blue'],
        ],
        h: 'Prepare presupuestos con el origen de cada precio',
        p: 'Hoy: horas comprobando PDF de proveedores y tarifas en Excel. Con Akemis: introduzca la petición del cliente y obtenga en minutos un presupuesto listo para revisar, con márgenes verificados. Su equipo siempre aprueba antes de enviarlo.',
      },
      {
        bars: [
          ['Cuotas mensuales por usuario eliminadas (35 personas)', '0 € / usuario extra', 'mint'],
          ['Una herramienta creada según su proceso', '100 % suya', 'blue'],
          ['Recordatorios y resúmenes automáticos', 'Incluidos', 'mint'],
        ],
        h: 'Deje de pagar de más en suscripciones mensuales',
        p: 'Hoy: paga cada mes 3 o 4 herramientas distintas que todos acaban exportando a Excel. Con Akemis: una herramienta web clara y rápida creada para su empresa. Pruebe la calculadora de ahorro de abajo con sus propias cifras.',
      },
      {
        bars: [
          ['38 facturas de proveedores recibidas', 'Leídas automáticamente', 'blue'],
          ['1 diferencia de precio detectada', 'Marcada para revisión', 'amber'],
          ['Lista para exportar a contabilidad', 'Aprobación en 1 clic ✓', 'mint'],
        ],
        h: 'Acabe con el tecleo manual de facturas y trámites',
        p: 'Hoy: volver a teclear facturas, perseguir aprobaciones por correo y descubrir errores demasiado tarde. Con Akemis: las facturas se leen solas, se cruzan con los pedidos y esperan la aprobación del responsable en 1 clic.',
      },
    ],
    procKicker: 'Cómo funciona · 5 pasos sencillos',
    procH2: 'De sus hojas de cálculo actuales a una herramienta terminada, sin conjeturas.',
    procP:
      'Haga clic en cada paso para ver de qué nos encargamos, el poco tiempo que necesita su equipo y lo que recibe en cada etapa.',
    procHint: 'Haga clic en un paso para ver cómo trabajamos juntos',
    lblStep: 'Paso',
    lblPrev: '← Anterior',
    lblNext: 'Siguiente paso →',
    lblAkemisDoes: 'De qué se encarga Akemis',
    lblClientDoes: 'El tiempo de su equipo',
    lblDeliverable: 'Lo que recibe',
    lblGuarantee: 'Nuestro compromiso',
    steps: [
      {
        num: '01', short: 'Sus archivos', duration: 'Días 1–2',
        title: 'Revisamos sus archivos y herramientas actuales',
        tags: ['Archivos Excel', 'PDF de proveedores', 'Correos', 'Herramientas actuales'],
        summary: 'Partimos de lo que su equipo usa hoy de verdad (sus hojas de cálculo clave, tarifas de proveedores, correos y programas actuales) para entender su forma real de trabajar.',
        akemisDoes: 'Revisar sus archivos, dibujar cómo circula hoy la información y planificar la forma más limpia de simplificarlo.',
        clientDoes: 'Compartir algunos archivos de ejemplo o capturas (con un acuerdo de confidencialidad firmado antes, si lo desea).',
        deliverable: 'Un mapa visual claro de su proceso y un plan de simplificación',
        guarantee: 'Cero interrupciones en su actividad diaria mientras planificamos.',
      },
      {
        num: '02', short: 'Sus reglas', duration: 'Días 3–4',
        title: 'Confirmamos sus reglas en una reunión de 2 horas',
        tags: ['Reglas de precios', 'Aprobaciones', 'Accesos del personal', 'Precio cerrado'],
        summary: 'En lenguaje claro, confirmamos sus fórmulas de precio, las excepciones, quién puede ver qué y en qué momento exacto su equipo quiere pulsar «Aprobar».',
        akemisDoes: 'Diseñar las pantallas, documentar cada regla de negocio y darle un precio cerrado y garantizado.',
        clientDoes: 'Una reunión de 2 horas con 1 o 2 personas que conozcan mejor el trabajo.',
        deliverable: 'Plan sencillo de pantallas + precio y plazo cerrados y garantizados',
        guarantee: 'Sin sorpresas: alcance claro y precio cerrado antes de empezar a construir.',
      },
      {
        num: '03', short: 'Versión de prueba', duration: 'Días 5–10',
        title: 'Pruebe una versión real con sus propios archivos',
        tags: ['Herramienta clicable', 'Sus archivos reales', 'Origen visible', 'Día 10'],
        summary: 'En 10 días laborables abre en línea una versión real y clicable, cargada con sus propios archivos de ejemplo. La prueba usted mismo, en lugar de leer diapositivas.',
        akemisDoes: 'Montar las pantallas funcionales y conectar la automatización a sus archivos de ejemplo.',
        clientDoes: 'Probar de 3 a 5 casos reales durante 45 minutos y decirnos qué ajustar.',
        deliverable: 'Versión clicable en línea el día 10',
        guarantee: 'Juzga la herramienta real con su trabajo real antes de seguir adelante.',
      },
      {
        num: '04', short: 'Prueba en equipo', duration: 'Semanas 3–4',
        title: 'Ajuste con su equipo y seguridad garantizada',
        tags: ['Piloto real', 'Aprobación en 1 clic', 'Historial de acciones', 'Seguridad'],
        summary: 'Pulimos la herramienta con los comentarios reales del equipo, comprobamos la exactitud, configuramos los permisos para que cada persona vea solo su área y registramos cada acción.',
        akemisDoes: 'Ajustar las pantallas para que sean fáciles de usar, verificar los cálculos, configurar los permisos y realizar controles de seguridad.',
        clientDoes: 'Hacer un piloto corto con su personal clave y dar el visto bueno cuando todo resulte sencillo.',
        deliverable: 'Herramienta probada a fondo y aprobada por su equipo',
        guarantee: 'Nada importante se envía, modifica o paga sin aprobación humana.',
      },
      {
        num: '05', short: 'Lanzamiento', duration: 'Semanas 5–6',
        title: 'Puesta en marcha: el software es suyo',
        tags: ['Su alojamiento', 'Propiedad total', '0 € / usuario extra', 'Formación del equipo'],
        summary: 'Ponemos en marcha su herramienta en la región que elija, la conectamos a su contabilidad o a sus programas actuales si hace falta, formamos a su equipo y le entregamos la propiedad total.',
        akemisDoes: 'Lanzamiento sin sobresaltos, sesión de formación, guía de uso en lenguaje claro y entrega de la propiedad total.',
        clientDoes: 'Su equipo empieza a usarla a diario: el software es ahora un activo permanente de su empresa.',
        deliverable: 'Herramienta en uso diario + 100 % de propiedad (sin cuota por empleado)',
        guarantee: 'Sin licencias recurrentes por usuario y sin quedar nunca atado a nosotros.',
      },
    ],
    roiKicker: 'Calculadora de ahorro en software',
    roiH2: 'Vea cuánto podría ahorrar en 3 años.',
    roiP: 'Ajuste el tamaño de su equipo y lo que paga hoy al mes por persona en suscripciones de software para compararlo con tener su propia herramienta Akemis.',
    roiUsers: 'Personas en su equipo',
    roiSeat: 'Gasto mensual actual en software / persona',
    roiHours: 'Horas de trabajo repetitivo ahorradas / semana',
    roiBarSaas: 'Suscripciones mensuales actuales (3 años)',
    roiBarAk: 'Su software Akemis en propiedad (creación + alojamiento en 3 años)',
    roiNetLabel: 'Ahorro estimado en 3 años (solo suscripciones)',
    roiPaybackLabel: 'Amortización estimada',
    roiNewHireLabel: 'Coste por nueva incorporación',
    roiNewHireVal: '0 € / mes',
    roiCta: 'Recibir mi estimación gratuita de ahorro y plazos →',
    roiUnits: { users: 'personas', month: '/ mes', week: 'h / sem.', months: 'meses', timeRoi: 'Tiempo ahorrado', viaAi: 'En horas recuperadas' },
    roiNotePrefix: 'Además, unas ',
    roiNoteSuffix: ' horas al año devueltas a su equipo al eliminar el trabajo manual repetitivo.',
    cmpKicker: 'Comparativa sencilla',
    cmpH2: 'Akemis frente a las suscripciones mensuales y las agencias informáticas tradicionales.',
    cmpHeaders: ['Lo que le importa', 'Akemis (a medida y en propiedad)', 'Suscripciones estándar', 'Agencia informática tradicional'],
    cmpRows: [
      ['Ver una versión funcional con sus archivos reales', '✓ De 7 a 10 días laborables', 'Inmediato, pero rígido', 'De 6 a 12 semanas'],
      ['Lista para el uso diario de su equipo', '✓ De 3 a 6 semanas', 'Parches interminables en Excel', 'De 4 a 9 meses'],
      ['Automatización integrada sobre sus documentos', '✓ A medida, transparente y aprobada por personas', 'Complementos genéricos caros', 'Desarrollo a medida lento y costoso'],
      ['Qué pasa cuando su equipo se duplica', '✓ Mismo coste fijo (0 € / persona extra)', 'La factura mensual se duplica para siempre', 'Contratos de soporte pesados'],
      ['Quién es dueño del software y los datos', '✓ 100 % suyo · Alojado donde usted elija', '0 % (alquilado para siempre)', 'A menudo atado por contrato'],
    ],
    ledgerKicker: 'Usamos lo que creamos · Akemis Ledger',
    ledgerH3: 'Gestionamos nuestra propia empresa internacional con nuestro propio software.',
    ledgerPBold: 'Akemis Ledger',
    ledgerPRest: ' gestiona cada día nuestra facturación multidivisa, la conciliación bancaria y los pagos a colaboradores. Depender de nuestras propias herramientas nos obliga a cuidar lo esencial: sencillez, exactitud y tranquilidad total.',
    indepKicker: 'Servicio dedicado · Consultores independientes',
    indepH3: '¿Trabaja como consultor independiente?',
    indepP: 'El apoyo administrativo para consultores independientes y el acceso a Akemis Ledger tienen su propio canal de contacto.',
    indepCta: 'Contactar con el servicio para independientes →',
    faqKicker: 'Preguntas frecuentes',
    faqH2: 'Respuestas claras antes de empezar.',
    faqP: 'Todo lo que necesita saber, sin conocimientos técnicos.',
    faqs: [
      ['¿Necesitamos entender de IA o tener un equipo informático para trabajar con ustedes?', 'En absoluto. Nos encargamos del 100 % de la parte técnica y lo explicamos todo en lenguaje de negocio. Usted nos muestra cómo trabaja hoy su equipo (sus hojas de cálculo, PDF o programas actuales) y lo convertimos en una aplicación sencilla que cualquiera puede usar desde el primer día.'],
      ['¿Cuánto tiempo tiene que dedicar mi equipo?', 'Muy poco: una reunión de 2 horas en la primera semana para confirmar sus reglas y, después, dos sesiones de 45 minutos para probar la versión del día 10 y aprobar el lanzamiento.'],
      ['¿Están seguros nuestros datos? ¿Se comparten alguna vez con una IA pública?', 'Sus datos son estrictamente privados y nunca se usan para entrenar una IA pública. Puede incluso elegir nuestro modo estándar, en el que ningún dato real pasa por la IA, o alojarlo todo en sus propios servidores privados.'],
      ['¿El software es realmente nuestro, sin cuotas mensuales por empleado?', 'Sí. Una vez entregado, el software y los datos son 100 % suyos. Tenga 10 o 200 personas, paga 0 € por usuario extra y nunca queda atado a un proveedor.'],
    ],
    contactKicker: 'Consulta gratuita de 30 minutos · Respuesta en 24 horas',
    contactH2: 'Cuéntenos qué frena a su equipo.',
    contactP: 'Comparta un Excel complicado, una tarea manual lenta o una suscripción mensual que quiera sustituir. Un socio sénior preparará un plan claro y sin jerga (plazo, presupuesto y ahorro previsto) para una llamada gratuita de 30 minutos.',
    commits: [
      'Conversación directa con un socio sénior: sin guion comercial y sin jerga técnica',
      'Plazo claro, horquilla de presupuesto cerrada y estimación de ahorro desde la primera llamada',
      'Acuerdo de confidencialidad (NDA) firmado a petición antes de compartir cualquier archivo',
    ],
    directEmail: 'Correo directo:',
    formTopicLbl: '¿Qué ayudaría más a su equipo?',
    formTopics: ['Automatizar presupuestos / Excel', 'Sustituir suscripciones mensuales', 'Automatizar facturas y administración', 'Independientes / Ledger'],
    formName: 'Nombre completo *',
    formEmail: 'Correo profesional *',
    formCompany: 'Empresa',
    formHorizon: '¿Cuándo le gustaría empezar?',
    formHorizons: ['Cuanto antes (< 1 mes)', 'Este trimestre (1–3 meses)', 'Solo explorando / calculando el ahorro'],
    formMsg: 'Cuéntenos qué frena hoy a su equipo *',
    formMsgPh: 'p. ej., nuestro equipo comercial dedica 3 horas a cada presupuesto comprobando hojas de Excel y PDF de proveedores...',
    formSubmit: 'Solicitar mi llamada gratuita de 30 min →',
    formSending: 'Enviando…',
    formSuccess: '¡Gracias! Hemos recibido su mensaje y le responderemos en 24 horas laborables.',
    formFallbackMail: 'O ábralo directamente en su correo →',
    footerCopy: '© 2026 Akemis Limited · Internacional · Software de gestión a medida desde 2003',
    chatLauncher: 'Estimar mi proyecto',
    chatBadge: 'Asistente de proyectos Akemis',
    chatTitle: 'Estimación de proyecto en 30 segundos',
    chatNotice: 'Privado y confidencial. Sus datos solo se envían a Akemis si decide enviarlos.',
    chatWelcome: '¡Hola! En 30 segundos puedo estimar el plazo y el ahorro de una herramienta sencilla creada para su equipo, sin conocimientos técnicos. ¿Qué le quita demasiado tiempo hoy?',
    chatQuick: [
      { id: 'devis', label: 'Preparar presupuestos / Excel complicado' },
      { id: 'saas', label: 'Sustituir suscripciones caras' },
      { id: 'finance', label: 'Facturas y tecleo administrativo' },
      { id: 'custom', label: 'Una herramienta a medida para el equipo' },
    ],
    chatAskSize: 'Entendido. ¿Cuántas personas de su equipo la usarían, aproximadamente?',
    chatSizes: ['5–15 personas', '15–50 personas', 'Más de 50 personas'],
    chatPlaceholder: 'O cuéntenoslo con sus palabras...',
    chatSend: 'Enviar',
    chatPrefillBtn: 'Copiar este resumen en el formulario de contacto ↓',
    chatReset: 'Empezar de nuevo',
    chatReplyTpl: {
      header: 'Plan Akemis sugerido',
      line1: 'Día 10: pruebe una versión real cargada con sus propios archivos de ejemplo',
      line2: 'Semanas 3–6: ajuste final con su equipo, conexión con sus herramientas actuales y lanzamiento',
      line3: 'Cuotas recurrentes: 0 € por empleado al mes; el software es suyo',
      cta: 'Haga clic abajo para rellenar su solicitud de llamada gratuita de 30 minutos.',
    },
  },

  de: {
    metaTitle: 'Akemis — Maßgeschneiderte Business-Software in wenigen Wochen · International',
    metaDesc:
      'Seit 2003 entwickelt Akemis in 3 bis 6 Wochen einfache, maßgeschneiderte Software für wachsende Unternehmen. Ersetzen Sie unübersichtliche Excel-Tabellen und teure monatliche Abos pro Mitarbeiter. Erste funktionierende Version mit Ihren eigenen Dateien in 10 Tagen.',
    ogLocale: 'de_DE',
    brandSub: 'International · Seit 2003',
    navApps: 'Was wir lösen',
    navProcess: 'So funktioniert’s',
    navRoi: 'Ersparnis-Rechner',
    navCompare: 'Vergleich',
    navFaq: 'FAQ',
    navCta: 'Kostenloses Gespräch →',
    eyebrow: 'Maßgeschneiderte Business-Software · An der Seite von Unternehmen seit 2003',
    heroH1Prefix: 'Software, gebaut für die Art, wie Ihr Unternehmen ',
    heroH1Em: 'wirklich arbeitet',
    heroH1Suffix: ' – in wenigen Wochen startklar.',
    heroSub:
      'Schluss mit fragilen Excel-Tabellen und monatlichen Gebühren für Programme, die nicht zu Ihrem Geschäft passen. Wir bauen einfache, maßgeschneiderte Werkzeuge, die Ihnen gehören – mit cleveren Automatisierungen, die wiederkehrende Arbeit erledigen, während Ihr Team die Kontrolle behält.',
    ctaPrimary: 'In 10 Tagen eine Version mit Ihren Dateien testen →',
    ctaSecondary: 'So funktioniert’s (5 einfache Schritte)',
    coords: 'Gegründet 2003 · Standort Hongkong · Für Unternehmen weltweit',
    hcTitle: 'Beispielabläufe',
    hcBadge: 'Ihr Team gibt immer frei',
    hcTabs: { devis: 'Schnellere Angebote', saas: 'Weniger Abo-Kosten', finance: 'Rechnungen & Verwaltung' },
    scenarios: {
      devis: [
        { t: 'Ihre Lieferanten-PDFs & E-Mails', s: 'Statt 3 Stunden Suche in Katalogen und Preislisten', b: 'In Sekunden gelesen' },
        { t: 'Automatische Preise & Margen', s: 'Wendet Ihre genauen Regeln an und zeigt jeden Quellpreis', b: 'Keine Formelfehler' },
        { t: 'Ihr Team prüft & versendet', s: 'Kundenfertiges Angebot – nichts geht ohne Freigabe per Klick raus', b: 'Jeder Preis belegt' },
      ],
      saas: [
        { t: 'Passt genau zu Ihrem Ablauf', s: 'Kein freitäglicher Excel-Export mehr, um starre Software zu flicken', b: '3–6 Wochen' },
        { t: 'Keine Monatsgebühr pro Mitarbeiter', s: 'Von 10 auf über 200 Mitarbeitende wachsen, ohne dass sich die Rechnung verdoppelt', b: '0 € / weiterer Nutzer' },
        { t: 'Die Software gehört Ihnen', s: 'Gehostet in der Region Ihrer Wahl – nie an einen Anbieter gebunden', b: '100 % Ihres' },
      ],
      finance: [
        { t: 'Rechnungen automatisch gelesen', s: 'Kein Abtippen von Lieferantenrechnungen, Währungen oder Summen', b: 'Null Abtippen' },
        { t: 'Fehler vor der Zahlung erkannt', s: 'Doppelte Rechnungen, MwSt.-Fehler und Preisabweichungen früh markiert', b: 'Abgesichert' },
        { t: 'Freigabe per Klick durch die Führungskraft', s: 'Sauberer Export in Ihre Buchhaltung – Sie behalten das Sagen', b: 'Bereit für die Buchhaltung' },
      ],
    },
    metrics: [
      { v: 'Seit 2003', l: 'Über 23 Jahre zuverlässige Software für Unternehmen weltweit' },
      { v: '7–10 Tage', l: 'Erste funktionierende Version, getestet mit Ihren eigenen Dateien' },
      { v: '3–6 Wochen', l: 'Bereit für den täglichen Einsatz im ganzen Team, getestet und sicher' },
      { v: '0 € / Nutzer', l: 'Die Software gehört Ihnen – keine monatliche Gebühr pro Mitarbeiter' },
    ],
    casesKicker: 'Kommt Ihnen das bekannt vor?',
    casesH2: 'Software, die sich nach Ihrem Team richtet – nicht umgekehrt.',
    casesP:
      'Statt Ihre Mitarbeitenden in starre Standardsoftware zu zwängen oder zwischen Tabellen hin und her kopieren zu lassen, bauen wir einfache Werkzeuge genau für die Arbeit, die Sie ausbremst.',
    cases: [
      {
        bars: [
          ['Lieferanten-Preisliste · 140 Seiten', 'In Sekunden gelesen', 'blue'],
          ['Kundenangebot Nr. 418 · 42 Positionen', 'Margen geprüft ✓', 'mint'],
          ['Quellpreis je Position verknüpft', 'Prüfung per Klick', 'blue'],
        ],
        h: 'Kundenangebote mit belegtem Preis je Position',
        p: 'Heute: stundenlanges Abgleichen von Lieferanten-PDFs und Excel-Preislisten. Mit Akemis: Kundenanfrage hineingeben und in Minuten ein prüffertiges Angebot mit geprüften Margen erhalten – Ihr Team gibt vor dem Versand immer frei.',
      },
      {
        bars: [
          ['Monatliche Nutzergebühren gestrichen (35 Personen)', '0 € / weiterer Nutzer', 'mint'],
          ['Ein Werkzeug, gebaut um Ihren Ablauf', '100 % Ihres', 'blue'],
          ['Automatische Erinnerungen & Zusammenfassungen', 'Inklusive', 'mint'],
        ],
        h: 'Nicht länger zu viel für Monats-Abos zahlen',
        p: 'Heute: jeden Monat 3 oder 4 verschiedene Programme bezahlen, die am Ende doch alle nach Excel exportieren. Mit Akemis: ein klares, schnelles Web-Werkzeug für Ihr Unternehmen. Probieren Sie den Ersparnis-Rechner unten mit Ihren eigenen Zahlen aus.',
      },
      {
        bars: [
          ['38 Lieferantenrechnungen eingegangen', 'Automatisch gelesen', 'blue'],
          ['1 Preisabweichung früh erkannt', 'Zur Prüfung markiert', 'amber'],
          ['Bereit für den Buchhaltungsexport', 'Freigabe per Klick ✓', 'mint'],
        ],
        h: 'Schluss mit dem Abtippen von Rechnungen & Verwaltungskram',
        p: 'Heute: Lieferantenrechnungen abtippen, Freigaben per E-Mail hinterherlaufen und Fehler zu spät bemerken. Mit Akemis: Rechnungen werden automatisch gelesen, mit Bestellungen abgeglichen und warten auf die Freigabe per Klick.',
      },
    ],
    procKicker: 'So funktioniert’s · 5 einfache Schritte',
    procH2: 'Von Ihren heutigen Tabellen zum fertigen Werkzeug – ohne Rätselraten.',
    procP:
      'Klicken Sie auf einen Schritt, um zu sehen, was wir übernehmen, wie wenig Zeit Ihr Team braucht und was Sie in jeder Phase erhalten.',
    procHint: 'Klicken Sie auf einen Schritt, um zu sehen, wie wir zusammenarbeiten',
    lblStep: 'Schritt',
    lblPrev: '← Zurück',
    lblNext: 'Nächster Schritt →',
    lblAkemisDoes: 'Was Akemis übernimmt',
    lblClientDoes: 'Zeitaufwand Ihres Teams',
    lblDeliverable: 'Was Sie erhalten',
    lblGuarantee: 'Unser Versprechen',
    steps: [
      {
        num: '01', short: 'Ihre Dateien', duration: 'Tag 1–2',
        title: 'Ihre aktuellen Dateien & Werkzeuge ansehen',
        tags: ['Excel-Dateien', 'Lieferanten-PDFs', 'E-Mails', 'Aktuelle Programme'],
        summary: 'Wir starten mit dem, was Ihr Team heute tatsächlich nutzt – wichtige Tabellen, Lieferanten-Preislisten, E-Mails und bestehende Programme –, damit wir Ihren echten Arbeitsablauf verstehen.',
        akemisDoes: 'Ihre Dateien sichten, aufzeichnen, wie Informationen heute fließen, und den saubersten Weg zur Vereinfachung planen.',
        clientDoes: 'Ein paar Beispieldateien oder Screenshots teilen (auf Wunsch nach Unterzeichnung einer Vertraulichkeitsvereinbarung).',
        deliverable: 'Klare, visuelle Übersicht Ihres Ablaufs & Vereinfachungsplan',
        guarantee: 'Keinerlei Störung Ihres Tagesgeschäfts während der Planung.',
      },
      {
        num: '02', short: 'Ihre Regeln', duration: 'Tag 3–4',
        title: 'Ihre Regeln in einem 2-stündigen Termin festhalten',
        tags: ['Preisregeln', 'Freigaben', 'Zugriffsrechte', 'Festpreis'],
        summary: 'In verständlicher Sprache klären wir Ihre Preisformeln, Ausnahmen, wer was sehen darf und an welcher Stelle Ihr Team auf „Freigeben“ klicken möchte.',
        akemisDoes: 'Die Bildschirme entwerfen, jede Geschäftsregel dokumentieren und Ihnen einen garantierten Festpreis nennen.',
        clientDoes: 'Ein konzentrierter 2-stündiger Termin mit 1 oder 2 Personen, die die Arbeit am besten kennen.',
        deliverable: 'Einfacher Bildschirmplan + garantierter Festpreis & Zeitplan',
        guarantee: 'Keine Überraschungen: klarer Umfang und Festpreis, bevor wir bauen.',
      },
      {
        num: '03', short: 'Vorschau', duration: 'Tag 5–10',
        title: 'Eine echte Vorschau mit Ihren eigenen Dateien testen',
        tags: ['Klickbares Werkzeug', 'Ihre echten Dateien', 'Quellen sichtbar', 'Tag 10'],
        summary: 'Innerhalb von 10 Arbeitstagen öffnen Sie online eine echte, klickbare Vorschau mit Ihren eigenen Beispieldateien – Sie probieren selbst aus, statt Folien zu lesen.',
        akemisDoes: 'Die funktionierenden Bildschirme zusammensetzen und die Automatisierung mit Ihren Beispieldateien verbinden.',
        clientDoes: '45 Minuten lang 3 bis 5 echte Fälle ausprobieren und uns sagen, was angepasst werden soll.',
        deliverable: 'Klickbare Online-Vorschau bis Tag 10',
        guarantee: 'Sie beurteilen das echte Werkzeug an Ihrer echten Arbeit, bevor es weitergeht.',
      },
      {
        num: '04', short: 'Teamtest', duration: 'Woche 3–4',
        title: 'Mit Ihrem Team verfeinern & Sicherheit festzurren',
        tags: ['Praxistest', 'Freigabe per Klick', 'Verlauf aller Aktionen', 'Sicherheit'],
        summary: 'Wir schleifen das Werkzeug anhand echter Rückmeldungen Ihres Teams, prüfen die Genauigkeit, richten Rollenrechte ein, damit jeder nur seinen Bereich sieht, und protokollieren jede Aktion.',
        akemisDoes: 'Bildschirme benutzerfreundlich anpassen, Berechnungen prüfen, Berechtigungen einrichten und Sicherheitsprüfungen durchführen.',
        clientDoes: 'Einen kurzen Pilotbetrieb mit Ihren Schlüsselpersonen durchführen und freigeben, sobald alles mühelos läuft.',
        deliverable: 'Vollständig getestetes, von Ihrem Team freigegebenes Werkzeug',
        guarantee: 'Nichts Wichtiges wird ohne menschliche Freigabe gesendet, geändert oder bezahlt.',
      },
      {
        num: '05', short: 'Start', duration: 'Woche 5–6',
        title: 'Live gehen – die Software gehört Ihnen',
        tags: ['Ihr Hosting', 'Volles Eigentum', '0 € / weiterer Nutzer', 'Team-Schulung'],
        summary: 'Wir starten Ihr Werkzeug in der Region Ihrer Wahl, verbinden es bei Bedarf mit Ihrer Buchhaltung oder bestehender Software, schulen Ihr Team und übergeben das volle Eigentum.',
        akemisDoes: 'Reibungsloser Start, Einführung fürs Team, verständliche Bedienungsanleitung und Übergabe des vollen Eigentums.',
        clientDoes: 'Ihr Team nutzt es täglich – die Software ist jetzt ein dauerhafter Vermögenswert Ihres Unternehmens.',
        deliverable: 'Werkzeug im täglichen Einsatz + 100 % Eigentum (keine Gebühren pro Mitarbeiter)',
        guarantee: 'Keine wiederkehrenden Lizenzkosten pro Nutzer, und Sie sind nie an uns gebunden.',
      },
    ],
    roiKicker: 'Software-Ersparnis-Rechner',
    roiH2: 'Sehen Sie, was Sie in 3 Jahren sparen könnten.',
    roiP: 'Stellen Sie Ihre Teamgröße und Ihre heutigen monatlichen Software-Abokosten pro Person ein und vergleichen Sie mit einem eigenen Akemis-Werkzeug.',
    roiUsers: 'Personen im Team',
    roiSeat: 'Aktuelle monatliche Softwarekosten / Person',
    roiHours: 'Eingesparte Stunden Routinearbeit / Woche',
    roiBarSaas: 'Aktuelle Monats-Abos (3 Jahre)',
    roiBarAk: 'Ihre eigene Akemis-Software (Entwicklung + Hosting über 3 Jahre)',
    roiNetLabel: 'Geschätzte Ersparnis über 3 Jahre (nur Abos)',
    roiPaybackLabel: 'Geschätzte Amortisation',
    roiNewHireLabel: 'Kosten pro Neueinstellung',
    roiNewHireVal: '0 € / Monat',
    roiCta: 'Meine kostenlose Ersparnis- & Zeitplanschätzung →',
    roiUnits: { users: 'Personen', month: '/ Mon.', week: 'Std. / Wo.', months: 'Monate', timeRoi: 'Gewonnene Zeit', viaAi: 'In zurückgewonnenen Stunden' },
    roiNotePrefix: 'Dazu ca. ',
    roiNoteSuffix: ' Stunden pro Jahr, die Ihr Team durch weniger manuelle Routinearbeit zurückgewinnt.',
    cmpKicker: 'Einfacher Vergleich',
    cmpH2: 'Akemis vs. Monats-Abos vs. klassische IT-Agenturen.',
    cmpHeaders: ['Was Ihnen wichtig ist', 'Akemis (maßgeschneidert & Ihr Eigentum)', 'Standard-Abos', 'Klassische IT-Agentur'],
    cmpRows: [
      ['Eine funktionierende Version mit Ihren echten Dateien sehen', '✓ 7 bis 10 Arbeitstage', 'Sofort, aber starr', '6 bis 12 Wochen'],
      ['Bereit für den täglichen Einsatz im Team', '✓ 3 bis 6 Wochen', 'Endlose Excel-Umwege', '4 bis 9 Monate'],
      ['Eingebaute Automatisierung für Ihre Dokumente', '✓ Maßgeschneidert, nachvollziehbar, von Menschen freigegeben', 'Teure Standard-Zusatzmodule', 'Langsame, teure Sonderentwicklung'],
      ['Was passiert, wenn sich Ihr Team verdoppelt', '✓ Gleiche feste Kosten (0 € / weitere Person)', 'Monatsrechnung verdoppelt sich dauerhaft', 'Hohe Support-Pauschalen'],
      ['Wem Software & Daten gehören', '✓ 100 % Ihnen · Gehostet, wo Sie wollen', '0 % (für immer gemietet)', 'Oft vertraglich gebunden'],
    ],
    ledgerKicker: 'Wir nutzen, was wir bauen · Akemis Ledger',
    ledgerH3: 'Wir führen unser eigenes internationales Unternehmen mit unserer eigenen Software.',
    ledgerPBold: 'Akemis Ledger',
    ledgerPRest: ' übernimmt jeden Tag unsere Rechnungsstellung in mehreren Währungen, den Bankabgleich und die Zahlungen an Freelancer. Weil wir uns selbst auf unsere Werkzeuge verlassen, achten wir genau auf das Wesentliche: Einfachheit, Genauigkeit und volle Gelassenheit.',
    indepKicker: 'Eigener Service · Unabhängige Berater',
    indepH3: 'Sie arbeiten als unabhängiger Berater?',
    indepP: 'Verwaltungsunterstützung für unabhängige Berater und der Zugang zu Akemis Ledger haben einen eigenen Kontaktweg.',
    indepCta: 'Den Service für Unabhängige kontaktieren →',
    faqKicker: 'Häufige Fragen',
    faqH2: 'Klare Antworten vor dem Start.',
    faqP: 'Alles, was Sie wissen müssen – ganz ohne technisches Vorwissen.',
    faqs: [
      ['Müssen wir KI verstehen oder eine IT-Abteilung haben, um mit Ihnen zu arbeiten?', 'Überhaupt nicht. Wir übernehmen 100 % der Technik und erklären alles in verständlicher Geschäftssprache. Sie zeigen uns einfach, wie Ihr Team heute arbeitet (Tabellen, PDFs oder bestehende Programme), und wir machen daraus eine einfache Anwendung, die jeder vom ersten Tag an nutzen kann.'],
      ['Wie viel Zeit muss mein Team investieren?', 'Sehr wenig: ein konzentrierter 2-stündiger Termin in Woche 1, um Ihre Regeln festzuhalten, danach zwei 45-minütige Termine, um die Vorschau von Tag 10 zu testen und den Start freizugeben.'],
      ['Sind unsere Unternehmensdaten sicher – und werden sie je mit öffentlicher KI geteilt?', 'Ihre Daten bleiben streng vertraulich und werden nie zum Training öffentlicher KI verwendet. Sie können sogar unseren Standardmodus wählen, in dem keinerlei Live-Daten mit KI in Berührung kommen – oder alles auf Ihren eigenen Servern betreiben.'],
      ['Gehört uns die Software wirklich – ohne monatliche Gebühren pro Mitarbeiter?', 'Ja. Nach der Übergabe gehören Software und Daten zu 100 % Ihnen. Ob 10 oder 200 Mitarbeitende: Sie zahlen 0 € pro weiterem Nutzer und sind nie an einen Anbieter gebunden.'],
    ],
    contactKicker: 'Kostenloses 30-Minuten-Gespräch · Antwort innerhalb von 24 Stunden',
    contactH2: 'Erzählen Sie uns, was Ihr Team ausbremst.',
    contactP: 'Teilen Sie eine unübersichtliche Excel-Datei, eine langsame manuelle Aufgabe oder ein Monats-Abo, das Sie ersetzen möchten. Ein Senior-Partner bereitet einen klaren Plan ohne Fachjargon vor (Zeitplan, Budget und erwartete Ersparnis) – für ein kostenloses 30-Minuten-Gespräch.',
    commits: [
      'Direktes Gespräch mit einem Senior-Partner – kein Verkaufsskript, kein Technik-Jargon',
      'Klarer Zeitplan, feste Budgetspanne und Ersparnisschätzung ab dem ersten Gespräch',
      'Vertraulichkeitsvereinbarung (NDA) auf Wunsch unterschrieben, bevor Sie Dateien teilen',
    ],
    directEmail: 'Direkte E-Mail:',
    formTopicLbl: 'Was würde Ihrem Team am meisten helfen?',
    formTopics: ['Angebote / Excel automatisieren', 'Monats-Abos ersetzen', 'Rechnungen & Verwaltung automatisieren', 'Unabhängige / Ledger'],
    formName: 'Vollständiger Name *',
    formEmail: 'Geschäftliche E-Mail *',
    formCompany: 'Unternehmen',
    formHorizon: 'Wann möchten Sie starten?',
    formHorizons: ['Sofort (< 1 Monat)', 'Dieses Quartal (1–3 Monate)', 'Erst einmal informieren / Ersparnis abschätzen'],
    formMsg: 'Was bremst Ihr Team heute aus? *',
    formMsgPh: 'z. B. Unser Vertrieb braucht 3 Stunden pro Angebot, um Excel-Tabellen und Lieferanten-PDFs abzugleichen...',
    formSubmit: 'Kostenloses 30-Min.-Gespräch anfragen →',
    formSending: 'Wird gesendet…',
    formSuccess: 'Vielen Dank! Wir haben Ihre Nachricht erhalten und antworten innerhalb von 24 Geschäftsstunden.',
    formFallbackMail: 'Oder direkt in Ihrem E-Mail-Programm öffnen →',
    footerCopy: '© 2026 Akemis Limited · International · Maßgeschneiderte Business-Software seit 2003',
    chatLauncher: 'Mein Projekt einschätzen',
    chatBadge: 'Akemis Projekt-Assistent',
    chatTitle: 'Projekteinschätzung in 30 Sekunden',
    chatNotice: 'Privat & vertraulich. Ihre Angaben gehen nur an Akemis, wenn Sie sie absenden.',
    chatWelcome: 'Hallo! In 30 Sekunden schätze ich Zeitplan und Ersparnis für ein einfaches, maßgeschneidertes Werkzeug für Ihr Team – ganz ohne Technikwissen. Was kostet Sie heute zu viel Zeit?',
    chatQuick: [
      { id: 'devis', label: 'Angebote erstellen / unübersichtliches Excel' },
      { id: 'saas', label: 'Teure Abos ersetzen' },
      { id: 'finance', label: 'Rechnungen & Abtippen in der Verwaltung' },
      { id: 'custom', label: 'Ein eigenes Werkzeug für unser Team' },
    ],
    chatAskSize: 'Verstanden. Wie viele Personen in Ihrem Team würden es ungefähr nutzen?',
    chatSizes: ['5–15 Personen', '15–50 Personen', '50+ Personen'],
    chatPlaceholder: 'Oder beschreiben Sie es in eigenen Worten...',
    chatSend: 'Senden',
    chatPrefillBtn: 'Diese Zusammenfassung ins Kontaktformular übernehmen ↓',
    chatReset: 'Neu beginnen',
    chatReplyTpl: {
      header: 'Vorgeschlagener Akemis-Plan',
      line1: 'Tag 10: eine echte Vorschau mit Ihren eigenen Beispieldateien testen',
      line2: 'Woche 3–6: mit Ihrem Team fertigstellen, bestehende Werkzeuge anbinden & starten',
      line3: 'Laufende Gebühren: 0 € pro Mitarbeiter und Monat – die Software gehört Ihnen',
      cta: 'Klicken Sie unten, um Ihre Anfrage für ein kostenloses 30-Minuten-Gespräch vorauszufüllen.',
    },
  },

  'zh-Hans': {
    metaTitle: 'Akemis — 数周内交付的定制企业软件 · 面向全球',
    metaDesc:
      '自 2003 年起，Akemis 在 3 至 6 周内为成长型企业打造简单易用的定制软件，替代杂乱的 Excel 表格和按人头按月收费的软件订阅。10 天内即可用您自己的文件试用第一个可用版本。',
    ogLocale: 'zh_CN',
    brandSub: '国际服务 · 始于 2003',
    navApps: '我们解决的问题',
    navProcess: '合作流程',
    navRoi: '节省测算',
    navCompare: '对比',
    navFaq: '常见问题',
    navCta: '预约免费沟通 →',
    eyebrow: '定制企业软件 · 自 2003 年起服务全球企业',
    heroH1Prefix: '按照您公司',
    heroH1Em: '真实的工作方式',
    heroH1Suffix: '打造的软件，数周即可上线。',
    heroSub:
      '别再靠脆弱的 Excel 表格管理公司，也别再每月为不合用的软件付费。我们为您打造简单、量身定制、完全归您所有的业务工具，用智能自动化处理重复性工作，同时让您的团队始终掌控全局。',
    ctaPrimary: '10 天内用您的文件看到可用版本 →',
    ctaSecondary: '合作流程（简单 5 步）',
    coords: '成立于 2003 年 · 香港总部 · 服务全球企业',
    hcTitle: '工作流程示例',
    hcBadge: '始终由您的团队审批',
    hcTabs: { devis: '更快出报价', saas: '更低的软件账单', finance: '发票与行政' },
    scenarios: {
      devis: [
        { t: '供应商 PDF 和邮件', s: '不再花 3 小时翻找产品目录和价格表', b: '几秒读完' },
        { t: '自动计算价格与利润', s: '严格套用您的规则，并显示每个价格的来源', b: '零公式错误' },
        { t: '团队审核后发送', s: '可直接发给客户的报价单，未经一键审批绝不发出', b: '每个价格有来源' },
      ],
      saas: [
        { t: '完全贴合您的流程', s: '不用每周五导出到 Excel 来弥补僵化的软件', b: '3–6 周' },
        { t: '不按员工按月收费', s: '团队从 10 人扩展到 200+ 人，账单也不会翻倍', b: '新增用户 €0' },
        { t: '软件完全归您所有', s: '部署在您选择的地区，绝不被供应商绑定', b: '100% 归您' },
      ],
      finance: [
        { t: '发票自动读取', s: '无需手动重新录入供应商账单、币种或金额', b: '零重复录入' },
        { t: '付款前发现错误', s: '重复发票、税额错误和价格不符都会提前标记', b: '安心无忧' },
        { t: '主管一键审批', s: '干净导出到您的会计软件，决定权始终在您', b: '可直接入账' },
      ],
    },
    metrics: [
      { v: '始于 2003', l: '23 年以上为全球企业打造可靠软件' },
      { v: '7–10 天', l: '用您自己的真实文件测试第一个可用版本' },
      { v: '3–6 周', l: '全员日常可用，经过测试，安全可靠' },
      { v: '€0 / 用户', l: '软件归您所有，没有按员工按月收取的费用' },
    ],
    casesKicker: '是否似曾相识？',
    casesH2: '软件围绕您的团队设计，而不是让团队迁就软件。',
    casesP:
      '我们不会让员工去迁就通用软件，或在表格之间来回复制粘贴，而是针对真正拖慢您的那部分工作，打造简单好用的工具。',
    cases: [
      {
        bars: [
          ['供应商价格表 · 140 页', '几秒读完', 'blue'],
          ['客户报价 #418 · 42 行', '利润已核对 ✓', 'mint'],
          ['每行都链接到来源价格', '一键核实', 'blue'],
        ],
        h: '每个价格都有来源的报价单',
        p: '现在：花几个小时核对供应商 PDF 和 Excel 价格表。使用 Akemis：放入客户需求，几分钟内就得到一份利润已核实、可供审核的报价单，发送前始终由您的团队审批。',
      },
      {
        bars: [
          ['取消按人头的月费（35 人）', '新增用户 €0', 'mint'],
          ['一个围绕您流程打造的工具', '100% 归您', 'blue'],
          ['自动提醒与摘要', '内置', 'mint'],
        ],
        h: '不再为月度订阅多花冤枉钱',
        p: '现在：每月为 3、4 个不同的工具付费，最后大家还是导出到 Excel。使用 Akemis：一个为您公司打造的清晰、快速的网页工具。不妨用下方的节省测算，代入您自己的数字试试。',
      },
      {
        bars: [
          ['收到 38 张供应商发票', '自动读取', 'blue'],
          ['提前发现 1 处价格不符', '已标记待审核', 'amber'],
          ['可导出至会计系统', '一键审批 ✓', 'mint'],
        ],
        h: '告别手动录入发票和行政琐事',
        p: '现在：重新录入供应商账单、靠邮件催审批、发现账单错误为时已晚。使用 Akemis：发票自动读取、与订单核对，并排队等待主管一键审批。',
      },
    ],
    procKicker: '合作流程 · 简单 5 步',
    procH2: '从您现在的表格到成品工具，每一步都清清楚楚。',
    procP:
      '点击下方任一步骤，了解我们负责什么、您的团队只需投入多少时间，以及每个阶段您会得到什么。',
    procHint: '点击任一步骤，了解我们如何合作',
    lblStep: '步骤',
    lblPrev: '← 上一步',
    lblNext: '下一步 →',
    lblAkemisDoes: 'Akemis 负责',
    lblClientDoes: '您的团队投入',
    lblDeliverable: '您将得到',
    lblGuarantee: '我们的承诺',
    steps: [
      {
        num: '01', short: '您的文件', duration: '第 1–2 天',
        title: '了解您现有的文件和日常工具',
        tags: ['Excel 文件', '供应商 PDF', '邮件', '现有工具'],
        summary: '我们从您的团队今天真正在用的东西入手：关键表格、供应商价格表、邮件和现有软件，以了解您真实的工作流程。',
        akemisDoes: '查看您的文件，梳理信息目前如何流转，并规划最简洁的简化方案。',
        clientDoes: '分享几份示例文件或截图（如有需要，可先签署保密协议）。',
        deliverable: '清晰的工作流程图和简化方案',
        guarantee: '规划期间完全不影响您的日常运营。',
      },
      {
        num: '02', short: '您的规则', duration: '第 3–4 天',
        title: '用一次 2 小时会议确认您的规则',
        tags: ['定价规则', '审批', '员工权限', '固定报价'],
        summary: '我们用通俗的语言确认您的定价公式、例外规则、谁可以看到什么，以及团队希望在哪一步点击“批准”。',
        akemisDoes: '设计界面，记录每条业务规则，并给出有保障的固定价格。',
        clientDoes: '安排 1 到 2 位最熟悉业务的同事参加一次 2 小时的专题会议。',
        deliverable: '简明的界面方案 + 有保障的固定价格和时间表',
        guarantee: '没有意外：动工前范围清晰、价格固定。',
      },
      {
        num: '03', short: '试用版', duration: '第 5–10 天',
        title: '用您自己的文件测试真实可用的试用版',
        tags: ['可点击的工具', '您的真实文件', '来源清晰', '第 10 天'],
        summary: '10 个工作日内，您就能在线打开一个载入您示例文件、真实可点击的试用版，亲自上手体验，而不是看幻灯片。',
        akemisDoes: '搭建可用界面，并将智能自动化连接到您的示例文件。',
        clientDoes: '花 45 分钟试用 3 到 5 个真实案例，告诉我们需要调整什么。',
        deliverable: '第 10 天提供在线可点击试用版',
        guarantee: '先用真实工作检验真实工具，再决定是否继续。',
      },
      {
        num: '04', short: '团队试用', duration: '第 3–4 周',
        title: '与团队一起打磨，并落实安全措施',
        tags: ['真实试点', '一键审批', '操作记录', '安全'],
        summary: '我们根据团队的真实反馈打磨工具，复核准确性，设置角色权限让每个人只看到自己负责的部分，并记录每一次操作。',
        akemisDoes: '优化界面易用性，核验计算，设置用户权限，并进行安全检查。',
        clientDoes: '与核心员工进行一次短期试点，在一切顺手后确认通过。',
        deliverable: '经过全面测试并由团队确认的工具',
        guarantee: '任何重要内容未经人工批准，绝不会被发送、修改或付款。',
      },
      {
        num: '05', short: '上线', duration: '第 5–6 周',
        title: '正式上线，软件完全归您所有',
        tags: ['您的托管', '完整所有权', '新增用户 €0', '团队培训'],
        summary: '我们在您选择的地区上线工具，按需连接您的会计或现有软件，培训您的团队，并移交完整所有权。',
        akemisDoes: '平稳上线、团队培训、通俗易懂的使用指南，以及完整所有权移交。',
        clientDoes: '团队开始日常使用，这套软件从此成为您公司的长期资产。',
        deliverable: '日常可用的工具 + 100% 所有权（不按员工收费）',
        guarantee: '没有按人头的循环授权费，您也永远不会被我们绑定。',
      },
    ],
    roiKicker: '软件节省测算',
    roiH2: '看看 3 年内您能节省多少。',
    roiP: '调整团队人数和目前每人每月的软件订阅费用，与拥有自己的 Akemis 工具进行对比。',
    roiUsers: '团队人数',
    roiSeat: '目前每人每月软件支出',
    roiHours: '每周节省的重复工作小时数',
    roiBarSaas: '目前的月度订阅（3 年）',
    roiBarAk: '您自有的 Akemis 软件（3 年开发 + 托管）',
    roiNetLabel: '3 年预计节省（仅订阅费用）',
    roiPaybackLabel: '预计回本时间',
    roiNewHireLabel: '每位新员工成本',
    roiNewHireVal: '€0 / 月',
    roiCta: '获取免费的节省与时间估算 →',
    roiUnits: { users: '人', month: '/ 月', week: '小时 / 周', months: '个月', timeRoi: '节省的时间', viaAi: '以收回的工时计' },
    roiNotePrefix: '另外，每年约 ',
    roiNoteSuffix: ' 小时从重复的手工劳动中解放出来，还给您的团队。',
    cmpKicker: '简单对比',
    cmpH2: 'Akemis、月度订阅与传统 IT 外包公司对比。',
    cmpHeaders: ['您关心的问题', 'Akemis（定制且归您所有）', '现成订阅软件', '传统 IT 外包公司'],
    cmpRows: [
      ['用您的真实文件看到可用版本', '✓ 7 至 10 个工作日', '立即可用，但很僵化', '6 至 12 周'],
      ['团队可日常使用', '✓ 3 至 6 周', '没完没了的 Excel 变通', '4 至 9 个月'],
      ['针对您文件的内置自动化', '✓ 量身定制、清晰透明、人工审批', '昂贵的通用附加功能', '缓慢且昂贵的定制开发'],
      ['团队规模翻倍时', '✓ 固定成本不变（每新增一人 €0）', '月度账单永久翻倍', '高昂的维护合约'],
      ['软件和数据归谁所有', '✓ 100% 归您 · 部署在您选择的地方', '0%（永远在租用）', '常被合同绑定'],
    ],
    ledgerKicker: '我们自己也在用 · Akemis Ledger',
    ledgerH3: '我们用自己打造的软件经营自己的国际公司。',
    ledgerPBold: 'Akemis Ledger',
    ledgerPRest: ' 每天处理我们自己的多币种开票、银行对账和外包人员付款。依靠自己的工具，让我们始终专注于最重要的事：简单、准确、让人完全放心。',
    indepKicker: '专属服务 · 独立顾问',
    indepH3: '您是独立顾问吗？',
    indepP: '面向独立顾问的行政支持和 Akemis Ledger 使用权限，有专门的联系渠道。',
    indepCta: '联系独立顾问服务 →',
    faqKicker: '常见问题',
    faqH2: '开始之前，坦诚作答。',
    faqP: '您需要了解的一切，无需任何技术背景。',
    faqs: [
      ['与你们合作，我们需要懂 AI 或拥有 IT 团队吗？', '完全不需要。我们负责 100% 的技术工作，并用通俗的业务语言解释一切。您只需向我们展示团队现在的工作方式（表格、PDF 或现有工具），我们就会把它变成一个人人第一天就能上手的简单应用。'],
      ['我的团队需要投入多少时间？', '很少：第 1 周一次 2 小时的会议确认规则，之后两次 45 分钟的会议，分别用于测试第 10 天的试用版和批准上线。'],
      ['我们的公司数据安全吗？会被分享给公共 AI 吗？', '您的数据严格保密，绝不会用于训练公共 AI。您甚至可以选择我们的标准模式，让任何实时数据都不经过 AI，或者把一切都部署在您自己的私有服务器上。'],
      ['软件真的归我们所有，而且不按员工按月收费吗？', '是的。交付后，软件和数据 100% 归您所有。无论您有 10 名还是 200 名员工，每新增一位用户都是 €0，也绝不会被供应商绑定。'],
    ],
    contactKicker: '免费 30 分钟咨询 · 24 小时内回复',
    contactH2: '告诉我们是什么在拖慢您的团队。',
    contactP: '分享一个杂乱的 Excel 文件、一项缓慢的手工任务，或一个您想替换的月度软件订阅。资深合伙人会为一次免费的 30 分钟通话准备一份清晰、通俗的方案（时间表、预算和预期节省）。',
    commits: [
      '与资深合伙人直接对话，没有销售话术，也没有技术术语',
      '首次通话即提供清晰的时间表、固定预算区间和节省估算',
      '如有需要，在您分享任何文件之前先签署保密协议（NDA）',
    ],
    directEmail: '直接邮件：',
    formTopicLbl: '什么对您的团队最有帮助？',
    formTopics: ['报价 / Excel 自动化', '替换月度订阅', '发票与行政自动化', '独立顾问 / Ledger'],
    formName: '姓名 *',
    formEmail: '工作邮箱 *',
    formCompany: '公司',
    formHorizon: '您希望何时开始？',
    formHorizons: ['尽快（< 1 个月）', '本季度（1–3 个月）', '先了解一下 / 估算节省'],
    formMsg: '告诉我们目前是什么在拖慢您的团队 *',
    formMsgPh: '例如：我们的销售团队每份报价要花 3 小时核对 Excel 表格和供应商 PDF……',
    formSubmit: '预约免费 30 分钟通话 →',
    formSending: '发送中…',
    formSuccess: '谢谢！我们已收到您的留言，将在 24 个工作小时内回复。',
    formFallbackMail: '或直接在邮件应用中打开 →',
    footerCopy: '© 2026 Akemis Limited · 国际服务 · 自 2003 年起专注定制企业软件',
    chatLauncher: '估算我的项目',
    chatBadge: 'Akemis 项目助手',
    chatTitle: '30 秒项目估算',
    chatNotice: '私密保密。只有在您选择提交时，您的信息才会发送给 Akemis。',
    chatWelcome: '您好！只需 30 秒，我就能为您估算一个围绕团队打造的简单定制工具所需的时间和可节省的费用，无需任何技术知识。目前哪项工作最耗时间？',
    chatQuick: [
      { id: 'devis', label: '做报价 / 杂乱的 Excel' },
      { id: 'saas', label: '替换昂贵的订阅' },
      { id: 'finance', label: '发票与行政重复录入' },
      { id: 'custom', label: '为团队定制一个工具' },
    ],
    chatAskSize: '明白了。大约有多少人会使用它？',
    chatSizes: ['5–15 人', '15–50 人', '50 人以上'],
    chatPlaceholder: '或者用您自己的话告诉我们……',
    chatSend: '发送',
    chatPrefillBtn: '将此摘要复制到联系表单 ↓',
    chatReset: '重新开始',
    chatReplyTpl: {
      header: '建议的 Akemis 方案',
      line1: '第 10 天：测试载入您示例文件的真实试用版',
      line2: '第 3–6 周：与团队一起完善，连接现有工具并上线',
      line3: '后续费用：每位员工每月 €0，软件完全归您所有',
      cta: '点击下方，即可预填免费 30 分钟通话的联系申请。',
    },
  },

  'zh-Hant': {
    metaTitle: 'Akemis — 數週內交付的客製企業軟體 · 面向全球',
    metaDesc:
      '自 2003 年起，Akemis 在 3 至 6 週內為成長型企業打造簡單易用的客製軟體，替代雜亂的 Excel 表格和按人頭按月收費的軟體訂閱。10 天內即可用您自己的檔案試用第一個可用版本。',
    ogLocale: 'zh_HK',
    brandSub: '國際服務 · 始於 2003',
    navApps: '我們解決的問題',
    navProcess: '合作流程',
    navRoi: '節省測算',
    navCompare: '對比',
    navFaq: '常見問題',
    navCta: '預約免費溝通 →',
    eyebrow: '客製企業軟體 · 自 2003 年起服務全球企業',
    heroH1Prefix: '按照您公司',
    heroH1Em: '真實的工作方式',
    heroH1Suffix: '打造的軟體，數週即可上線。',
    heroSub:
      '別再靠脆弱的 Excel 表格管理公司，也別再每月為不合用的軟體付費。我們為您打造簡單、量身打造、完全歸您所有的業務工具，用智慧自動化處理重複性工作，同時讓您的團隊始終掌控全局。',
    ctaPrimary: '10 天內用您的檔案看到可用版本 →',
    ctaSecondary: '合作流程（簡單 5 步）',
    coords: '成立於 2003 年 · 香港總部 · 服務全球企業',
    hcTitle: '工作流程範例',
    hcBadge: '始終由您的團隊審批',
    hcTabs: { devis: '更快出報價', saas: '更低的軟體帳單', finance: '發票與行政' },
    scenarios: {
      devis: [
        { t: '供應商 PDF 和郵件', s: '不再花 3 小時翻找產品目錄和價格表', b: '幾秒讀完' },
        { t: '自動計算價格與利潤', s: '嚴格套用您的規則，並顯示每個價格的來源', b: '零公式錯誤' },
        { t: '團隊審核後發送', s: '可直接發給客戶的報價單，未經一鍵審批絕不發出', b: '每個價格有來源' },
      ],
      saas: [
        { t: '完全貼合您的流程', s: '不用每週五匯出到 Excel 來彌補僵化的軟體', b: '3–6 週' },
        { t: '不按員工按月收費', s: '團隊從 10 人擴展到 200+ 人，帳單也不會翻倍', b: '新增使用者 €0' },
        { t: '軟體完全歸您所有', s: '部署在您選擇的地區，絕不被供應商綁定', b: '100% 歸您' },
      ],
      finance: [
        { t: '發票自動讀取', s: '無需手動重新錄入供應商帳單、幣種或金額', b: '零重複錄入' },
        { t: '付款前發現錯誤', s: '重複發票、稅額錯誤和價格不符都會提前標記', b: '安心無憂' },
        { t: '主管一鍵審批', s: '完整匯出到您的會計軟體，決定權始終在您', b: '可直接入帳' },
      ],
    },
    metrics: [
      { v: '始於 2003', l: '23 年以上為全球企業打造可靠軟體' },
      { v: '7–10 天', l: '用您自己的真實檔案測試第一個可用版本' },
      { v: '3–6 週', l: '全員日常可用，經過測試，安全可靠' },
      { v: '€0 / 使用者', l: '軟體歸您所有，沒有按員工按月收取的費用' },
    ],
    casesKicker: '是否似曾相識？',
    casesH2: '軟體圍繞您的團隊設計，而不是讓團隊遷就軟體。',
    casesP:
      '我們不會讓員工去遷就通用軟體，或在表格之間來回複製貼上，而是針對真正拖慢您的那部分工作，打造簡單好用的工具。',
    cases: [
      {
        bars: [
          ['供應商價格表 · 140 頁', '幾秒讀完', 'blue'],
          ['客戶報價 #418 · 42 行', '利潤已核對 ✓', 'mint'],
          ['每行都連結到來源價格', '一鍵核實', 'blue'],
        ],
        h: '每個價格都有來源的報價單',
        p: '現在：花幾個小時核對供應商 PDF 和 Excel 價格表。使用 Akemis：放入客戶需求，幾分鐘內就得到一份利潤已核實、可供審核的報價單，發送前始終由您的團隊審批。',
      },
      {
        bars: [
          ['取消按人頭的月費（35 人）', '新增使用者 €0', 'mint'],
          ['一個圍繞您流程打造的工具', '100% 歸您', 'blue'],
          ['自動提醒與摘要', '內建', 'mint'],
        ],
        h: '不再為月度訂閱多花冤枉錢',
        p: '現在：每月為 3、4 個不同的工具付費，最後大家還是匯出到 Excel。使用 Akemis：一個為您公司打造的清晰、快速的網頁工具。不妨用下方的節省試算，代入您自己的數字試試。',
      },
      {
        bars: [
          ['收到 38 張供應商發票', '自動讀取', 'blue'],
          ['提前發現 1 處價格不符', '已標記待審核', 'amber'],
          ['可匯出至會計系統', '一鍵審批 ✓', 'mint'],
        ],
        h: '告別手動錄入發票和行政瑣事',
        p: '現在：重新錄入供應商帳單、靠郵件催審批、發現帳單錯誤為時已晚。使用 Akemis：發票自動讀取、與訂單核對，並排隊等待主管一鍵審批。',
      },
    ],
    procKicker: '合作流程 · 簡單 5 步',
    procH2: '從您現在的表格到成品工具，每一步都清清楚楚。',
    procP:
      '點選下方任一步驟，瞭解我們負責什麼、您的團隊只需投入多少時間，以及每個階段您會得到什麼。',
    procHint: '點選任一步驟，瞭解我們如何合作',
    lblStep: '步驟',
    lblPrev: '← 上一步',
    lblNext: '下一步 →',
    lblAkemisDoes: 'Akemis 負責',
    lblClientDoes: '您的團隊投入',
    lblDeliverable: '您將得到',
    lblGuarantee: '我們的承諾',
    steps: [
      {
        num: '01', short: '您的檔案', duration: '第 1–2 天',
        title: '瞭解您現有的檔案和日常工具',
        tags: ['Excel 檔案', '供應商 PDF', '郵件', '現有工具'],
        summary: '我們從您的團隊今天真正在用的東西入手：關鍵表格、供應商價格表、郵件和現有軟體，以瞭解您真實的工作流程。',
        akemisDoes: '檢視您的檔案，梳理資訊目前如何流轉，並規劃最簡潔的簡化方案。',
        clientDoes: '分享幾份示例檔案或截圖（如有需要，可先簽署保密協議）。',
        deliverable: '清晰的工作流程圖和簡化方案',
        guarantee: '規劃期間完全不影響您的日常營運。',
      },
      {
        num: '02', short: '您的規則', duration: '第 3–4 天',
        title: '用一次 2 小時會議確認您的規則',
        tags: ['定價規則', '審批', '員工權限', '固定報價'],
        summary: '我們用通俗的語言確認您的定價公式、例外規則、誰可以看到什麼，以及團隊希望在哪一步點選「批准」。',
        akemisDoes: '設計介面，記錄每條業務規則，並給出有保障的固定價格。',
        clientDoes: '安排 1 到 2 位最熟悉業務的同事參加一次 2 小時的專題會議。',
        deliverable: '簡明的介面方案 + 有保障的固定價格和時間表',
        guarantee: '沒有意外：動工前範圍清晰、價格固定。',
      },
      {
        num: '03', short: '試用版', duration: '第 5–10 天',
        title: '用您自己的檔案測試真實可用的試用版',
        tags: ['可點選的工具', '您的真實檔案', '來源清晰', '第 10 天'],
        summary: '10 個工作日內，您就能線上開啟一個載入您示例檔案、真實可點選的試用版，親自上手體驗，而不是看簡報。',
        akemisDoes: '搭建可用介面，並將智慧自動化連接到您的示例檔案。',
        clientDoes: '花 45 分鐘試用 3 到 5 個真實案例，告訴我們需要調整什麼。',
        deliverable: '第 10 天提供線上可點選試用版',
        guarantee: '先用真實工作檢驗真實工具，再決定是否繼續。',
      },
      {
        num: '04', short: '團隊試用', duration: '第 3–4 週',
        title: '與團隊一起打磨，並落實安全措施',
        tags: ['真實試點', '一鍵審批', '操作記錄', '安全'],
        summary: '我們根據團隊的真實反饋打磨工具，複核準確性，設定角色權限讓每個人只看到自己負責的部分，並記錄每一次操作。',
        akemisDoes: '改善介面易用性，核驗計算，設定使用者權限，並進行安全檢查。',
        clientDoes: '與核心員工進行一次短期試點，在一切順手後確認通過。',
        deliverable: '經過全面測試並由團隊確認的工具',
        guarantee: '任何重要內容未經人工批准，絕不會被髮送、修改或付款。',
      },
      {
        num: '05', short: '上線', duration: '第 5–6 週',
        title: '正式上線，軟體完全歸您所有',
        tags: ['您的託管', '完整所有權', '新增使用者 €0', '團隊培訓'],
        summary: '我們在您選擇的地區上線工具，按需連接您的會計或現有軟體，培訓您的團隊，並移交完整所有權。',
        akemisDoes: '平穩上線、團隊培訓、通俗易懂的使用指南，以及完整所有權移交。',
        clientDoes: '團隊開始日常使用，這套軟體從此成為您公司的長期資產。',
        deliverable: '日常可用的工具 + 100% 所有權（不按員工收費）',
        guarantee: '沒有按人頭的迴圈授權費，您也永遠不會被我們綁定。',
      },
    ],
    roiKicker: '軟體節省測算',
    roiH2: '看看 3 年內您能節省多少。',
    roiP: '調整團隊人數和目前每人每月的軟體訂閱費用，與擁有自己的 Akemis 工具進行對比。',
    roiUsers: '團隊人數',
    roiSeat: '目前每人每月軟體支出',
    roiHours: '每週節省的重複工作小時數',
    roiBarSaas: '目前的月度訂閱（3 年）',
    roiBarAk: '您自有的 Akemis 軟體（3 年開發 + 託管）',
    roiNetLabel: '3 年預計節省（僅訂閱費用）',
    roiPaybackLabel: '預計回本時間',
    roiNewHireLabel: '每位新員工成本',
    roiNewHireVal: '€0 / 月',
    roiCta: '獲取免費的節省與時間估算 →',
    roiUnits: { users: '人', month: '/ 月', week: '小時 / 週', months: '個月', timeRoi: '節省的時間', viaAi: '以收回的工時計' },
    roiNotePrefix: '另外，每年約 ',
    roiNoteSuffix: ' 小時從重複的手工勞動中解放出來，還給您的團隊。',
    cmpKicker: '簡單對比',
    cmpH2: 'Akemis、月度訂閱與傳統 IT 外包公司對比。',
    cmpHeaders: ['您關心的問題', 'Akemis（客製且歸您所有）', '現成訂閱軟體', '傳統 IT 外包公司'],
    cmpRows: [
      ['用您的真實檔案看到可用版本', '✓ 7 至 10 個工作日', '立即可用，但很僵化', '6 至 12 週'],
      ['團隊可日常使用', '✓ 3 至 6 週', '沒完沒了的 Excel 變通', '4 至 9 個月'],
      ['針對您檔案的內建自動化', '✓ 量身打造、清晰透明、人工審批', '昂貴的通用附加功能', '緩慢且昂貴的客製開發'],
      ['團隊規模翻倍時', '✓ 固定成本不變（每新增一人 €0）', '月度帳單永久翻倍', '高昂的維護合約'],
      ['軟體和資料歸誰所有', '✓ 100% 歸您 · 部署在您選擇的地方', '0%（永遠在租用）', '常被合同綁定'],
    ],
    ledgerKicker: '我們自己也在用 · Akemis Ledger',
    ledgerH3: '我們用自己打造的軟體經營自己的國際公司。',
    ledgerPBold: 'Akemis Ledger',
    ledgerPRest: ' 每天處理我們自己的多幣種開票、銀行對帳和外包人員付款。依靠自己的工具，讓我們始終專注於最重要的事：簡單、準確、讓人完全放心。',
    indepKicker: '專屬服務 · 獨立顧問',
    indepH3: '您是獨立顧問嗎？',
    indepP: '面向獨立顧問的行政支援和 Akemis Ledger 使用權限，有專門的聯絡管道。',
    indepCta: '聯絡獨立顧問服務 →',
    faqKicker: '常見問題',
    faqH2: '開始之前，坦誠作答。',
    faqP: '您需要了解的一切，無需任何技術背景。',
    faqs: [
      ['與你們合作，我們需要懂 AI 或擁有 IT 團隊嗎？', '完全不需要。我們負責 100% 的技術工作，並用通俗的業務語言解釋一切。您只需向我們展示團隊現在的工作方式（表格、PDF 或現有工具），我們就會把它變成一個人人第一天就能上手的簡單應用。'],
      ['我的團隊需要投入多少時間？', '很少：第 1 週一次 2 小時的會議確認規則，之後兩次 45 分鐘的會議，分別用於測試第 10 天的試用版和批准上線。'],
      ['我們的公司資料安全嗎？會被分享給公共 AI 嗎？', '您的資料嚴格保密，絕不會用於訓練公共 AI。您甚至可以選擇我們的標準模式，讓任何即時資料都不經過 AI，或者把一切都部署在您自己的私有伺服器上。'],
      ['軟體真的歸我們所有，而且不按員工按月收費嗎？', '是的。交付後，軟體和資料 100% 歸您所有。無論您有 10 名還是 200 名員工，每新增一位使用者都是 €0，也絕不會被供應商綁定。'],
    ],
    contactKicker: '免費 30 分鐘諮詢 · 24 小時內回覆',
    contactH2: '告訴我們是什麼在拖慢您的團隊。',
    contactP: '分享一個雜亂的 Excel 檔案、一項緩慢的手工任務，或一個您想替換的月度軟體訂閱。資深合夥人會為一次免費的 30 分鐘通話準備一份清晰、通俗的方案（時間表、預算和預期節省）。',
    commits: [
      '與資深合夥人直接對話，沒有銷售話術，也沒有技術術語',
      '首次通話即提供清晰的時間表、固定預算區間和節省估算',
      '如有需要，在您分享任何檔案之前先簽署保密協議（NDA）',
    ],
    directEmail: '直接郵件：',
    formTopicLbl: '什麼對您的團隊最有幫助？',
    formTopics: ['報價 / Excel 自動化', '替換月度訂閱', '發票與行政自動化', '獨立顧問 / Ledger'],
    formName: '姓名 *',
    formEmail: '工作信箱 *',
    formCompany: '公司',
    formHorizon: '您希望何時開始？',
    formHorizons: ['儘快（< 1 個月）', '本季（1–3 個月）', '先了解一下 / 估算節省'],
    formMsg: '告訴我們目前是什麼在拖慢您的團隊 *',
    formMsgPh: '例如：我們的銷售團隊每份報價要花 3 小時核對 Excel 表格和供應商 PDF……',
    formSubmit: '預約免費 30 分鐘通話 →',
    formSending: '傳送中…',
    formSuccess: '謝謝！我們已收到您的留言，將在 24 個工作小時內回覆。',
    formFallbackMail: '或直接在郵件應用中開啟 →',
    footerCopy: '© 2026 Akemis Limited · 國際服務 · 自 2003 年起專注客製企業軟體',
    chatLauncher: '估算我的專案',
    chatBadge: 'Akemis 專案助手',
    chatTitle: '30 秒專案估算',
    chatNotice: '私密保密。只有在您選擇提交時，您的資訊才會傳送給 Akemis。',
    chatWelcome: '您好！只需 30 秒，我就能為您估算一個圍繞團隊打造的簡單客製工具所需的時間和可節省的費用，無需任何技術知識。目前哪項工作最耗時間？',
    chatQuick: [
      { id: 'devis', label: '做報價 / 雜亂的 Excel' },
      { id: 'saas', label: '替換昂貴的訂閱' },
      { id: 'finance', label: '發票與行政重複錄入' },
      { id: 'custom', label: '為團隊客製一個工具' },
    ],
    chatAskSize: '明白了。大約有多少人會使用它？',
    chatSizes: ['5–15 人', '15–50 人', '50 人以上'],
    chatPlaceholder: '或者用您自己的話告訴我們……',
    chatSend: '傳送',
    chatPrefillBtn: '將此摘要複製到聯絡表單 ↓',
    chatReset: '重新開始',
    chatReplyTpl: {
      header: '建議的 Akemis 方案',
      line1: '第 10 天：測試載入您示例檔案的真實試用版',
      line2: '第 3–6 週：與團隊一起完善，連接現有工具並上線',
      line3: '後續費用：每位員工每月 €0，軟體完全歸您所有',
      cta: '點選下方，即可預填免費 30 分鐘通話的聯絡申請。',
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
    toggleBtn: 'Download / email my 1-page Savings Summary (PDF) →',
    hint: 'Enter your work email to open a print-ready 1-page summary you can share with your partners.',
    emailPh: 'Work email *',
    companyPh: 'Company (optional)',
    submitBtn: 'Create my 1-page Savings Summary',
    doneMsg: 'Ready! Your 1-page summary has been generated and shared with our team.',
    printBtn: 'Open / Print 1-page PDF ↗',
    bookingBtn: 'Book a free 30-min call now →',
    bookingShort: 'Book a call ↗',
    bookingDirectTitle: 'Prefer to talk directly?',
    bookingDirectSub: 'Pick a live slot on our calendar — instant confirmation and video link.',
    docTitle: 'Akemis — 3-Year Software Savings Summary',
  },
  fr: {
    toggleBtn: 'Télécharger / recevoir ma synthèse d’économies 1 page (PDF) →',
    hint: 'Indiquez votre email pro pour ouvrir votre synthèse 1 page prête à partager avec vos associés.',
    emailPh: 'Email professionnel *',
    companyPh: 'Entreprise (optionnel)',
    submitBtn: 'Créer ma synthèse 1 page',
    doneMsg: 'Prêt ! Votre synthèse a été générée et transmise à notre équipe.',
    printBtn: 'Ouvrir / Imprimer le PDF 1 page ↗',
    bookingBtn: 'Réserver mon appel offert de 30 min →',
    bookingShort: 'Prendre RDV ↗',
    bookingDirectTitle: 'Préférez-vous échanger directement ?',
    bookingDirectSub: 'Choisissez un créneau en direct sur notre agenda — confirmation et lien visio immédiats.',
    docTitle: 'Akemis — Synthèse d’économies logicielles (3 ans)',
  },
  es: {
    toggleBtn: 'Descargar / recibir mi resumen de ahorro de 1 página (PDF) →',
    hint: 'Indique su correo profesional para abrir un resumen de 1 página listo para imprimir y compartir con sus socios.',
    emailPh: 'Correo profesional *',
    companyPh: 'Empresa (opcional)',
    submitBtn: 'Crear mi resumen de ahorro de 1 página',
    doneMsg: '¡Listo! Su resumen de 1 página se ha generado y compartido con nuestro equipo.',
    printBtn: 'Abrir / imprimir el PDF de 1 página ↗',
    bookingBtn: 'Reservar ahora mi llamada gratuita de 30 min →',
    bookingShort: 'Reservar llamada ↗',
    bookingDirectTitle: '¿Prefiere hablar directamente?',
    bookingDirectSub: 'Elija un horario en nuestro calendario: confirmación y enlace de videollamada al instante.',
    docTitle: 'Akemis — Resumen de ahorro en software a 3 años',
  },
  de: {
    toggleBtn: 'Meine 1-seitige Ersparnis-Übersicht herunterladen / zusenden (PDF) →',
    hint: 'Geben Sie Ihre geschäftliche E-Mail ein, um eine druckfertige 1-seitige Übersicht zu öffnen, die Sie mit Ihren Partnern teilen können.',
    emailPh: 'Geschäftliche E-Mail *',
    companyPh: 'Unternehmen (optional)',
    submitBtn: 'Meine 1-seitige Ersparnis-Übersicht erstellen',
    doneMsg: 'Fertig! Ihre 1-seitige Übersicht wurde erstellt und mit unserem Team geteilt.',
    printBtn: '1-seitiges PDF öffnen / drucken ↗',
    bookingBtn: 'Jetzt kostenloses 30-Min.-Gespräch buchen →',
    bookingShort: 'Gespräch buchen ↗',
    bookingDirectTitle: 'Lieber direkt sprechen?',
    bookingDirectSub: 'Wählen Sie einen freien Termin in unserem Kalender – sofortige Bestätigung & Video-Link.',
    docTitle: 'Akemis — Software-Ersparnis über 3 Jahre',
  },
  'zh-Hans': {
    toggleBtn: '下载 / 发送我的 1 页节省摘要（PDF）→',
    hint: '输入工作邮箱，即可打开一份可打印的 1 页摘要，方便与合伙人分享。',
    emailPh: '工作邮箱 *',
    companyPh: '公司名称（选填）',
    submitBtn: '生成我的 1 页节省摘要',
    doneMsg: '已完成！您的 1 页摘要已生成，并已同步给我们的团队。',
    printBtn: '打开 / 打印 1 页 PDF ↗',
    bookingBtn: '立即预约免费 30 分钟通话 →',
    bookingShort: '预约通话 ↗',
    bookingDirectTitle: '更想直接沟通？',
    bookingDirectSub: '在我们的日历中直接选择时段，即时确认并附视频会议链接。',
    docTitle: 'Akemis — 3 年软件节省摘要',
  },
  'zh-Hant': {
    toggleBtn: '下載 / 寄送我的 1 頁節省摘要（PDF）→',
    hint: '輸入工作信箱，即可開啟一份可列印的 1 頁摘要，方便與合夥人分享。',
    emailPh: '工作信箱 *',
    companyPh: '公司名稱（選填）',
    submitBtn: '產生我的 1 頁節省摘要',
    doneMsg: '已完成！您的 1 頁摘要已產生，並已同步給我們的團隊。',
    printBtn: '開啟 / 列印 1 頁 PDF ↗',
    bookingBtn: '立即預約免費 30 分鐘通話 →',
    bookingShort: '預約通話 ↗',
    bookingDirectTitle: '更想直接溝通？',
    bookingDirectSub: '在我們的行事曆中直接選擇時段，即時確認並附視訊會議連結。',
    docTitle: 'Akemis — 3 年軟體節省摘要',
  },
}
