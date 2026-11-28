import type { V4Locale } from './v4-i18n'

export const VERTICAL_SLUGS = [
  'saas-replacement',
  'ai-quoting',
  'finance-ai-workflows',
] as const

export type VerticalSlug = (typeof VERTICAL_SLUGS)[number]

export function isVerticalSlug(val: string): val is VerticalSlug {
  return (VERTICAL_SLUGS as readonly string[]).includes(val)
}

export interface VerticalCopy {
  metaTitle: string
  metaDesc: string
  eyebrow: string
  h1: string
  sub: string
  ctaPrimary: string
  ctaSecondary: string
  metrics: Array<{ value: string; label: string }>
  beforeTitle: string
  beforePoints: string[]
  afterTitle: string
  afterPoints: string[]
  caseKicker: string
  caseTitle: string
  caseBody: string
  caseStats: Array<{ value: string; label: string }>
  deliverablesTitle: string
  deliverables: Array<{ step: string; title: string; desc: string }>
  faqs: Array<[string, string]>
  formTopic: string
  formTitle: string
  formSub: string
  formPlaceholder: string
  cardCta: string
}

export interface VerticalChrome {
  backHome: string
  navSolutions: string
  navProof: string
  navRoi: string
  navContact: string
  otherSolutions: string
  exploreBtn: string
}

export const VERTICAL_CHROME: Record<V4Locale, VerticalChrome> = {
  en: {
    backHome: '← All solutions',
    navSolutions: 'Before / After',
    navProof: 'Case study',
    navRoi: '36-month ROI',
    navContact: 'Request a 10-day prototype →',
    otherSolutions: 'Explore other Akemis solutions',
    exploreBtn: 'Read breakdown & case study →',
  },
  fr: {
    backHome: '← Toutes les solutions',
    navSolutions: 'Avant / Après',
    navProof: 'Cas client',
    navRoi: 'Calculateur ROI',
    navContact: 'Lancer un prototype J+10 →',
    otherSolutions: 'Découvrir nos autres solutions',
    exploreBtn: "Voir l'étude de cas & le détail →",
  },
  es: {
    backHome: '← Todas las soluciones',
    navSolutions: 'Antes / Después',
    navProof: 'Caso real',
    navRoi: 'Calculadora ROI',
    navContact: 'Prototipo en 10 días →',
    otherSolutions: 'Otras soluciones de Akemis',
    exploreBtn: 'Ver caso real y arquitectura →',
  },
  de: {
    backHome: '← Alle Lösungen',
    navSolutions: 'Vorher / Nachher',
    navProof: 'Praxisbeispiel',
    navRoi: '36-Monats-ROI',
    navContact: '10-Tage-Prototyp anfragen →',
    otherSolutions: 'Weitere Akemis-Lösungen',
    exploreBtn: 'Details & Praxisbeispiel ansehen →',
  },
  'zh-Hans': {
    backHome: '← 返回全部方案',
    navSolutions: '前后对比',
    navProof: '真实案例',
    navRoi: '36 个月 ROI',
    navContact: '启动 10 天原型 →',
    otherSolutions: '查看其他 Akemis 解决方案',
    exploreBtn: '查看方案详情与案例 →',
  },
  'zh-Hant': {
    backHome: '← 返回全部方案',
    navSolutions: '前後對比',
    navProof: '真實案例',
    navRoi: '36 個月 ROI',
    navContact: '啟動 10 天原型 →',
    otherSolutions: '查看其他 Akemis 解決方案',
    exploreBtn: '查看方案詳情與案例 →',
  },
}

export const VERTICAL_COPY: Record<VerticalSlug, Record<V4Locale, VerticalCopy>> = {
  'saas-replacement': {
    en: {
      metaTitle: 'Replace Expensive Per-Seat SaaS with Owned Custom Software | Akemis',
      metaDesc:
        'Stop paying €3,000–€15,000/month in rigid per-user SaaS licenses. Akemis builds your owned web application with supervised AI agents in 3–6 weeks, 100% code ownership, €0/seat.',
      eyebrow: 'SaaS Replacement · 100% Code Ownership · €0 / Extra Seat',
      h1: 'Replace stacked per-seat SaaS subscriptions with fast software you actually own.',
      sub: 'When your team crosses 20–150 people, rigid CRMs, ops suites, and add-on fees turn into a permanent tax—while your staff still runs critical rules in spreadsheets. We build your exact proprietary app in 3–6 weeks.',
      ctaPrimary: 'Scope my SaaS replacement →',
      ctaSecondary: 'Run 36-month ROI calculator',
      metrics: [
        { value: '6–14 mo', label: 'Typical payback vs. per-seat SaaS' },
        { value: '€0 / seat', label: 'Scale from 15 to 250+ users at fixed cost' },
        { value: '10 days', label: 'Live clickable prototype on your real data' },
        { value: '100% IP', label: 'Full Git repository hosted in your cloud' },
      ],
      beforeTitle: 'Before: Stacked SaaS + Excel workarounds',
      beforePoints: [
        '€80–€200/user/month across CRM, quoting, ticketing, and BI add-ons—doubling every time you hire.',
        'Rigid screens that force teams back into fragile Excel sheets and manual copy-paste.',
        'Expensive generic "AI add-ons" billed per seat without deep access to your internal rules.',
        'Zero ownership: stop paying and you lose the system.',
      ],
      afterTitle: 'After: Your owned Akemis web application',
      afterPoints: [
        'One clean workspace designed strictly around your statuses, margins, approvals, and ERP.',
        'Zero per-seat fees—onboard every operator, sales rep, or partner at €0 extra license cost.',
        'Native supervised AI agents wired directly to your private database & documents (zero training).',
        '100% source code ownership deployed in your preferred cloud region worldwide.',
      ],
      caseKicker: 'Real production proof · Akemis Ledger',
      caseTitle: 'Built for ourselves first: multi-currency operations & invoicing with €0/seat.',
      caseBody:
        'Instead of paying recurring per-seat ERP and reconciliation fees across our international operations, we engineered Akemis Ledger: multi-currency client & contractor invoicing, automated bank feed sync, AI-assisted reconciliation with human sign-off, and full audit packs. We bring that exact modular foundation to every client replacement project.',
      caseStats: [
        { value: '€0 / mo', label: 'Per-seat licensing fees' },
        { value: '3–6 wks', label: 'Typical production rollout' },
        { value: '100%', label: 'Source code & database ownership' },
      ],
      deliverablesTitle: 'How we replace your SaaS without disrupting daily operations',
      deliverables: [
        { step: 'Days 1–4', title: 'Audit & Data Blueprint', desc: 'Map current SaaS tables, export schemas, and eliminate paid features your team never uses.' },
        { step: 'Day 10', title: 'Real-Data Prototype', desc: 'Test your actual workflows in a live web app populated with your real sample data.' },
        { step: 'Weeks 3–6', title: 'Parallel Run & Cutover', desc: 'Migrate historical data cleanly, train users, switch over safely, and cancel redundant licenses.' },
      ],
      faqs: [
        ['How much does replacing a SaaS tool cost vs. keeping subscriptions?', 'For a 25–50 person team paying €90–€140/user/month across tools, cumulative 36-month SaaS spend often exceeds €100k–€220k. An owned Akemis app typically pays back in 6 to 14 months with flat cloud hosting thereafter.'],
        ['Can we keep our existing accounting or ERP system?', 'Yes. We replace the rigid operational layer where per-seat taxes and Excel workarounds hurt most, while keeping clean API/export bridges into your ERP or accounting software.'],
        ['What happens if we want to evolve the app internally later?', 'You receive 100% of the clean TypeScript/Next.js/PostgreSQL Git repository, documentation, and cloud deployment config—your own engineers or Akemis can extend it anytime with zero lock-in.'],
      ],
      formTopic: 'SaaS Replacement',
      formTitle: 'Get your custom 36-month SaaS replacement plan',
      formSub: 'Tell us which subscriptions or spreadsheets you want to replace and your team size. A senior architect prepares a concrete architecture + payback estimate within 24 business hours.',
      formPlaceholder: 'e.g., We have 40 users across HubSpot + Airtable + Excel costing ~€4,800/month...',
      cardCta: 'Explore SaaS replacement →',
    },
    fr: {
      metaTitle: 'Remplacer vos logiciels SaaS coûteux par une application propriétaire | Akemis',
      metaDesc:
        'Arrêtez de payer 3 000 € à 15 000 €/mois de licences par siège. Akemis développe votre application métier sur mesure avec agents IA en 3 à 6 semaines, 100 % propriété du code, 0 €/siège.',
      eyebrow: 'Remplacement SaaS · 100 % Propriété du code · 0 € / siège',
      h1: 'Remplacez vos abonnements SaaS par siège par un logiciel rapide qui vous appartient.',
      sub: "Dès 20 à 150 collaborateurs, l'empilement de CRM, outils métier et options par utilisateur devient une taxe permanente — tout en laissant vos vraies règles dans Excel. Nous livrons votre application propriétaire en 3 à 6 semaines.",
      ctaPrimary: 'Chiffrer mon remplacement SaaS →',
      ctaSecondary: 'Simulateur ROI 36 mois',
      metrics: [
        { value: '6–14 mois', label: 'Amortissement moyen face aux licences SaaS' },
        { value: '0 € / siège', label: 'De 15 à 250+ utilisateurs à coût fixe' },
        { value: '10 jours', label: 'Prototype cliquable sur vos vraies données' },
        { value: '100 % IP', label: 'Code Git complet hébergé dans votre cloud' },
      ],
      beforeTitle: 'Avant : SaaS empilés + contournements Excel',
      beforePoints: [
        '80 à 200 €/utilisateur/mois cumulés (CRM, devis, ops, BI) — facture doublée à chaque vague de recrutement.',
        'Écrans rigides obligeant vos équipes à maintenir des fichiers Excel parallèles.',
        'Options IA génériques facturées par siège sans vraie maîtrise de vos règles de marge.',
        "Aucune propriété : vous cessez de payer, vous perdez l'outil.",
      ],
      afterTitle: 'Après : Votre application propriétaire Akemis',
      afterPoints: [
        'Une interface claire épousant exactement vos statuts, marges, validations et ERP.',
        'Zéro licence par siège : ajoutez collaborateurs et partenaires sans surcoût mensuel.',
        'Agents IA supervisés natifs sur vos données privées (zéro entraînement, zéro rétention).',
        '100 % propriétaire du code source, hébergé dans la région cloud de votre choix.',
      ],
      caseKicker: "Preuve réelle en production · Akemis Ledger",
      caseTitle: 'Construit pour nous-mêmes d’abord : opérations & facturation multi-devises à 0 €/siège.',
      caseBody:
        "Plutôt que d'empiler des licences ERP et outils de rapprochement facturés par siège pour nos opérations internationales, nous avons conçu Akemis Ledger : facturation multi-devises, synchronisation bancaire automatisée, rapprochement assisté par IA sous validation humaine et dossiers d'audit complets. Ce sont ces mêmes briques éprouvées que nous adaptons pour nos clients.",
      caseStats: [
        { value: '0 € / mois', label: 'De licence par utilisateur' },
        { value: '3–6 sem.', label: 'Mise en production complète' },
        { value: '100 %', label: 'Propriété code source & base' },
      ],
      deliverablesTitle: 'Comment nous remplaçons votre SaaS sans bloquer vos équipes',
      deliverables: [
        { step: 'Jours 1–4', title: 'Audit & Schéma de données', desc: 'Cartographie de vos tables SaaS actuelles et élimination des modules payés mais inutilisés.' },
        { step: 'Jour 10', title: 'Prototype sur données réelles', desc: 'Vos équipes testent le futur outil en ligne sur un échantillon réel avant tout basculement.' },
        { step: 'Semaines 3–6', title: 'Migration & Bascule douce', desc: 'Reprise propre de l’historique, prise en main équipe, puis résiliation des licences superflues.' },
      ],
      faqs: [
        ['Quel est le retour sur investissement réel ?', 'Pour une équipe de 25 à 50 personnes payant 90 à 140 €/siège/mois, la facture 36 mois dépasse souvent 100 000 € à 220 000 €. Une application propriétaire Akemis s’amortit généralement en 6 à 14 mois.'],
        ['Pouvons-nous conserver notre comptabilité ou ERP actuel ?', 'Oui. Nous remplaçons la couche opérationnelle coûteuse tout en gardant des passerelles propres (API / exports) vers votre comptabilité ou ERP.'],
        ['Pouvons-nous faire évoluer le code en interne ensuite ?', 'Oui : vous recevez 100 % du dépôt Git TypeScript/Next.js/PostgreSQL et sa documentation, sans aucune dépendance fournisseur.'],
      ],
      formTopic: 'Remplacement SaaS',
      formTitle: 'Obtenez votre plan de remplacement SaaS sur 36 mois',
      formSub: "Indiquez les outils ou tableurs à remplacer et la taille de votre équipe. Un architecte senior prépare un diagnostic chiffré (architecture + amortissement) sous 24h ouvrées.",
      formPlaceholder: 'Ex : 40 utilisateurs sur HubSpot + Airtable + Excel pour ~4 800 €/mois...',
      cardCta: 'Voir le remplacement SaaS →',
    },
    es: {
      metaTitle: 'Sustituir SaaS costosos por software propio a medida | Akemis',
      metaDesc:
        'Deje de pagar 3.000–15.000 €/mes en licencias por asiento. Akemis construye su aplicación web propia con agentes IA en 3–6 semanas, 100 % código propio, 0 €/usuario.',
      eyebrow: 'Sustitución SaaS · 100 % Propiedad del código · 0 € / asiento',
      h1: 'Sustituya suscripciones SaaS por usuario por software rápido que sí es suyo.',
      sub: 'A partir de 20–150 personas, las licencias por asiento se convierten en un impuesto permanente mientras su equipo sigue dependiendo de Excel. Entregamos su app propia en 3–6 semanas.',
      ctaPrimary: 'Evaluar mi sustitución SaaS →',
      ctaSecondary: 'Simulador ROI 36 meses',
      metrics: [
        { value: '6–14 meses', label: 'Amortización habitual frente a SaaS' },
        { value: '0 € / asiento', label: 'Escale de 15 a 250+ usuarios a coste fijo' },
        { value: '10 días', label: 'Prototipo funcional con datos reales' },
        { value: '100 % IP', label: 'Repositorio Git completo en su nube' },
      ],
      beforeTitle: 'Antes: Licencias SaaS + parches en Excel',
      beforePoints: [
        '80–200 €/usuario/mes acumulados entre CRM, presupuestos y BI.',
        'Pantallas rígidas que obligan a duplicar datos en hojas de cálculo.',
        'Extras de IA caros sin control real sobre sus márgenes.',
        'Cero propiedad: al dejar de pagar pierde el sistema.',
      ],
      afterTitle: 'Después: Su aplicación propia Akemis',
      afterPoints: [
        'Un único espacio diseñado alrededor de sus flujos y reglas de margen.',
        'Cero coste por asiento al incorporar nuevos miembros o socios.',
        'Agentes IA supervisados sobre sus datos privados sin entrenamiento externo.',
        '100 % propiedad del código en la región cloud que elija.',
      ],
      caseKicker: 'Prueba real · Akemis Ledger',
      caseTitle: 'Probado en nuestra propia operación: facturación y conciliación multidivisa a 0 €/asiento.',
      caseBody:
        'Construimos Akemis Ledger para gestionar nuestra propia facturación internacional, sincronización bancaria y conciliación asistida por IA con aprobación humana. Esa misma arquitectura modular acelera cada proyecto cliente.',
      caseStats: [
        { value: '0 € / mes', label: 'Coste por licencia adicional' },
        { value: '3–6 sem.', label: 'Salida a producción' },
        { value: '100 %', label: 'Propiedad intelectual' },
      ],
      deliverablesTitle: 'Migración sin interrumpir su operativa diaria',
      deliverables: [
        { step: 'Días 1–4', title: 'Auditoría y Modelo de Datos', desc: 'Mapeamos tablas SaaS y eliminamos funciones pagadas que nadie usa.' },
        { step: 'Día 10', title: 'Prototipo con Datos Reales', desc: 'Su equipo prueba la aplicación real con una muestra de sus datos.' },
        { step: 'Semanas 3–6', title: 'Migración y Corte Seguro', desc: 'Importación limpia del histórico, formación y cancelación de licencias sobrantes.' },
      ],
      faqs: [
        ['¿En cuánto tiempo se amortiza?', 'Equipos de 25–50 personas suelen ahorrar más de 100.000 € en 36 meses, amortizando la inversión en 6 a 14 meses.'],
        ['¿Podemos mantener nuestro ERP contable?', 'Sí, integramos APIs y exportaciones limpias con su sistema contable actual.'],
        ['¿El código es realmente nuestro?', '100 %. Entregamos el repositorio Git completo sin ningún vendor lock-in.'],
      ],
      formTopic: 'Sustitución de SaaS',
      formTitle: 'Solicite su plan de sustitución SaaS a 36 meses',
      formSub: 'Cuéntenos qué herramientas o hojas de cálculo quiere sustituir y cuántos usuarios son. Respuesta de un arquitecto senior en 24h laborables.',
      formPlaceholder: 'Ej.: 40 usuarios entre CRM + Airtable + Excel con ~4.800 €/mes...',
      cardCta: 'Ver sustitución SaaS →',
    },
    de: {
      metaTitle: 'Teure Pro-Platz-SaaS durch eigene Software ersetzen | Akemis',
      metaDesc:
        'Schluss mit 3.000–15.000 €/Monat an Nutzerlizenzen. Akemis entwickelt Ihre eigene Web-App mit überwachten KI-Agenten in 3–6 Wochen, 100 % Code-Eigentum, 0 €/Platz.',
      eyebrow: 'SaaS-Ablösung · 100 % Code-Eigentum · 0 € / Platz',
      h1: 'Ersetzen Sie teure Pro-Nutzer-SaaS durch schnelle Software, die Ihnen gehört.',
      sub: 'Ab 20–150 Mitarbeitern werden starre CRM- und Ops-Lizenzen zur Dauerbelastung — während kritische Regeln doch in Excel laufen. Wir liefern Ihre eigene App in 3–6 Wochen.',
      ctaPrimary: 'SaaS-Ablösung kalkulieren →',
      ctaSecondary: '36-Monats-ROI berechnen',
      metrics: [
        { value: '6–14 Mon.', label: 'Typische Amortisation ggü. SaaS' },
        { value: '0 € / Platz', label: 'Wachsen auf 250+ Nutzer zum Festpreis' },
        { value: '10 Tage', label: 'Klickbarer Prototyp mit Echtdaten' },
        { value: '100 % IP', label: 'Vollständiges Git-Repo in Ihrer Cloud' },
      ],
      beforeTitle: 'Vorher: SaaS-Stapel + Excel-Workarounds',
      beforePoints: [
        '80–200 €/Nutzer/Monat über CRM, Kalkulation & BI — doppelte Kosten bei Wachstum.',
        'Starre Masken erzwingen fehleranfällige parallele Excel-Listen.',
        'Teure generische KI-Add-ons ohne Kenntnis Ihrer Margenlogik.',
        'Kein Eigentum: Kündigen bedeutet Systemverlust.',
      ],
      afterTitle: 'Nachher: Ihre eigene Akemis-Anwendung',
      afterPoints: [
        'Maßgeschneiderte Oberfläche exakt für Ihre Prozesse, Freigaben und ERP-Schnittstellen.',
        '0 € pro zusätzlichem Mitarbeiter oder Partner.',
        'Native überwachte KI-Agenten auf Ihren privaten Daten (Zero-Retention).',
        '100 % Quellcode-Eigentum in Ihrer Wunsch-Cloud-Region.',
      ],
      caseKicker: 'Praxisbeweis · Akemis Ledger',
      caseTitle: 'Im eigenen Dauereinsatz: internationale Abrechnung & Abgleich für 0 €/Platz.',
      caseBody:
        'Mit Akemis Ledger betreiben wir unsere eigene Mehrwährungs-Fakturierung, Bank-Synchronisation und KI-gestützte Abstimmung mit menschlicher Freigabe. Dieselben bewährten Module beschleunigen jedes Kundenprojekt.',
      caseStats: [
        { value: '0 € / Mon.', label: 'Nutzerabhängige Lizenzgebühren' },
        { value: '3–6 Wo.', label: 'Produktivstart' },
        { value: '100 %', label: 'Code- & Dateneigentum' },
      ],
      deliverablesTitle: 'Sicherer Wechsel ohne Betriebsunterbrechung',
      deliverables: [
        { step: 'Tage 1–4', title: 'Audit & Datenmodell', desc: 'Analyse Ihrer SaaS-Datenstrukturen und Streichung ungenutzter Kostenblöcke.' },
        { step: 'Tag 10', title: 'Echtdaten-Prototyp', desc: 'Ihr Team testet die reale Web-App direkt mit eigenen Beispieldaten.' },
        { step: 'Wochen 3–6', title: 'Migration & Go-Live', desc: 'Saubere Datenübernahme, Team-Onboarding und Kündigung alter Abos.' },
      ],
      faqs: [
        ['Wann rechnet sich die Ablösung?', 'Bei 25–50 Nutzern und 90–140 €/Platz übersteigen 36-Monats-Kosten oft 100.000–220.000 €. Eine eigene Akemis-App amortisiert sich meist in 6–14 Monaten.'],
        ['Bleibt unser bestehendes ERP/Buchhaltungssystem erhalten?', 'Ja, wir binden bestehende ERP- und Buchhaltungssysteme sauber per API oder Export an.'],
        ['Gehört der Code wirklich uns?', 'Zu 100 % — inklusive Git-Repository, Dokumentation und Deployment-Konfiguration.'],
      ],
      formTopic: 'SaaS-Ablösung',
      formTitle: 'Individuellen 36-Monats-Ablöseplan anfragen',
      formSub: 'Nennen Sie Ihre aktuellen SaaS-Tools und Teamgröße. Ein Senior-Architekt liefert binnen 24 Werkstunden eine konkrete Einschätzung.',
      formPlaceholder: 'z. B. 40 Nutzer auf HubSpot + Airtable + Excel für ca. 4.800 €/Monat...',
      cardCta: 'SaaS-Ablösung ansehen →',
    },
    'zh-Hans': {
      metaTitle: '以自有定制软件替代昂贵的按席位 SaaS | Akemis',
      metaDesc:
        '告别每月 €3,000–€15,000 的按人头 SaaS 费用。Akemis 在 3–6 周内交付由可控 AI 智能体驱动的自有 Web 应用，100% 源码归属，零按席位收费。',
      eyebrow: 'SaaS 替代 · 100% 源代码所有权 · €0 / 新增席位',
      h1: '用真正属于您的高速专属软件，替代层层叠加的按席位 SaaS 订阅。',
      sub: '当团队达到 20–150 人时，僵化的 CRM、运营软件与附加费用成为沉重固定成本，而核心业务仍停留在 Excel 中。我们在 3–6 周内交付完全贴合您流程的自有应用。',
      ctaPrimary: '评估我的 SaaS 替代方案 →',
      ctaSecondary: '测算 36 个月 ROI',
      metrics: [
        { value: '6–14 个月', label: '对比按席位 SaaS 的常见回本周期' },
        { value: '€0 / 席位', label: '15 人扩展至 250+ 人零增费' },
        { value: '10 天', label: '基于真实数据的可交互原型' },
        { value: '100% 源码', label: '完整 Git 代码库部署于自有云端' },
      ],
      beforeTitle: '过去：多套 SaaS 订阅 + Excel 补丁',
      beforePoints: [
        '每人每月 €80–€200 叠加支出，团队一扩张账单成倍上涨。',
        '僵化界面迫使员工在 Excel 中反复复制粘贴。',
        '通用 AI 附加模块昂贵且不理解企业真实利润规则。',
        '零所有权：停止续费即失去系统。',
      ],
      afterTitle: '现在：Akemis 专属自有 Web 应用',
      afterPoints: [
        '完全围绕您的业务状态、审批流与 ERP 打造的极速工作台。',
        '零按席位收费，随时纳入全员与合作伙伴。',
        '原生内置可控 AI 智能体，企业级零留存零训练。',
        '100% 源代码归属，部署在您指定的全球云区域。',
      ],
      caseKicker: '生产级自用实证 · Akemis Ledger',
      caseTitle: '我们自己的国际财务与运营系统：零席位费，AI 辅助对账。',
      caseBody:
        '我们打造了 Akemis Ledger 来运行自身多币种开票、银行流水同步与人工把关的 AI 对账。我们把这套经实战验证的模块化底座直接复用到每个客户的 SaaS 替代项目中。',
      caseStats: [
        { value: '€0 / 月', label: '按人头软件授权费' },
        { value: '3–6 周', label: '完整上线周期' },
        { value: '100%', label: '源码与数据归属' },
      ],
      deliverablesTitle: '平滑切换，不中断日常业务',
      deliverables: [
        { step: '第 1–4 天', title: '盘点与架构蓝图', desc: '梳理现有 SaaS 数据结构，剔除付费却无人使用的冗余功能。' },
        { step: '第 10 天', title: '真实数据原型', desc: '团队直接用真实样本体验新应用，验证效率后再全面推进。' },
        { step: '第 3–6 周', title: '迁移与正式上线', desc: '历史数据无损导入、团队培训并安全退订冗余 SaaS。' },
      ],
      faqs: [
        ['36 个月能节省多少？', '25–50 人团队三年 SaaS 支出常超 €100k–€220k，自有应用通常在 6 至 14 个月内回本。'],
        ['现有财务或 ERP 需要一起换掉吗？', '不需要。我们替换痛点最深的业务操作层，并通过 API 与现有财务/ERP 顺畅对接。'],
        ['后续我们自己能继续开发吗？', '完全可以。交付 100% TypeScript/Next.js/PostgreSQL 源码，零厂商锁定。'],
      ],
      formTopic: '替代昂贵 SaaS',
      formTitle: '获取您的 36 个月 SaaS 替代评估方案',
      formSub: '告诉我们您目前使用的订阅软件与团队人数，资深架构师将在 24 个工作小时内提供架构与回本测算。',
      formPlaceholder: '例如：40 名员工使用 CRM + Airtable + Excel，每月支出约 €4,800...',
      cardCta: '了解 SaaS 替代方案 →',
    },
    'zh-Hant': {
      metaTitle: '以自有客製軟體替代昂貴的按席位 SaaS | Akemis',
      metaDesc:
        '告別每月 €3,000–€15,000 的按人頭 SaaS 費用。Akemis 在 3–6 週內交付由可控 AI 智能體驅動的自有 Web 應用，100% 原始碼歸屬，零按席位收費。',
      eyebrow: 'SaaS 替代 · 100% 原始碼所有權 · €0 / 新增席位',
      h1: '用真正屬於您的高速專屬軟體，替代層層疊加的按席位 SaaS 訂閱。',
      sub: '當團隊達到 20–150 人時，僵化的 CRM、營運軟體與附加費用成為沉重固定成本，而核心規則仍停留在 Excel 中。我們在 3–6 週內交付完全貼合您流程的自有應用。',
      ctaPrimary: '評估我的 SaaS 替代方案 →',
      ctaSecondary: '試算 36 個月 ROI',
      metrics: [
        { value: '6–14 個月', label: '對比按席位 SaaS 的常見回本週期' },
        { value: '€0 / 席位', label: '15 人擴展至 250+ 人零增費' },
        { value: '10 天', label: '基於真實資料的可互動原型' },
        { value: '100% 源碼', label: '完整 Git 程式碼部署於自有雲端' },
      ],
      beforeTitle: '過去：多套 SaaS 訂閱 + Excel 補丁',
      beforePoints: [
        '每人每月 €80–€200 疊加支出，團隊一擴張帳單成倍上漲。',
        '僵化介面迫使員工在 Excel 中反覆複製貼上。',
        '通用 AI 附加模組昂貴且不理解企業真實利潤規則。',
        '零所有權：停止續費即失去系統。',
      ],
      afterTitle: '現在：Akemis 專屬自有 Web 應用',
      afterPoints: [
        '完全圍繞您的業務狀態、審批流與 ERP 打造的極速工作台。',
        '零按席位收費，隨時納入全員與合作夥伴。',
        '原生內建可控 AI 智能體，企業級零留存零訓練。',
        '100% 原始碼歸屬，部署在您指定的全球雲端區域。',
      ],
      caseKicker: '正式上線自用實證 · Akemis Ledger',
      caseTitle: '我們自己的國際財務與營運系統：零席位費，AI 輔助對帳。',
      caseBody:
        '我們打造了 Akemis Ledger 運行自身多幣別開票、銀行流水同步與人工把關的 AI 對帳，並將這套經實戰驗證的模組化底座直接應用於每個客戶的 SaaS 替代專案。',
      caseStats: [
        { value: '€0 / 月', label: '按人頭軟體授權費' },
        { value: '3–6 週', label: '完整上線週期' },
        { value: '100%', label: '原始碼與資料歸屬' },
      ],
      deliverablesTitle: '平滑切換，不中斷日常業務',
      deliverables: [
        { step: '第 1–4 天', title: '盤點與架構藍圖', desc: '梳理現有 SaaS 資料結構，剔除付費卻無人使用的冗餘功能。' },
        { step: '第 10 天', title: '真實資料原型', desc: '團隊直接用真實樣本體驗新應用，驗證成效後再全面推進。' },
        { step: '第 3–6 週', title: '遷移與正式上線', desc: '歷史資料無損匯入、團隊培訓並安全退訂冗餘 SaaS。' },
      ],
      faqs: [
        ['36 個月能節省多少？', '25–50 人團隊三年 SaaS 支出常超 €100k–€220k，自有應用通常在 6 至 14 個月內回本。'],
        ['現有財務或 ERP 需要一起換掉嗎？', '不需要。我們替換痛點最深的業務操作層，並透過 API 與現有系統順暢串接。'],
        ['後續我們自己能繼續開發嗎？', '完全可以。交付 100% TypeScript/Next.js/PostgreSQL 原始碼，零廠商鎖定。'],
      ],
      formTopic: '替代昂貴 SaaS',
      formTitle: '取得您的 36 個月 SaaS 替代評估方案',
      formSub: '告訴我們您目前使用的訂閱軟體與團隊人數，資深架構師將在 24 個工作小時內提供架構與回本試算。',
      formPlaceholder: '例如：40 名員工使用 CRM + Airtable + Excel，每月支出約 €4,800...',
      cardCta: '了解 SaaS 替代方案 →',
    },
  },

  'ai-quoting': {
    en: {
      metaTitle: 'Agentic AI Quoting & RFP Automation from Supplier PDFs & Excel | Akemis',
      metaDesc:
        'Draft accurate, margin-checked B2B quotes 5× faster. Akemis builds supervised AI quoting agents wired to your supplier PDF catalogs, Excel pricing rules, and ERP—with line-by-line citations.',
      eyebrow: 'Agentic Quoting & RFP Studio · Human-in-the-Loop · Line-by-Line Citations',
      h1: 'Turn messy RFQs, supplier PDFs, and pricing sheets into cited quotes 5× faster.',
      sub: 'Industrial distributors, manufacturers, and B2B trading teams lose hours—and deals—cross-checking 150-page catalogs and Excel margin tables. Our supervised AI agents draft complete quotes while your sales engineers keep final 1-click sign-off.',
      ctaPrimary: 'Test on 3 of your real RFQs →',
      ctaSecondary: 'Explore our 5-step process',
      metrics: [
        { value: '5× faster', label: 'RFQ-to-quote turnaround time' },
        { value: '100% cited', label: 'Every line links back to exact PDF page & price row' },
        { value: '0 hallucinations', label: 'Deterministic margin & currency calculation engine' },
        { value: '10 days', label: 'Live prototype running on your real catalogs' },
      ],
      beforeTitle: 'Before: Manual catalog hunting & margin errors',
      beforePoints: [
        '2–4 hours per complex quote searching PDF catalogs, old emails, and multiple Excel tabs.',
        'Slow response times lose competitive RFQs to faster bidders.',
        'Silent copy-paste mistakes on MOQ, FX rates, or supplier price updates erode gross margin.',
        'Pricing know-how trapped in the heads of 1–2 senior estimators.',
      ],
      afterTitle: 'After: Supervised Akemis Quoting Agents',
      afterPoints: [
        'Upload client RFQ (PDF, Excel, or email) → agent extracts every line item & technical spec automatically.',
        'Cross-checks supplier price lists, lead times, and historical quotes with clickable source citations.',
        'Deterministic math engine enforces your exact margin floors, FX rules, and discount tiers.',
        '1-click human approval exports a branded PDF quote and syncs straight into your ERP/CRM.',
      ],
      caseKicker: 'Architecture blueprint · Industrial & Trading Quoting',
      caseTitle: 'Why deterministic guardrails beat generic ChatGPT prompts.',
      caseBody:
        'LLMs excel at reading unstructured supplier PDFs and client specs—but should never guess prices or compute margins in free text. Akemis splits extraction (AI agent with mandatory page citations) from pricing math (deterministic code enforcing your margin and FX rules), flagging low-confidence matches for human review.',
      caseStats: [
        { value: '< 15 min', label: 'Complex multi-supplier quote prep' },
        { value: 'Day 10', label: 'Working prototype on your own PDFs' },
        { value: 'Zero', label: 'Training on your confidential pricing' },
      ],
      deliverablesTitle: 'From your current Excel + PDFs to production in 3–6 weeks',
      deliverables: [
        { step: 'Days 1–4', title: 'Catalog Indexing & Margin Rules', desc: 'Ingest sample supplier PDFs/CSVs and lock your exact cost, FX, and approval thresholds.' },
        { step: 'Day 10', title: 'Live Prototype on 3 Real RFQs', desc: 'Test your own real client inquiries and inspect line-by-line source citations.' },
        { step: 'Weeks 3–6', title: 'Branded PDF Export & ERP Sync', desc: 'Add RBAC approval rules, branded quote output, audit log, and deploy to your cloud.' },
      ],
      faqs: [
        ['How do you prevent AI hallucinations on pricing?', 'AI only extracts and matches specs—and must cite the exact supplier PDF page or table row. All totals, FX conversions, and margin checks run in deterministic code, and uncertain matches are highlighted for human approval.'],
        ['Will our supplier prices ever train public AI models?', 'Never. We deploy strictly with enterprise zero-retention / zero-training APIs or private cloud models in your chosen region.'],
        ['What file formats can the quoting agent read?', 'Multi-page supplier PDFs, scanned spec sheets, Excel/CSV price tables, Word RFQs, and forwarded emails.'],
      ],
      formTopic: 'Quoting / Excel Automation',
      formTitle: 'Run a 10-day quoting prototype on your real catalogs',
      formSub: 'Describe your RFQ sources (PDF catalogs, Excel sheets, ERP) and quote volume. NDA signed on request before sharing any sample.',
      formPlaceholder: 'e.g., We produce ~60 technical quotes/month combining 12 supplier PDFs and Excel margin tables...',
      cardCta: 'Explore AI quoting →',
    },
    fr: {
      metaTitle: 'Chiffrage & Devis IA Agentique depuis vos PDF fournisseurs et Excel | Akemis',
      metaDesc:
        'Préparez vos devis B2B sourcés et contrôlés en marge 5× plus vite. Akemis conçoit des agents IA supervisés branchés sur vos catalogues PDF, règles Excel et ERP.',
      eyebrow: 'Chiffrage & Devis Agentique · Contrôle humain · Sources citées ligne à ligne',
      h1: 'Transformez cahiers des charges, PDF fournisseurs et fichiers Excel en devis sourcés 5× plus vite.',
      sub: "Distributeurs industriels, fabricants et sociétés de négoce perdent des heures — et des affaires — à croiser des catalogues de 150 pages et des tableaux de marge. Nos agents IA préparent le chiffrage complet pendant que vos équipes gardent la validation finale en 1 clic.",
      ctaPrimary: 'Tester sur 3 de vos devis réels →',
      ctaSecondary: 'Voir notre méthode en 5 étapes',
      metrics: [
        { value: '5× plus vite', label: 'Délai de réponse aux appels d’offres' },
        { value: '100 % sourcé', label: 'Chaque ligne renvoie à la page PDF fournisseur exacte' },
        { value: '0 hallucination', label: 'Moteur de calcul déterministe pour marges & devises' },
        { value: '10 jours', label: 'Prototype live connecté à vos vrais catalogues' },
      ],
      beforeTitle: 'Avant : Recherche manuelle & erreurs de marge',
      beforePoints: [
        '2 à 4 heures par devis complexe à croiser PDF fournisseurs, anciens emails et onglets Excel.',
        'Des délais de réponse trop longs qui font perdre des consultations face à plus réactif.',
        'Erreurs silencieuses de copier-coller sur les tarifs, MOQ ou taux de change.',
        'Savoir-faire tarifaire dépendant de 1 ou 2 personnes clés.',
      ],
      afterTitle: 'Après : Agents de chiffrage supervisés Akemis',
      afterPoints: [
        'Déposez la demande client (PDF, Excel, email) → extraction automatique de chaque poste et spécification.',
        'Croisement instantané des tarifs fournisseurs, délais et historiques avec citations cliquables.',
        'Moteur déterministe appliquant strictement vos planchers de marge, devises et remises.',
        'Validation humaine en 1 clic → export devis PDF charté et synchronisation ERP/CRM.',
      ],
      caseKicker: 'Architecture éprouvée · Chiffrage Industriel & Négoce',
      caseTitle: 'Pourquoi les garde-fous déterministes surpassent un simple prompt IA.',
      caseBody:
        "Un LLM excelle pour lire des PDF hétérogènes, mais ne doit jamais inventer un prix ni calculer une marge en texte libre. Akemis sépare l'extraction (agent IA avec citation obligatoire de la page source) du calcul financier (code déterministe contrôlant vos marges et devises), en isolant chaque doute pour validation humaine.",
      caseStats: [
        { value: '< 15 min', label: 'Préparation d’un devis multi-fournisseurs' },
        { value: 'J+10', label: 'Prototype sur vos propres catalogues PDF' },
        { value: 'Zéro', label: 'Entraînement sur vos prix confidentiels' },
      ],
      deliverablesTitle: 'De vos Excel + PDF actuels à la production en 3–6 semaines',
      deliverables: [
        { step: 'Jours 1–4', title: 'Indexation & Règles de marge', desc: 'Import d’un échantillon de catalogues PDF/CSV et formalisation exacte de vos formules.' },
        { step: 'Jour 10', title: 'Prototype sur 3 devis réels', desc: 'Vos équipes testent 3 dossiers réels et vérifient chaque source citée ligne à ligne.' },
        { step: 'Semaines 3–6', title: 'Export PDF charté & ERP', desc: 'Permissions RBAC, piste d’audit complète, export devis client et déploiement dans votre cloud.' },
      ],
      faqs: [
        ['Comment éviter les hallucinations IA sur les prix ?', "L'IA extrait et associe uniquement avec citation obligatoire de la page source ; tous les calculs de prix, devises et marges sont exécutés par du code déterministe avec validation humaine."],
        ['Nos tarifs fournisseurs servent-ils à entraîner une IA ?', 'Jamais. Nous déployons sous contrats API zéro rétention et zéro entraînement dans votre région cloud.'],
        ['Quels formats de documents sont pris en charge ?', 'Catalogues PDF multi-pages, fiches techniques scannées, tarifs Excel/CSV, cahiers des charges Word et emails.'],
      ],
      formTopic: 'Devis / Automatisation Excel',
      formTitle: 'Lancez un prototype chiffrage en 10 jours sur vos vrais catalogues',
      formSub: 'Décrivez vos sources actuelles (PDF fournisseurs, Excel, ERP) et votre volume de devis. NDA signé sur demande avant tout partage.',
      formPlaceholder: 'Ex : Nous réalisons ~60 devis techniques/mois en croisant 12 catalogues PDF et nos tableaux Excel...',
      cardCta: 'Voir le chiffrage IA →',
    },
    es: {
      metaTitle: 'Presupuestos e Inteligencia Artificial Agéntica desde PDF y Excel | Akemis',
      metaDesc:
        'Prepare presupuestos B2B precisos y con márgenes verificados 5× más rápido. Agentes IA supervisados conectados a sus catálogos PDF, reglas Excel y ERP.',
      eyebrow: 'Presupuestos Agénticos · Control Humano · Citas Línea a Línea',
      h1: 'Convierta licitaciones, PDFs de proveedores y Excel en ofertas documentadas 5× más rápido.',
      sub: 'Distribuidores e industriales pierden horas cruzando catálogos extensos y hojas de margen. Nuestros agentes supervisados redactan el presupuesto completo mientras su equipo mantiene la aprobación final en 1 clic.',
      ctaPrimary: 'Probar con 3 ofertas reales →',
      ctaSecondary: 'Ver método en 5 pasos',
      metrics: [
        { value: '5× más rápido', label: 'Velocidad de respuesta a clientes' },
        { value: '100 % citado', label: 'Cada línea enlaza a la página PDF exacta' },
        { value: '0 alucinaciones', label: 'Cálculo determinista de costes y márgenes' },
        { value: '10 días', label: 'Prototipo vivo con sus catálogos reales' },
      ],
      beforeTitle: 'Antes: Búsqueda manual y errores de margen',
      beforePoints: [
        '2–4 horas por oferta buscando en catálogos PDF, correos y múltiples Excel.',
        'Respuestas lentas que hacen perder pedidos frente a competidores.',
        'Errores silenciosos en divisas, MOQ o tarifas actualizadas.',
        'Conocimiento concentrado en 1–2 personas clave.',
      ],
      afterTitle: 'Después: Agentes de presupuesto supervisados Akemis',
      afterPoints: [
        'Sube la solicitud del cliente → extracción automática de cada partida.',
        'Cruce en tiempo real de tarifas de proveedores con citas verificables.',
        'Motor determinista que protege sus márgenes y divisas.',
        'Aprobación humana en 1 clic con exportación PDF y sincronización ERP.',
      ],
      caseKicker: 'Arquitectura probada · Presupuestos Industriales',
      caseTitle: 'Por qué las reglas deterministas superan a un chat genérico.',
      caseBody:
        'Akemis separa la lectura documental (agente IA con citas obligatorias de página) del cálculo financiero (código determinista para márgenes y divisas), marcando cualquier duda para revisión humana.',
      caseStats: [
        { value: '< 15 min', label: 'Preparación de oferta compleja' },
        { value: 'Día 10', label: 'Prototipo con sus propios PDFs' },
        { value: 'Cero', label: 'Entrenamiento con sus tarifas' },
      ],
      deliverablesTitle: 'De sus Excel + PDF a producción en 3–6 semanas',
      deliverables: [
        { step: 'Días 1–4', title: 'Indexación y Reglas', desc: 'Carga de catálogos de muestra y formalización de fórmulas de margen.' },
        { step: 'Día 10', title: 'Prototipo en 3 Casos Reales', desc: 'Validación directa sobre solicitudes reales con citas verificables.' },
        { step: 'Semanas 3–6', title: 'PDF Corporativo y ERP', desc: 'Permisos RBAC, auditoría, exportación PDF y despliegue en su nube.' },
      ],
      faqs: [
        ['¿Cómo evitan alucinaciones en precios?', 'La IA solo extrae y cita la fuente exacta; todos los cálculos de precio y margen corren en código determinista con validación humana.'],
        ['¿Se usan nuestras tarifas para entrenar modelos?', 'Nunca. Solo APIs empresariales de cero retención y cero entrenamiento.'],
        ['¿Qué formatos soporta?', 'Catálogos PDF multipágina, Excel/CSV, Word y correos de solicitud.'],
      ],
      formTopic: 'Presupuestos / Excel',
      formTitle: 'Pruebe un prototipo de presupuestos en 10 días con sus catálogos',
      formSub: 'Cuéntenos sus fuentes actuales y volumen mensual de ofertas. Firmamos NDA bajo solicitud.',
      formPlaceholder: 'Ej.: Preparamos ~60 ofertas técnicas al mes cruzando 12 catálogos PDF y Excel...',
      cardCta: 'Ver presupuestos IA →',
    },
    de: {
      metaTitle: 'Agentische KI-Angebotskalkulation aus Lieferanten-PDFs & Excel | Akemis',
      metaDesc:
        'Erstellen Sie quellenbasierte, margen geprüfte B2B-Angebote 5× schneller. Überwachte KI-Agenten für PDF-Kataloge, Excel-Preisregeln und ERP.',
      eyebrow: 'Agentische Angebotskalkulation · Human-in-the-Loop · Quellenbelege',
      h1: 'Verwandeln Sie Ausschreibungen, Lieferanten-PDFs und Excel 5× schneller in geprüfte Angebote.',
      sub: 'Industrie- und Handelsunternehmen verlieren Stunden beim Abgleich langer Kataloge und Margentabellen. Unsere überwachten KI-Agenten erstellen den Entwurf, Ihr Team behält die 1-Klick-Freigabe.',
      ctaPrimary: 'An 3 echten Anfragen testen →',
      ctaSecondary: '5-Schritte-Methode ansehen',
      metrics: [
        { value: '5× schneller', label: 'Von der Anfrage zum Angebot' },
        { value: '100 % belegt', label: 'Jede Position verlinkt auf exakte PDF-Seite' },
        { value: '0 Halluzinationen', label: 'Deterministische Margen- & Währungslogik' },
        { value: '10 Tage', label: 'Live-Prototyp mit Ihren Katalogen' },
      ],
      beforeTitle: 'Vorher: Manuelle Katalogsuche & Margenrisiken',
      beforePoints: [
        '2–4 Stunden pro Angebot in PDF-Katalogen, E-Mails und Excel-Tabs.',
        'Langsame Antwortzeiten kosten Aufträge an schnellere Wettbewerber.',
        'Übersehene Preisänderungen, MOQs oder Wechselkurse schmälern die Marge.',
        'Kalkulationswissen steckt in den Köpfen weniger Experten.',
      ],
      afterTitle: 'Nachher: Überwachte Akemis Angebots-Agenten',
      afterPoints: [
        'Kunden-RFQ hochladen → automatische Extraktion aller Positionen & Spezifikationen.',
        'Echtzeit-Abgleich von Lieferantenpreisen mit klickbaren Quellenverweisen.',
        'Deterministische Rechenlogik schützt Ihre Zielmargen und Währungen.',
        '1-Klick-Freigabe mit PDF-Angebot und ERP-Synchronisation.',
      ],
      caseKicker: 'Architektur-Prinzip · Industrielle Kalkulation',
      caseTitle: 'Warum deterministische Leitplanken einfache KI-Prompts schlagen.',
      caseBody:
        'Akemis trennt strikt zwischen Dokumentenextraktion (KI-Agent mit verpflichtender Seitenangabe) und Preisberechnung (deterministischer Code für Margen & FX) — Unsicherheiten werden automatisch markiert.',
      caseStats: [
        { value: '< 15 Min.', label: 'Komplexe Angebotsvorbereitung' },
        { value: 'Tag 10', label: 'Prototyp auf Ihren eigenen PDFs' },
        { value: 'Null', label: 'Training auf Ihren Einkaufspreisen' },
      ],
      deliverablesTitle: 'Von Excel + PDF in 3–6 Wochen in den Produktivbetrieb',
      deliverables: [
        { step: 'Tage 1–4', title: 'Katalog-Index & Regeln', desc: 'Anbindung von Muster-PDFs/CSVs und Fixierung Ihrer Margenlogik.' },
        { step: 'Tag 10', title: 'Prototyp an 3 Echtfällen', desc: 'Praxistest direkt an echten Kundenanfragen inkl. Quellenprüfung.' },
        { step: 'Wochen 3–6', title: 'PDF-Export & ERP-Sync', desc: 'RBAC-Freigaben, Audit-Trail, gebrandeter Export und Cloud-Deployment.' },
      ],
      faqs: [
        ['Wie verhindern Sie Preishalluzinationen?', 'KI liest und zitiert nur Quellen; alle Preis-, Währungs- und Margenberechnungen laufen deterministisch im Code mit menschlicher Freigabe.'],
        ['Werden unsere Einkaufspreise zum KI-Training genutzt?', 'Niemals. Ausschließlich Enterprise Zero-Retention-/Zero-Training-APIs.'],
        ['Welche Dateiformate funktionieren?', 'Mehrseitige Lieferanten-PDFs, Excel/CSV-Preislisten, Word-Ausschreibungen und E-Mails.'],
      ],
      formTopic: 'Angebote / Excel-Automatisierung',
      formTitle: 'Starten Sie einen 10-Tage-Prototyp mit Ihren Katalogen',
      formSub: 'Beschreiben Sie Ihre Angebotsquellen und Ihr Volumen. NDA vorab auf Wunsch.',
      formPlaceholder: 'z. B. Wir erstellen ~60 technische Angebote/Monat aus 12 Lieferanten-PDFs und Excel...',
      cardCta: 'KI-Angebote ansehen →',
    },
    'zh-Hans': {
      metaTitle: '基于供应商 PDF 与 Excel 的智能体 AI 报价自动化 | Akemis',
      metaDesc:
        '以 5 倍速度起草精准、利润受控的 B2B 报价单。Akemis 构建对接供应商 PDF 目录、Excel 定价规则与 ERP 的可控 AI 报价智能体，逐行附带原始出处。',
      eyebrow: 'AI 智能报价工作室 · 人工把关 · 逐行溯源',
      h1: '将复杂询价单、供应商 PDF 与价格表转化为可溯源报价单，提速 5 倍。',
      sub: '工业分销、制造与贸易团队常在百页目录与多层 Excel 间耗费数小时。我们的可控 AI 智能体自动起草完整报价，销售工程师一键审核即可发出。',
      ctaPrimary: '用 3 份真实询价单测试 →',
      ctaSecondary: '查看五步交付流程',
      metrics: [
        { value: '提速 5 倍', label: '从客户询价到发出报价单' },
        { value: '100% 可溯源', label: '每行报价直链原始 PDF 页码与价格行' },
        { value: '零幻觉计算', label: '确定性代码严格核算利润率与汇率' },
        { value: '10 天', label: '接入真实目录的可交互原型' },
      ],
      beforeTitle: '过去：人工翻查目录与利润差错',
      beforePoints: [
        '每份复杂报价需耗费 2–4 小时核对 PDF 目录、邮件和 Excel。',
        '响应过慢导致竞争性询价流失订单。',
        '汇率、起订量或供应商调价疏漏悄悄侵蚀毛利。',
        '报价经验集中在少数资深人员手中。',
      ],
      afterTitle: '现在：Akemis 可控 AI 报价智能体',
      afterPoints: [
        '上传客户询价文件（PDF/Excel/邮件），自动结构化提取明细与技术规格。',
        '自动比对多家供应商价格与交期，附带可点击出处。',
        '确定性引擎严格执行利润底线、汇率与折扣阶梯。',
        '一键人工核准后生成品牌 PDF 报价单并同步至 ERP/CRM。',
      ],
      caseKicker: '架构核心 · 工业与贸易智能报价',
      caseTitle: '为什么“确定性护栏”远胜于通用聊天框。',
      caseBody:
        'Akemis 将文档解析（AI 智能体强制标注原始页码）与财务计算（确定性代码核算毛利和汇率）彻底分离，任何低置信度匹配自动高亮等待人工确认。',
      caseStats: [
        { value: '< 15 分钟', label: '复杂多供应商报价准备' },
        { value: '第 10 天', label: '真实 PDF 目录原型上线' },
        { value: '零训练', label: '严格保护您的采购机密' },
      ],
      deliverablesTitle: '3–6 周从现有 Excel + PDF 迈向正式投产',
      deliverables: [
        { step: '第 1–4 天', title: '目录索引与利润规则', desc: '导入供应商样本文件，锁定毛利、汇率与审批阈值。' },
        { step: '第 10 天', title: '3 份真实询价原型', desc: '用真实客户需求直接验证匹配精度与逐行引用。' },
        { step: '第 3–6 周', title: '品牌报价导出与 ERP 同步', desc: '完善权限、审计日志、PDF 导出并部署至专属云。' },
      ],
      faqs: [
        ['如何避免 AI 乱报价格？', 'AI 仅负责提取匹配并必须引用出处页码；全部金额、汇率与利润计算均由确定性代码执行，且需人工确认。'],
        ['我们的供应商底价会泄露吗？', '绝不。采用企业级零留存、零训练大模型接口并部署在您指定的云端。'],
        ['支持哪些文档格式？', '多页供应商 PDF 目录、扫描件、Excel/CSV 价目表、Word 标书及邮件。'],
      ],
      formTopic: '报价 / Excel 自动化',
      formTitle: '用您的真实目录启动 10 天智能报价原型',
      formSub: '简述您的报价数据来源与月度报价量，可按需先签 NDA。',
      formPlaceholder: '例如：我们每月约制作 60 份技术报价，需核对 12 份供应商 PDF 和 Excel...',
      cardCta: '了解 AI 智能报价 →',
    },
    'zh-Hant': {
      metaTitle: '基於供應商 PDF 與 Excel 的智能體 AI 報價自動化 | Akemis',
      metaDesc:
        '以 5 倍速度起草精準、利潤受控的 B2B 報價單。Akemis 建置串接供應商 PDF 型錄、Excel 定價規則與 ERP 的可控 AI 報價智能體，逐行附帶原始出處。',
      eyebrow: 'AI 智慧報價工作室 · 人工把關 · 逐行溯源',
      h1: '將複雜詢價單、供應商 PDF 與價格表轉化為可溯源報價單，提速 5 倍。',
      sub: '工業經銷、製造與貿易團隊常在百頁型錄與多層 Excel 間耗費數小時。我們的可控 AI 智能體自動起草完整報價，銷售工程師一鍵核准即可發出。',
      ctaPrimary: '用 3 份真實詢價單測試 →',
      ctaSecondary: '查看五步交付流程',
      metrics: [
        { value: '提速 5 倍', label: '從客戶詢價到發出報價單' },
        { value: '100% 可溯源', label: '每行報價直連原始 PDF 頁碼與價格行' },
        { value: '零幻覺計算', label: '確定性程式嚴格核算利潤率與匯率' },
        { value: '10 天', label: '接入真實型錄的可互動原型' },
      ],
      beforeTitle: '過去：人工翻查型錄與利潤差錯',
      beforePoints: [
        '每份複雜報價需耗費 2–4 小時核對 PDF 型錄、郵件與 Excel。',
        '回應過慢導致競爭性詢價流失訂單。',
        '匯率、起訂量或供應商調價疏漏悄悄侵蝕毛利。',
        '報價經驗集中在少數資深人員手中。',
      ],
      afterTitle: '現在：Akemis 可控 AI 報價智能體',
      afterPoints: [
        '上傳客戶詢價文件（PDF/Excel/郵件），自動結構化擷取明細與規格。',
        '自動比對多家供應商價格與交期，附帶可點擊出處。',
        '確定性引擎嚴格執行利潤底線、匯率與折扣階梯。',
        '一鍵人工核准後產出品牌 PDF 報價單並同步至 ERP/CRM。',
      ],
      caseKicker: '架構核心 · 工業與貿易智慧報價',
      caseTitle: '為什麼「確定性護欄」遠勝於通用聊天框。',
      caseBody:
        'Akemis 將文件解析（AI 智能體強制標註原始頁碼）與財務計算（確定性程式核算毛利和匯率）徹底分離，任何低信心度匹配自動高亮等待人工確認。',
      caseStats: [
        { value: '< 15 分鐘', label: '複雜多供應商報價準備' },
        { value: '第 10 天', label: '真實 PDF 型錄原型上線' },
        { value: '零訓練', label: '嚴格保護您的採購機密' },
      ],
      deliverablesTitle: '3–6 週從現有 Excel + PDF 邁向正式投產',
      deliverables: [
        { step: '第 1–4 天', title: '型錄索引與利潤規則', desc: '匯入供應商樣本文件，鎖定毛利、匯率與審批門檻。' },
        { step: '第 10 天', title: '3 份真實詢價原型', desc: '用真實客戶需求直接驗證匹配精度與逐行引用。' },
        { step: '第 3–6 週', title: '品牌報價匯出與 ERP 同步', desc: '完善權限、稽核日誌、PDF 匯出並部署至專屬雲。' },
      ],
      faqs: [
        ['如何避免 AI 亂報價格？', 'AI 僅負責擷取匹配並必須引用出處頁碼；全部金額、匯率與利潤計算均由確定性程式執行，且需人工確認。'],
        ['我們的供應商底價會外洩嗎？', '絕不。採用企業級零留存、零訓練大模型介面並部署在您指定的雲端。'],
        ['支援哪些文件格式？', '多頁供應商 PDF 型錄、掃描件、Excel/CSV 價目表、Word 標書及郵件。'],
      ],
      formTopic: '報價 / Excel 自動化',
      formTitle: '用您的真實型錄啟動 10 天智慧報價原型',
      formSub: '簡述您的報價資料來源與月度報價量，可按需先簽 NDA。',
      formPlaceholder: '例如：我們每月約製作 60 份技術報價，需核對 12 份供應商 PDF 與 Excel...',
      cardCta: '了解 AI 智慧報價 →',
    },
  },

  'finance-ai-workflows': {
    en: {
      metaTitle: 'Finance Document & Reconciliation AI Workflows | Akemis',
      metaDesc:
        'Automate multi-currency invoice extraction, 3-way PO matching, bank reconciliation, and anomaly detection with full CFO audit trails and human sign-off. Proven in Akemis Ledger.',
      eyebrow: 'Finance & Document AI · Auditable · CFO Human Sign-Off',
      h1: 'Automate invoices, bank reconciliation, and finance document controls—without losing auditability.',
      sub: 'Finance teams spend days every month chasing remittances, re-keying multi-currency vendor PDFs, and hunting price variances. Akemis builds deterministic, auditable AI finance workflows proven inside our own Akemis Ledger platform.',
      ctaPrimary: 'Scope my finance workflow →',
      ctaSecondary: 'See our 5-step governance method',
      metrics: [
        { value: '4× faster', label: 'Month-end close & invoice reconciliation' },
        { value: '0 re-entry', label: 'Multi-currency PDF extraction & 3-way matching' },
        { value: '100% auditable', label: 'Full immutable trail before every payment' },
        { value: 'Human sign-off', label: 'Zero autonomous payments without CFO approval' },
      ],
      beforeTitle: 'Before: Manual data entry & month-end bottlenecks',
      beforePoints: [
        'Vendor PDFs, credit notes, and bank remittances scattered across inboxes and folders.',
        'Hours spent matching multi-currency bank transactions against open invoices.',
        'Duplicates, VAT mistakes, and subtle overcharges caught only after payout.',
        'Stressful year-end audit preparation stitching spreadsheets together.',
      ],
      afterTitle: 'After: Auditable Akemis Finance AI Workflows',
      afterPoints: [
        'Automated ingestion from billing mailboxes, bank feeds, and document uploads.',
        'AI extracts line items, flags variances/duplicates, and proposes exact invoice-to-bank matches.',
        'Strict human-in-the-loop CFO approval before any ledger posting or payout.',
        'One-click year-end audit packs and clean exports to your accounting system.',
      ],
      caseKicker: 'Live internal proof · Akemis Ledger',
      caseTitle: 'The exact architecture running Akemis’s own international finance operations.',
      caseBody:
        'Akemis Ledger processes our own multi-currency client invoices, contractor payouts, Airwallex & HSBC bank feeds, mailbox remittance evidence, and year-end audit packs—combining AI matching agents with strict database guardrails and explicit director review.',
      caseStats: [
        { value: 'Multi-FX', label: 'EUR, USD, HKD, GBP automated tracking' },
        { value: '1-click', label: 'Audit-ready year-end evidence pack' },
        { value: '100% safe', label: 'Zero payment executes without approval' },
      ],
      deliverablesTitle: 'Delivered securely in 3–6 weeks on your cloud',
      deliverables: [
        { step: 'Days 1–4', title: 'Document & Control Mapping', desc: 'Review sample invoices, POs, bank CSVs/APIs, and define exact anomaly thresholds.' },
        { step: 'Day 10', title: 'Live Extraction & Matching Prototype', desc: 'Test your own real vendor documents and inspect flagged variances side by side.' },
        { step: 'Weeks 3–6', title: 'Governance, RBAC & Accounting Bridge', desc: 'Add director approval queues, full audit logs, and direct export to your ERP/accountant.' },
      ],
      faqs: [
        ['Can the AI ever trigger a bank payment automatically?', 'Never. Every payment, write-off, or accounting posting requires explicit human approval with user ID and timestamp logged in the audit trail.'],
        ['Does it handle multi-currency invoices and bank fees?', 'Yes—engineered directly from Akemis Ledger’s multi-currency reconciliation logic handling FX spreads, partial payments, credit notes, and bank fee deductions.'],
        ['Where are financial documents stored?', 'Strictly in your chosen cloud region with zero-retention enterprise LLM APIs—your documents never train third-party models.'],
      ],
      formTopic: 'Agentic AI Application',
      formTitle: 'Automate your finance & document workflows safely',
      formSub: 'Share your current invoice, remittance, or reconciliation bottleneck. A senior architect prepares a governance-first brief within 24 business hours.',
      formPlaceholder: 'e.g., We reconcile ~300 multi-currency supplier invoices/month manually against bank statements...',
      cardCta: 'Explore finance AI workflows →',
    },
    fr: {
      metaTitle: 'Workflows Finance, Factures & Rapprochement IA Auditables | Akemis',
      metaDesc:
        'Automatisez l’extraction multi-devises des factures, le rapprochement bancaire et la détection d’anomalies avec piste d’audit complète et validation DAF. Éprouvé sur Akemis Ledger.',
      eyebrow: 'Workflows Finance & Documents IA · Auditable · Validation DAF',
      h1: 'Automatisez factures, rapprochement bancaire et contrôles finance — avec une piste d’audit irréprochable.',
      sub: "Vos équipes financières perdent des jours chaque mois à ressaisir des PDF fournisseurs multi-devises, rapprocher les virements et traquer les écarts. Akemis déploie des workflows IA auditables issus directement de notre propre plateforme Akemis Ledger.",
      ctaPrimary: 'Cadrer mon workflow finance →',
      ctaSecondary: 'Voir notre gouvernance en 5 étapes',
      metrics: [
        { value: 'Clôture ×4', label: 'Accélération des rapprochements mensuels' },
        { value: '0 ressaisie', label: 'Extraction PDF multi-devises & contrôle 3 voies' },
        { value: '100 % auditable', label: 'Traçabilité complète avant chaque paiement' },
        { value: 'Validation DAF', label: 'Aucun règlement exécuté sans accord humain' },
      ],
      beforeTitle: 'Avant : Ressaisie manuelle & clôtures sous tension',
      beforePoints: [
        'Factures PDF, avoirs et avis de virement dispersés dans les boîtes mail.',
        'Heures passées à rapprocher manuellement les mouvements bancaires multi-devises.',
        'Doublons, erreurs de TVA ou écarts tarifaires détectés trop tard.',
        'Préparation d’audit de fin d’année pénible à assembler sous Excel.',
      ],
      afterTitle: 'Après : Workflows Finance IA Auditables Akemis',
      afterPoints: [
        'Collecte automatisée depuis vos boîtes mail finance, flux bancaires et dépôts.',
        'Extraction IA, détection d’anomalies/doublons et proposition exacte de rapprochement.',
        'Validation DAF obligatoire en 1 clic avant toute écriture ou paiement.',
        'Pack d’audit annuel généré en 1 clic et export propre vers votre comptabilité.',
      ],
      caseKicker: 'Preuve interne en production · Akemis Ledger',
      caseTitle: "L'architecture exacte qui pilote la finance internationale d'Akemis au quotidien.",
      caseBody:
        "Akemis Ledger gère notre propre facturation multi-devises, nos paiements consultants, nos flux bancaires Airwallex & HSBC, la collecte d'avis de virement et les packs d'audit annuels — associant agents IA de rapprochement, garde-fous stricts et validation dirigeant.",
      caseStats: [
        { value: 'Multi-devises', label: 'EUR, USD, HKD, GBP natifs' },
        { value: '1 clic', label: 'Dossier d’audit annuel complet' },
        { value: '100 % sûr', label: 'Zéro paiement sans accord explicite' },
      ],
      deliverablesTitle: 'Déployé en 3 à 6 semaines sur votre infrastructure',
      deliverables: [
        { step: 'Jours 1–4', title: 'Cartographie des contrôles', desc: 'Revue d’un échantillon de factures, commandes et relevés, définition des seuils d’alerte.' },
        { step: 'Jour 10', title: 'Prototype d’extraction & rapprochement', desc: 'Test concret sur vos vraies factures avec détection d’écarts en direct.' },
        { step: 'Semaines 3–6', title: 'Gouvernance, RBAC & Export compta', desc: 'Files de validation DAF, journal d’audit immuable et passerelle vers votre ERP/expert-comptable.' },
      ],
      faqs: [
        ['L’IA peut-elle déclencher un virement seule ?', 'Jamais. Tout paiement, écriture ou lettrage sensible requiert une validation humaine horodatée.'],
        ['Gérez-vous le multi-devises et les frais bancaires ?', 'Oui — directement issu de la logique de rapprochement multi-devises d’Akemis Ledger (écarts de change, règlements partiels, avoirs, frais bancaires).'],
        ['Où sont stockés nos documents financiers ?', 'Uniquement dans votre région cloud avec API zéro rétention et zéro entraînement.'],
      ],
      formTopic: 'Application agentique IA',
      formTitle: 'Automatisez vos workflows finance en toute sécurité',
      formSub: 'Décrivez votre volume de factures ou votre processus de rapprochement. Un architecte senior répond sous 24h ouvrées.',
      formPlaceholder: 'Ex : Nous rapprochons ~300 factures fournisseurs multi-devises/mois manuellement...',
      cardCta: 'Voir les workflows finance IA →',
    },
    es: {
      metaTitle: 'Flujos de Finanzas, Facturas y Conciliación IA Auditables | Akemis',
      metaDesc:
        'Automatice extracción multidivisa de facturas, conciliación bancaria y detección de anomalías con trazabilidad total y aprobación financiera. Probado en Akemis Ledger.',
      eyebrow: 'Finanzas y Documentos IA · Auditable · Aprobación Directiva',
      h1: 'Automatice facturas, conciliación bancaria y controles financieros sin perder trazabilidad.',
      sub: 'Sus equipos financieros pierden días reescribiendo PDFs multidivisa y buscando descuadres. Akemis construye flujos IA auditables probados en nuestra propia plataforma Akemis Ledger.',
      ctaPrimary: 'Evaluar mi flujo financiero →',
      ctaSecondary: 'Ver método de gobernanza',
      metrics: [
        { value: 'Cierre ×4', label: 'Conciliación mensual mucho más rápida' },
        { value: 'Cero tecleo', label: 'Extracción PDF multidivisa y cruce 3 vías' },
        { value: '100 % auditable', label: 'Registro completo antes de cada pago' },
        { value: 'Firma humana', label: 'Ningún pago sin aprobación directiva' },
      ],
      beforeTitle: 'Antes: Tecleo manual y cuellos de botella',
      beforePoints: [
        'Facturas PDF, abonos y remesas dispersos en correos.',
        'Horas conciliando transacciones bancarias multidivisa.',
        'Duplicados o errores de IVA detectados tras el pago.',
        'Cierres anuales complejos ensamblando hojas de cálculo.',
      ],
      afterTitle: 'Después: Flujos Financieros IA Auditables',
      afterPoints: [
        'Ingesta automática desde buzón contable y extractos bancarios.',
        'IA extrae datos, alerta anomalías y propone conciliaciones exactas.',
        'Aprobación directiva en 1 clic antes de contabilizar o pagar.',
        'Pack de auditoría y exportación limpia a su ERP contable.',
      ],
      caseKicker: 'Prueba interna · Akemis Ledger',
      caseTitle: 'La misma arquitectura que opera las finanzas internacionales de Akemis.',
      caseBody:
        'Akemis Ledger gestiona nuestra propia facturación multidivisa, pagos, sincronización bancaria y paquetes de auditoría anual con agentes IA bajo estricta supervisión directiva.',
      caseStats: [
        { value: 'Multidivisa', label: 'EUR, USD, HKD, GBP nativos' },
        { value: '1 clic', label: 'Pack de auditoría anual' },
        { value: '100 % seguro', label: 'Cero pagos autónomos sin firma' },
      ],
      deliverablesTitle: 'Desplegado en 3–6 semanas en su nube',
      deliverables: [
        { step: 'Días 1–4', title: 'Mapa de Controles', desc: 'Revisión de facturas y extractos de muestra y reglas de anomalía.' },
        { step: 'Día 10', title: 'Prototipo de Extracción', desc: 'Prueba real sobre sus facturas verificando desvíos detectados.' },
        { step: 'Semanas 3–6', title: 'Gobernanza y Exportación', desc: 'Colas de aprobación, trazabilidad y puente con su ERP.' },
      ],
      faqs: [
        ['¿Puede la IA ejecutar un pago sin permiso?', 'Nunca. Cada pago o asiento sensible exige validación humana registrada.'],
        ['¿Soporta multidivisa y comisiones bancarias?', 'Sí, basado directamente en la lógica probada de Akemis Ledger.'],
        ['¿Dónde se guardan los documentos?', 'En su propia región cloud con APIs empresariales de cero retención.'],
      ],
      formTopic: 'Aplicación agéntica de IA',
      formTitle: 'Automatice sus procesos financieros con control total',
      formSub: 'Cuéntenos su volumen de facturas o conciliación. Respuesta en 24h laborables.',
      formPlaceholder: 'Ej.: Conciliamos ~300 facturas multidivisa al mes manualmente contra el banco...',
      cardCta: 'Ver flujos de finanzas IA →',
    },
    de: {
      metaTitle: 'Finanzdokumente & KI-Abstimmung mit vollem Audit-Trail | Akemis',
      metaDesc:
        'Automatisieren Sie Mehrwährungs-Rechnungsextraktion, Bankabgleich und Anomalieprüfung mit CFO-Freigabe und Audit-Trail. Bewährt in Akemis Ledger.',
      eyebrow: 'Finanz- & Dokumenten-KI · Auditierbar · CFO-Freigabe',
      h1: 'Automatisieren Sie Rechnungen, Bankabgleich und Finanzkontrollen — vollständig auditierbar.',
      sub: 'Finanzteams verbringen jeden Monat Tage mit dem Abtippen von Lieferanten-PDFs und dem Abgleich von Fremdwährungszahlungen. Akemis liefert bewährte KI-Workflows auf Basis unseres eigenen Akemis Ledger.',
      ctaPrimary: 'Finanz-Workflow analysieren →',
      ctaSecondary: '5-Schritte-Governance ansehen',
      metrics: [
        { value: '4× schneller', label: 'Monatsabschluss & Zahlungsabgleich' },
        { value: 'Kein Abtippen', label: 'Mehrwährungs-PDF-Extraktion & 3-Wege-Prüfung' },
        { value: '100 % auditierbar', label: 'Lückenloses Protokoll vor jeder Zahlung' },
        { value: 'CFO-Freigabe', label: 'Keine Zahlung ohne ausdrückliche Freigabe' },
      ],
      beforeTitle: 'Vorher: Manuelle Erfassung & Monatsend-Stress',
      beforePoints: [
        'Eingangsrechnungen, Gutschriften und Zahlungsavise verstreut in Postfächern.',
        'Stundenlanger manueller Abgleich von Fremdwährungs-Bankumsätzen.',
        'Dubletten, Steuerfehler oder Preisabweichungen fallen zu spät auf.',
        'Aufwendige Jahresabschluss-Prüfungspakete in Excel.',
      ],
      afterTitle: 'Nachher: Auditierbare Akemis Finanz-Workflows',
      afterPoints: [
        'Automatischer Eingang aus Finanz-Postfächern und Bank-Feeds.',
        'KI extrahiert Positionen, warnt vor Abweichungen und schlägt exakte Zuordnungen vor.',
        'Verbindliche 1-Klick-Freigabe durch das Finanzteam vor jeder Buchung.',
        'Jahresabschluss-Prüfpakete und sauberer Export an Buchhaltung/ERP.',
      ],
      caseKicker: 'Interner Praxisbeweis · Akemis Ledger',
      caseTitle: 'Dieselbe Architektur steuert Akemis’ eigene internationale Finanzen.',
      caseBody:
        'Akemis Ledger betreibt unsere eigene Mehrwährungs-Fakturierung, Airwallex- & HSBC-Bankfeeds, KI-gestützte Abstimmung und Jahresabschluss-Pakete mit strenger Geschäftsführungs-Freigabe.',
      caseStats: [
        { value: 'Multi-FX', label: 'EUR, USD, HKD, GBP nativ' },
        { value: '1-Klick', label: 'Prüffertiges Jahresabschluss-Paket' },
        { value: '100 % sicher', label: 'Keine autonome Zahlung ohne Freigabe' },
      ],
      deliverablesTitle: 'In 3–6 Wochen sicher in Ihrer Cloud produktiv',
      deliverables: [
        { step: 'Tage 1–4', title: 'Kontroll-Design', desc: 'Analyse von Musterrechnungen, Bankdaten und Prüfschwellen.' },
        { step: 'Tag 10', title: 'Live-Extraktions-Prototyp', desc: 'Test an echten Eingangsrechnungen inkl. Anomalie-Anzeige.' },
        { step: 'Wochen 3–6', title: 'Governance & ERP-Brücke', desc: 'Freigabe-Queues, Audit-Log und sauberer Buchhaltungsexport.' },
      ],
      faqs: [
        ['Kann die KI selbstständig Zahlungen auslösen?', 'Niemals. Jede Zahlung oder Buchung erfordert explizite menschliche Freigabe im Audit-Log.'],
        ['Werden Fremdwährungen und Bankgebühren unterstützt?', 'Ja — direkt auf Basis der Mehrwährungslogik von Akemis Ledger.'],
        ['Wo liegen die Finanzdokumente?', 'Ausschließlich in Ihrer gewählten Cloud-Region mit Zero-Retention-APIs.'],
      ],
      formTopic: 'Agentische KI-Anwendung',
      formTitle: 'Automatisieren Sie Ihre Finanz-Workflows sicher',
      formSub: 'Schildern Sie Ihr Rechnungsvolumen oder Ihren Abstimmungsprozess. Antwort binnen 24 Werkstunden.',
      formPlaceholder: 'z. B. Wir gleichen ~300 Fremdwährungsrechnungen/Monat manuell mit Bankauszügen ab...',
      cardCta: 'Finanz-KI-Workflows ansehen →',
    },
    'zh-Hans': {
      metaTitle: '可审计的财务票据与智能对账 AI 工作流 | Akemis',
      metaDesc:
        '自动化多币种发票提取、三单核对、银行流水对账与异常拦截，具备完整审计追踪与财务主管人工审批。源自 Akemis Ledger 实战验证。',
      eyebrow: '财务与文档 AI · 全程可审计 · 财务主管审批',
      h1: '自动化发票识别、银行对账与财务风控——同时保持 100% 可审计。',
      sub: '财务团队每月常耗费数日手动录入多币种供应商 PDF、核对银行回单并排查差错。Akemis 基于自身 Akemis Ledger 实战架构，为您交付确定可控的财务 AI 工作流。',
      ctaPrimary: '评估我的财务自动化方案 →',
      ctaSecondary: '查看五步治理方法',
      metrics: [
        { value: '结账提速 4 倍', label: '月末对账与票据核验周期' },
        { value: '零重复录入', label: '多币种 PDF 提取与三单匹配' },
        { value: '100% 可审计', label: '每笔付款前保留完整操作轨迹' },
        { value: '人工最终审批', label: '未经主管确认绝不自动付款' },
      ],
      beforeTitle: '过去：手工录入与月末结账瓶颈',
      beforePoints: [
        '供应商 PDF、红冲单与水单散落在多个邮箱中。',
        '耗时手工核对多币种银行流水与应收应付账款。',
        '重复付款、税率或单价偏差往往在付款后才发现。',
        '年度审计准备需手工拼凑大量表格。',
      ],
      afterTitle: '现在：Akemis 可审计财务 AI 工作流',
      afterPoints: [
        '自动采集财务邮箱票据与银行流水。',
        'AI 自动提取明细、拦截重复与价格异常，并给出精准对账建议。',
        '财务负责人一键审核确认后才入账或付款。',
        '一键导出年度审计包并顺畅对接现有财务软件。',
      ],
      caseKicker: '内部实战实证 · Akemis Ledger',
      caseTitle: '驱动 Akemis 自身国际财务运作的同一套架构。',
      caseBody:
        'Akemis Ledger 每日运行我们自身的多币种开票、顾问付款、Airwallex 与汇丰银行对账及年度审计包，将 AI 智能匹配与严格权限审批完美结合。',
      caseStats: [
        { value: '多币种', label: '原生支持 EUR/USD/HKD/GBP' },
        { value: '一键导出', label: '年度审计全套凭证包' },
        { value: '100% 安全', label: '零未经批准的自动资金变动' },
      ],
      deliverablesTitle: '3–6 周安全部署至您的专属云端',
      deliverables: [
        { step: '第 1–4 天', title: '单据与内控梳理', desc: '盘点样本票据、银行流水与异常预警阈值。' },
        { step: '第 10 天', title: '实时提取与对账原型', desc: '用真实供应商发票验证识别率与异常拦截效果。' },
        { step: '第 3–6 周', title: '审批治理与财务对接', desc: '上线权限审批队列、审计日志及 ERP/会计导出。' },
      ],
      faqs: [
        ['AI 会自动发起银行付款吗？', '绝不。所有资金与关键入账操作均需财务人员明确点击批准并记录日志。'],
        ['支持多币种汇率差与银行手续费吗？', '完全支持，直接沿用 Akemis Ledger 的多币种对账引擎。'],
        ['财务单据存在哪里？', '严格保存在您指定的云区域，采用企业级零留存接口。'],
      ],
      formTopic: 'AI 智能体应用',
      formTitle: '安全自动化您的财务与票据工作流',
      formSub: '简述您的月度票据量与对账痛点，资深架构师 24 个工作小时内回复。',
      formPlaceholder: '例如：我们每月需手工核对约 300 份多币种供应商发票与银行流水...',
      cardCta: '了解财务 AI 工作流 →',
    },
    'zh-Hant': {
      metaTitle: '可稽核的財務票據與智慧對帳 AI 工作流 | Akemis',
      metaDesc:
        '自動化多幣別發票擷取、三單核對、銀行流水對帳與異常攔截，具備完整稽核追蹤與財務主管人工核准。源自 Akemis Ledger 實戰驗證。',
      eyebrow: '財務與文件 AI · 全程可稽核 · 財務主管審批',
      h1: '自動化發票辨識、銀行對帳與財務風控——同時保持 100% 可稽核。',
      sub: '財務團隊每月常耗費數日手動輸入多幣別供應商 PDF、核對銀行水單並排查差錯。Akemis 基於自身 Akemis Ledger 實戰架構，為您交付確定可控的財務 AI 工作流。',
      ctaPrimary: '評估我的財務自動化方案 →',
      ctaSecondary: '查看五步治理方法',
      metrics: [
        { value: '結帳提速 4 倍', label: '月末對帳與票據核驗週期' },
        { value: '零重複輸入', label: '多幣別 PDF 擷取與三單匹配' },
        { value: '100% 可稽核', label: '每筆付款前保留完整操作軌跡' },
        { value: '人工最終審批', label: '未經主管確認絕不自動付款' },
      ],
      beforeTitle: '過去：手工輸入與月末結帳瓶頸',
      beforePoints: [
        '供應商 PDF、折讓單與水單散落在多個信箱中。',
        '耗時手工核對多幣別銀行流水與應收應付帳款。',
        '重複付款、稅率或單價偏差往往在付款後才發現。',
        '年度審計準備需手工拼湊大量試算表。',
      ],
      afterTitle: '現在：Akemis 可稽核財務 AI 工作流',
      afterPoints: [
        '自動採集財務信箱票據與銀行流水。',
        'AI 自動擷取明細、攔截重複與價格異常，並給出精準對帳建議。',
        '財務負責人一鍵審核確認後才入帳或付款。',
        '一鍵匯出年度審計包並順暢對接現有會計軟體。',
      ],
      caseKicker: '內部實戰實證 · Akemis Ledger',
      caseTitle: '驅動 Akemis 自身國際財務運作的同一套架構。',
      caseBody:
        'Akemis Ledger 每日運行我們自身的多幣別開票、顧問付款、Airwallex 與匯豐銀行對帳及年度審計包，將 AI 智慧匹配與嚴格權限審批完美結合。',
      caseStats: [
        { value: '多幣別', label: '原生支援 EUR/USD/HKD/GBP' },
        { value: '一鍵匯出', label: '年度審計全套憑證包' },
        { value: '100% 安全', label: '零未經核准的自動資金變動' },
      ],
      deliverablesTitle: '3–6 週安全部署至您的專屬雲端',
      deliverables: [
        { step: '第 1–4 天', title: '單據與內控梳理', desc: '盤點樣本票據、銀行流水與異常預警門檻。' },
        { step: '第 10 天', title: '即時擷取與對帳原型', desc: '用真實供應商發票驗證辨識率與異常攔截效果。' },
        { step: '第 3–6 週', title: '審批治理與財務串接', desc: '上線權限審批佇列、稽核日誌及 ERP/會計匯出。' },
      ],
      faqs: [
        ['AI 會自動發起銀行付款嗎？', '絕不。所有資金與關鍵入帳操作均需財務人員明確點擊核准並記錄日誌。'],
        ['支援多幣別匯率差與銀行手續費嗎？', '完全支援，直接沿用 Akemis Ledger 的多幣別對帳引擎。'],
        ['財務單據存在哪裡？', '嚴格保存在您指定的雲端區域，採用企業級零留存介面。'],
      ],
      formTopic: 'AI 智能體應用',
      formTitle: '安全自動化您的財務與票據工作流',
      formSub: '簡述您的月度票據量與對帳痛點，資深架構師 24 個工作小時內回覆。',
      formPlaceholder: '例如：我們每月需手工核對約 300 份多幣別供應商發票與銀行流水...',
      cardCta: '了解財務 AI 工作流 →',
    },
  },
}
