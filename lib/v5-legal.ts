import type { V4Locale } from './v4-i18n'
import {
  DE_LEGAL_DOCS,
  ES_LEGAL_DOCS,
  ZH_HANS_LEGAL_DOCS,
  ZH_HANT_LEGAL_DOCS,
} from './v5-legal-intl'

export const LEGAL_SLUGS = ['privacy', 'cookies', 'security', 'terms', 'legal'] as const
export type LegalSlug = (typeof LEGAL_SLUGS)[number]

export function isLegalSlug(val: string): val is LegalSlug {
  return (LEGAL_SLUGS as readonly string[]).includes(val)
}

export interface LegalSection {
  heading: string
  paragraphs?: string[]
  bullets?: string[]
  table?: {
    headers: string[]
    rows: string[][]
  }
}

export interface LegalDoc {
  slug: LegalSlug
  kicker: string
  title: string
  metaTitle: string
  metaDesc: string
  subtitle: string
  effectiveDate: string
  showConsentControls?: boolean
  sections: LegalSection[]
}

export interface LegalChrome {
  backHome: string
  navLinks: Array<{ slug: LegalSlug; label: string }>
  consentBoxTitle: string
  consentStatusAccepted: string
  consentStatusDeclined: string
  consentStatusUnset: string
  consentAcceptBtn: string
  consentDeclineBtn: string
  contactPrompt: string
}

export const LEGAL_CHROME: Record<V4Locale, LegalChrome> = {
  en: {
    backHome: '← Back to Akemis',
    navLinks: [
      { slug: 'privacy', label: 'Privacy Policy' },
      { slug: 'cookies', label: 'Cookie Notice' },
      { slug: 'security', label: 'Security & Trust' },
      { slug: 'terms', label: 'Terms of Use' },
      { slug: 'legal', label: 'Legal Notice' },
    ],
    consentBoxTitle: 'Your Current Browser Privacy Preference',
    consentStatusAccepted: 'Anonymous cookieless pageviews + optional campaign/interaction metrics: Enabled',
    consentStatusDeclined: 'Opted out of all telemetry (strictly necessary language & consent storage only)',
    consentStatusUnset: 'Anonymous cookieless pageviews active (CNIL-aligned) · Optional UTM/interaction metrics paused',
    consentAcceptBtn: 'Accept optional metrics',
    consentDeclineBtn: 'Opt out of all telemetry',
    contactPrompt: 'Privacy or security inquiry? Contact Akemis Data Protection at',
  },
  fr: {
    backHome: '← Retour à Akemis',
    navLinks: [
      { slug: 'privacy', label: 'Confidentialité' },
      { slug: 'cookies', label: 'Cookies' },
      { slug: 'security', label: 'Sécurité & Confiance' },
      { slug: 'terms', label: 'Conditions d’utilisation' },
      { slug: 'legal', label: 'Mentions légales' },
    ],
    consentBoxTitle: 'Votre préférence de confidentialité actuelle',
    consentStatusAccepted: 'Pages vues anonymes sans cookie + mesures optionnelles (UTM/interactions) : Activées',
    consentStatusDeclined: 'Opposition totale activée (stockage langue et consentement strictement nécessaires uniquement)',
    consentStatusUnset: 'Pages vues anonymes sans cookie actives (aligné CNIL) · Mesures optionnelles en pause',
    consentAcceptBtn: 'Accepter les mesures optionnelles',
    consentDeclineBtn: 'Refuser toute mesure',
    contactPrompt: 'Question confidentialité ou sécurité ? Contactez Akemis Data Protection à',
  },
  es: {
    backHome: '← Volver a Akemis',
    navLinks: [
      { slug: 'privacy', label: 'Privacidad' },
      { slug: 'cookies', label: 'Cookies' },
      { slug: 'security', label: 'Seguridad' },
      { slug: 'terms', label: 'Términos' },
      { slug: 'legal', label: 'Aviso legal' },
    ],
    consentBoxTitle: 'Su preferencia actual de privacidad',
    consentStatusAccepted: 'Páginas vistas anónimas sin cookies + métricas opcionales (UTM/interacciones): Activadas',
    consentStatusDeclined: 'Oposición total activada (solo idioma y preferencia estrictamente necesarios)',
    consentStatusUnset: 'Páginas vistas anónimas sin cookies activas (alineado CNIL) · Métricas opcionales en pausa',
    consentAcceptBtn: 'Aceptar métricas opcionales',
    consentDeclineBtn: 'Rechazar toda medición',
    contactPrompt: '¿Consulta de privacidad o seguridad? Escriba a',
  },
  de: {
    backHome: '← Zurück zu Akemis',
    navLinks: [
      { slug: 'privacy', label: 'Datenschutz' },
      { slug: 'cookies', label: 'Cookies' },
      { slug: 'security', label: 'Sicherheit' },
      { slug: 'terms', label: 'Nutzungsbedingungen' },
      { slug: 'legal', label: 'Impressum' },
    ],
    consentBoxTitle: 'Ihre aktuelle Datenschutzeinstellung',
    consentStatusAccepted: 'Anonyme, cookie-freie Seitenaufrufe + optionale Kampagnen-/Interaktionsmetriken: Aktiviert',
    consentStatusDeclined: 'Vollständiger Widerspruch aktiv (nur technisch notwendiger Sprach- & Einwilligungsspeicher)',
    consentStatusUnset: 'Anonyme, cookie-freie Seitenaufrufe aktiv (CNIL-konform) · Optionale Metriken pausiert',
    consentAcceptBtn: 'Optionale Metriken akzeptieren',
    consentDeclineBtn: 'Alle Messungen ablehnen',
    contactPrompt: 'Fragen zu Datenschutz oder Sicherheit? Schreiben Sie an',
  },
  'zh-Hans': {
    backHome: '← 返回 Akemis',
    navLinks: [
      { slug: 'privacy', label: '隐私政策' },
      { slug: 'cookies', label: 'Cookie 说明' },
      { slug: 'security', label: '安全与信任' },
      { slug: 'terms', label: '使用条款' },
      { slug: 'legal', label: '法律声明' },
    ],
    consentBoxTitle: '您当前的浏览器隐私偏好',
    consentStatusAccepted: '匿名无 Cookie 访问计数 + 可选来源/交互统计：已开启',
    consentStatusDeclined: '已全部拒绝（仅保留语言与偏好必要存储）',
    consentStatusUnset: '匿名无 Cookie 访问计数已启用（参考 CNIL）· 可选统计默认暂停',
    consentAcceptBtn: '开启可选统计',
    consentDeclineBtn: '全部拒绝',
    contactPrompt: '隐私或安全咨询请联系：',
  },
  'zh-Hant': {
    backHome: '← 返回 Akemis',
    navLinks: [
      { slug: 'privacy', label: '隱私權政策' },
      { slug: 'cookies', label: 'Cookie 說明' },
      { slug: 'security', label: '安全與信任' },
      { slug: 'terms', label: '使用條款' },
      { slug: 'legal', label: '法律聲明' },
    ],
    consentBoxTitle: '您目前的瀏覽器隱私偏好',
    consentStatusAccepted: '匿名無 Cookie 存取計數 + 可選來源／互動統計：已開啟',
    consentStatusDeclined: '已全部拒絕（僅保留語言與偏好必要儲存）',
    consentStatusUnset: '匿名無 Cookie 存取計數已啟用（參考 CNIL）· 可選統計預設暫停',
    consentAcceptBtn: '開啟可選統計',
    consentDeclineBtn: '全部拒絕',
    contactPrompt: '隱私或安全諮詢請聯繫：',
  },
}

const EN_DOCS: Record<LegalSlug, LegalDoc> = {
  privacy: {
    slug: 'privacy',
    kicker: 'DATA PROTECTION · GDPR & HK PDPO',
    title: 'Privacy Policy',
    metaTitle: 'Privacy Policy | Akemis Limited',
    metaDesc:
      'How Akemis Limited collects, processes, protects, and retains personal data on akemis.com in accordance with GDPR and the Hong Kong PDPO.',
    subtitle:
      'Transparent notice explaining how Akemis Limited handles personal data on akemis.com — built on data minimization, zero advertising trackers, and zero AI model training on client inquiries.',
    effectiveDate: 'Updated November 2026',
    sections: [
      {
        heading: '1. Data Controller & Contact',
        paragraphs: [
          'The data controller responsible for personal data processed through https://akemis.com is Akemis Limited (亞堅美時有限公司), a private company limited by shares incorporated in Hong Kong SAR (established 2003, Hong Kong Business Registration No. 33369576).',
          'Registered office: Unit 905-906, 9th Floor, Tower 2 Silvercord, 30 Canton Road, Tsim Sha Tsui, Kowloon, Hong Kong.',
          'For any privacy, GDPR, HK PDPO, or data-subject rights request, contact our Data Protection desk at contact@akemis.com. We respond to verified requests within 30 calendar days.',
        ],
      },
      {
        heading: '2. Categories of Data, Lawful Basis & Retention',
        paragraphs: [
          'We process only the minimum personal data strictly required for B2B communications, security, and consented first-party site measurement:',
        ],
        table: {
          headers: ['Activity', 'Data Processed', 'Lawful Basis (GDPR Art. 6)', 'Retention'],
          rows: [
            [
              'Diagnostic & Contact Forms / ROI Business Case',
              'Name, business email, company name, selected topic, timeline, message, language, optional scoping summary',
              'Pre-contractual steps at your request (Art. 6(1)(b)) & legitimate B2B interest (Art. 6(1)(f))',
              'Up to 24 months from last interaction, or deleted sooner on request',
            ],
            [
              'Interactive Scoping Assistant',
              'Conversation transcript voluntarily entered in the scoping dialog, language, session ID',
              'Pre-contractual steps (Art. 6(1)(b)) / user-initiated action',
              'Up to 12 months (or linked to lead record if you submit the contact form)',
            ],
            [
              'Anonymous Cookieless Pageview Measurement (CNIL-Aligned)',
              'Page path, language, and coarse referrer category only — zero cookies, zero IP storage, zero cross-site identifiers, zero UTM session storage',
              'Legitimate interest in strictly aggregated audience measurement (Art. 6(1)(f)) with one-click unconditional opt-out',
              'Aggregated counters retained up to 12 months',
            ],
            [
              'Campaign Attribution & Interaction Metrics (Consent-Gated)',
              'Tab-scoped UTM campaign parameters (sessionStorage) and feature interaction counters (ROI simulator, 3D steps, booking clicks)',
              'Consent (Art. 6(1)(a)) — paused by default until accepted; revocable anytime',
              'Tab storage cleared on close; aggregated events up to 12 months',
            ],
            [
              'Website Security & Hosting Logs',
              'Standard HTTP request metadata (IP address, user agent, status code) handled by edge hosting for DDoS mitigation & reliability',
              'Legitimate interest in network & information security (Art. 6(1)(f))',
              'Short-term operational edge logs (typically 7–30 days)',
            ],
            [
              'Optional Appointment Scheduling',
              'Name, email, and chosen time slot — only if you explicitly click through to our external Google Calendar appointment page',
              'Pre-contractual steps at your request (Art. 6(1)(b))',
              'Duration of scheduling & follow-up relationship',
            ],
          ],
        },
      },
      {
        heading: '3. Zero AI Model Training & No Data Selling',
        bullets: [
          'We never sell, rent, or broker personal data or B2B contact lists.',
          'We do not run third-party advertising pixels, retargeting trackers, or behavioral cross-site profiling.',
          'Information you share through contact forms or scoping chats is never submitted to train public or external AI models.',
        ],
      },
      {
        heading: '4. Processors, Infrastructure & International Transfers',
        paragraphs: [
          'To operate akemis.com reliably across Europe and Asia, we rely on a minimal, vetted set of infrastructure processors:',
        ],
        bullets: [
          'Vercel Inc. — frontend hosting and edge delivery (all static assets including JavaScript libraries are self-hosted with no third-party CDN tracking).',
          'Akemis Self-Hosted Operations Backend (ledger.akemis.com) — encrypted private CRM & analytics store hosted under Akemis administrative control.',
          'Transactional SMTP Email Provider — encrypted TLS delivery of contact notifications.',
          'Google Calendar (only when explicitly opened by the visitor) — external appointment scheduling.',
        ],
      },
      {
        heading: '5. Your Rights (GDPR & Hong Kong PDPO)',
        paragraphs: [
          'Depending on your jurisdiction (including the EEA, UK, Switzerland, and Hong Kong SAR), you have the right to:',
        ],
        bullets: [
          'Access a copy of the personal data we hold about you (GDPR Art. 15 / HK PDPO Data Access Request).',
          'Rectify inaccurate or incomplete information (Art. 16).',
          'Request erasure ("right to be forgotten") where data is no longer needed or consent is withdrawn (Art. 17).',
          'Restrict or object to processing based on legitimate interests (Arts. 18 & 21).',
          'Receive your provided data in a portable machine-readable format (Art. 20).',
          'Withdraw consent at any time via Cookie Settings in our footer without affecting prior lawful processing (Art. 7(3)).',
          'Lodge a complaint with your local EU/UK supervisory authority (e.g., CNIL, AEPD, BfDI, ICO) or the Office of the Privacy Commissioner for Personal Data (PCPD) in Hong Kong.',
        ],
      },
    ],
  },
  cookies: {
    slug: 'cookies',
    kicker: 'EPRIVACY & BROWSER STORAGE TRANSPARENCY',
    title: 'Cookie & Browser Storage Notice',
    metaTitle: 'Cookie & Browser Storage Notice | Akemis Limited',
    metaDesc:
      'Complete inventory of cookies and browser storage used on akemis.com — strictly necessary language storage, consent-gated first-party analytics, zero ad trackers.',
    subtitle:
      'Akemis operates a privacy-first website with zero advertising cookies and zero third-party behavioral trackers. Below is the exact technical inventory of every browser storage item used.',
    effectiveDate: 'Updated November 2026',
    showConsentControls: true,
    sections: [
      {
        heading: '1. Complete Inventory of Cookies & Storage',
        table: {
          headers: ['Name', 'Storage Type', 'Category', 'Purpose', 'Duration'],
          rows: [
            [
              'akemis_lang',
              'HTTP Cookie (SameSite=Lax) & localStorage',
              'Strictly Necessary',
              'Remembers your chosen interface language (EN, FR, ES, DE, ZH) so pages load in your preferred language.',
              '12 months',
            ],
            [
              'akemis_consent_v1',
              'localStorage',
              'Strictly Necessary',
              'Stores your privacy consent decision so we respect your preference without re-prompting on every page.',
              '12 months',
            ],
            [
              'akemis_utm_attribution_v1',
              'sessionStorage',
              'First-Party Analytics (Consent-Gated)',
              'Preserves campaign source tags (utm_*) within the active tab only if you consent to first-party analytics.',
              'Deleted automatically when browser tab closes',
            ],
          ],
        },
      },
      {
        heading: '2. What We Do NOT Use',
        bullets: [
          'No Google Analytics, Meta Pixel, LinkedIn Insight Tag, or programmatic advertising cookies.',
          'No third-party CDN scripts that expose your IP address to external asset networks (all UI and 3D libraries are self-hosted directly on akemis.com).',
          'No cross-site tracking or device fingerprinting.',
        ],
      },
      {
        heading: '3. Changing or Withdrawing Your Choice',
        paragraphs: [
          'You can enable or disable first-party analytics at any time using the control panel above or the "Cookie Settings" button in the footer of every page. Declining analytics immediately clears session attribution storage and pauses all first-party telemetry.',
        ],
      },
    ],
  },
  security: {
    slug: 'security',
    kicker: 'INFORMATION SECURITY & TRUST · ISO 27001-ALIGNED PRACTICES',
    title: 'Security & Data Sovereignty',
    metaTitle: 'Security & Trust Center | Akemis Limited',
    metaDesc:
      'How Akemis engineers secure, ISO 27001-aligned owned business applications: data sovereignty tiers, fail-closed SSO, private storage, and audited MCP controls.',
    subtitle:
      'Information security and GDPR privacy-by-design are core engineering disciplines at Akemis — built into both our own infrastructure and every custom platform we deliver.',
    effectiveDate: 'Updated November 2026',
    sections: [
      {
        heading: '1. ISO 27001-Aligned Engineering Controls',
        paragraphs: [
          'While Akemis Limited does not claim third-party ISO 27001 certification for akemis.com itself, our engineering practices and client deliverables are structured around ISO/IEC 27001 Annex A controls and GDPR Article 25 (Data Protection by Design and by Default):',
        ],
        bullets: [
          'Identity & Access Management: Fail-closed SSO (Microsoft Entra ID / OAuth 2.1), explicit role-based access control (RBAC), least-privilege database roles, and zero shared admin credentials.',
          'Private Object & File Storage: Client documents and attachments are stored in private buckets with per-record authorization checks — never exposed via unauthenticated public URLs.',
          'Encrypted Transport & Secret Isolation: TLS 1.2+ enforced end-to-end; secrets and API credentials remain strictly outside source code repositories.',
          'Change Control & Release Verification: Automated test suites, additive idempotent database migrations, peer/automated release gates, and synthetic-only test data (real client data never enters code repositories).',
          'Auditability: Immutable activity logs on financial, approval, and administrative mutations — identically enforced across both Web UI and MCP tool endpoints.',
        ],
      },
      {
        heading: '2. Three Data Sovereignty Tiers for AI & Applications',
        table: {
          headers: ['Tier', 'Data Sent to External LLMs', 'Target Architecture'],
          rows: [
            [
              'Tier 1 — Zero-LLM Runtime (Default)',
              'Zero bytes in production',
              'AI accelerates Akemis during software build only; deployed application runs 100% deterministic code & Postgres inside client-controlled cloud.',
            ],
            [
              'Tier 2 — Supervised Zero-Retention API',
              'Bounded extraction payloads only · Contracted zero training',
              'EU/US enterprise zero-retention APIs for document/order extraction paired with deterministic math and mandatory human approval.',
            ],
            [
              'Tier 3 — Local-First / Private VPC',
              'Zero bytes leave client perimeter',
              'Open-weight models and local embeddings deployed on client-owned VPC or dedicated local hardware for sensitive IP.',
            ],
          ],
        },
      },
      {
        heading: '3. AI-Operable (MCP) Security Boundaries',
        paragraphs: [
          'When an application exposes Model Context Protocol (MCP) tools to Claude or ChatGPT, the AI assistant never bypasses application security. Every tool call executes through the authenticated user’s own OAuth token, obeys their exact RBAC scope and office/entity boundaries, and defaults write-sensitive actions to human-reviewed drafts.',
        ],
      },
      {
        heading: '4. Responsible Security Disclosure',
        paragraphs: [
          'If you discover a potential security issue affecting akemis.com or an Akemis service, please report it responsibly to contact@akemis.com with reproduction details. We acknowledge valid reports promptly and coordinate remediation before public disclosure.',
        ],
      },
    ],
  },
  terms: {
    slug: 'terms',
    kicker: 'WEBSITE TERMS OF USE',
    title: 'Terms of Use',
    metaTitle: 'Terms of Use | Akemis Limited',
    metaDesc:
      'Terms governing access to akemis.com, intellectual property, illustrative ROI estimates, and governing law.',
    subtitle:
      'These Terms of Use govern your access to the public website https://akemis.com operated by Akemis Limited.',
    effectiveDate: 'Updated November 2026',
    sections: [
      {
        heading: '1. Scope & Informational Nature',
        paragraphs: [
          'Content published on akemis.com — including Field Playbooks, architecture examples, and interactive ROI calculators — is provided for general B2B informational purposes only. It does not constitute a binding commercial offer, legal advice, or guaranteed financial projection.',
          'Any software engineering, consulting, or managed hosting engagement is governed exclusively by a separate written Master Services Agreement (MSA), Statement of Work (SOW), and Data Processing Agreement (DPA) executed between Akemis Limited and the client.',
        ],
      },
      {
        heading: '2. Intellectual Property',
        paragraphs: [
          'All text, visual design, code, trademarks, and original playbooks published on akemis.com remain the intellectual property of Akemis Limited unless expressly stated otherwise. You may read, print, or internally share our public playbooks with attribution, but may not republish or commercially resell site content without written permission.',
        ],
      },
      {
        heading: '3. Acceptable Use',
        bullets: [
          'You agree not to attempt unauthorized access, automated abuse, denial-of-service, or spam submissions against akemis.com APIs or contact forms.',
          'External services linked from this site (such as Google Calendar for appointment booking) are subject to their respective providers’ terms and privacy policies.',
        ],
      },
      {
        heading: '4. Limitation of Liability & Governing Law',
        paragraphs: [
          'Akemis Limited provides akemis.com on an "as-is" and "as-available" basis and disclaims indirect or consequential damages arising from reliance on public website content, to the maximum extent permitted by applicable law.',
          'These Terms are governed by the laws of the Hong Kong Special Administrative Region, without prejudice to mandatory statutory consumer or data-protection rules applicable in your jurisdiction.',
        ],
      },
    ],
  },
  legal: {
    slug: 'legal',
    kicker: 'CORPORATE IMPRINT · MENTIONS LÉGALES · IMPRESSUM',
    title: 'Legal Notice',
    metaTitle: 'Legal Notice (Imprint) | Akemis Limited',
    metaDesc:
      'Publisher, corporate information, hosting provider, and contact details for akemis.com (Akemis Limited, Hong Kong).',
    subtitle:
      'Official publisher and hosting disclosures for akemis.com, aligned with European (LCEN / DDG / LSSI) and Hong Kong transparency expectations.',
    effectiveDate: 'Updated November 2026',
    sections: [
      {
        heading: '1. Website Publisher',
        bullets: [
          'Company Name: Akemis Limited (亞堅美時有限公司)',
          'Legal Form: Private Company Limited by Shares (Hong Kong SAR, established 2003)',
          'Hong Kong Business Registration No.: 33369576',
          'Registered Office: Unit 905-906, 9th Floor, Tower 2 Silvercord, 30 Canton Road, Tsim Sha Tsui, Kowloon, Hong Kong',
          'General, Legal & Data Protection Contact: contact@akemis.com',
          'Website: https://akemis.com',
        ],
      },
      {
        heading: '2. Infrastructure & Hosting',
        bullets: [
          'Frontend & Edge Delivery: Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA (https://vercel.com).',
          'Operational Lead & CRM Backend: Private infrastructure operated by Akemis Limited.',
        ],
      },
      {
        heading: '3. Trademarks & Anonymization Notice',
        paragraphs: [
          'Any third-party standards or protocol names referenced for interoperability (such as ISO/IEC 27001, GDPR, Model Context Protocol, OAuth 2.1, or Microsoft Entra ID) belong to their respective owners. Client case patterns on akemis.com are anonymized to protect confidentiality obligations under NDA.',
        ],
      },
      {
        heading: '4. Independent Creator Analytics Service',
        paragraphs: [
          'Legal terms specific to the separate internal Akemis Creator Analytics application remain available at /creators/privacy and /creators/terms.',
        ],
      },
    ],
  },
}

const FR_DOCS: Record<LegalSlug, LegalDoc> = {
  privacy: {
    slug: 'privacy',
    kicker: 'PROTECTION DES DONNÉES · RGPD & HK PDPO',
    title: 'Politique de confidentialité',
    metaTitle: 'Politique de confidentialité | Akemis Limited',
    metaDesc:
      'Comment Akemis Limited collecte, protège et conserve vos données personnelles sur akemis.com conformément au RGPD et au HK PDPO.',
    subtitle:
      'Notice transparente sur le traitement des données personnelles sur akemis.com — fondée sur la minimisation, zéro traceur publicitaire et zéro entraînement IA sur vos demandes.',
    effectiveDate: 'Mise à jour novembre 2026',
    sections: [
      {
        heading: '1. Responsable de traitement & Contact',
        paragraphs: [
          'Le responsable du traitement des données collectées via https://akemis.com est Akemis Limited (亞堅美時有限公司), société de droit hongkongais fondée en 2003 (Hong Kong Business Registration n° 33369576).',
          'Siège social : Unit 905-906, 9th Floor, Tower 2 Silvercord, 30 Canton Road, Tsim Sha Tsui, Kowloon, Hong Kong.',
          'Pour toute question relative à la confidentialité, au RGPD ou à l’exercice de vos droits, contactez notre pôle Protection des Données à contact@akemis.com. Nous répondons aux demandes vérifiées sous 30 jours calendaires.',
        ],
      },
      {
        heading: '2. Finalités, bases légales et durées de conservation',
        table: {
          headers: ['Traitement', 'Données traitées', 'Base légale (RGPD Art. 6)', 'Conservation'],
          rows: [
            [
              'Formulaires de diagnostic / Business Case ROI',
              'Nom, email pro, société, sujet, horizon, message, langue, synthèse éventuelle',
              'Mesures précontractuelles à votre demande (Art. 6(1)(b)) & intérêt légitime B2B (Art. 6(1)(f))',
              'Jusqu’à 24 mois après le dernier échange, ou suppression anticipée sur demande',
            ],
            [
              'Assistant interactif de cadrage',
              'Échanges saisis volontairement dans le module de cadrage, langue, identifiant de session',
              'Mesures précontractuelles (Art. 6(1)(b)) à l’initiative de l’utilisateur',
              'Jusqu’à 12 mois (ou rattaché à votre demande si vous soumettez le formulaire)',
            ],
            [
              'Mesure d’audience anonyme sans cookie (alignée CNIL)',
              'Page visitée, langue et catégorie de provenance uniquement — sans cookie, sans stockage d’IP, sans identifiant inter-sites ni stockage UTM',
              'Intérêt légitime de mesure strictement agrégée (Art. 6(1)(f)) avec opposition en un clic',
              'Compteurs agrégés jusqu’à 12 mois',
            ],
            [
              'Attribution de campagne & interactions (soumises à consentement)',
              'Paramètres UTM sur l’onglet actif (sessionStorage) et interactions fonctionnelles (simulateur ROI, étapes 3D, clics rendez-vous)',
              'Consentement (Art. 6(1)(a)) — désactivées par défaut sans acceptation ; révocable à tout moment',
              'Stockage d’onglet effacé à la fermeture ; événements agrégés jusqu’à 12 mois',
            ],
            [
              'Journaux techniques & sécurité hébergeur',
              'Métadonnées HTTP techniques traitées par l’hébergeur pour la protection DDoS et la disponibilité',
              'Intérêt légitime de sécurité réseau et applicative (Art. 6(1)(f))',
              'Journaux opérationnels courte durée (7 à 30 jours)',
            ],
            [
              'Prise de rendez-vous optionnelle',
              'Nom, email et créneau choisi — uniquement si vous cliquez volontairement vers notre page Google Calendar',
              'Mesures précontractuelles à votre demande (Art. 6(1)(b))',
              'Durée de planification et de suivi commercial',
            ],
          ],
        },
      },
      {
        heading: '3. Zéro entraînement IA & aucune revente de données',
        bullets: [
          'Nous ne vendons, ne louons et ne cédons jamais de données personnelles ou listes de contacts.',
          'Aucun pixel publicitaire tiers, aucun reciblage ni profilage comportemental inter-sites.',
          'Les informations transmises via nos formulaires ne servent jamais à entraîner un modèle d’IA externe.',
        ],
      },
      {
        heading: '4. Sous-traitants & hébergement',
        bullets: [
          'Vercel Inc. — hébergement web et diffusion Edge (l’ensemble des bibliothèques JavaScript est auto-hébergé sur akemis.com sans CDN tiers).',
          'Backend privé Akemis (ledger.akemis.com) — CRM et mesure interne chiffrés sous contrôle administratif Akemis.',
          'Fournisseur SMTP transactionnel — acheminement chiffré TLS des notifications de contact.',
          'Google Calendar (uniquement en cas de clic volontaire sur un bouton de rendez-vous).',
        ],
      },
      {
        heading: '5. Vos droits (RGPD & HK PDPO)',
        bullets: [
          'Droit d’accès, de rectification, d’effacement (« droit à l’oubli »), de limitation, d’opposition et de portabilité (RGPD Art. 15 à 22).',
          'Droit de retirer votre consentement à tout moment via « Préférences cookies » en pied de page (Art. 7(3)).',
          'Droit d’introduire une réclamation auprès de votre autorité de contrôle (CNIL en France, AEPD, BfDI, ou PCPD à Hong Kong).',
        ],
      },
    ],
  },
  cookies: {
    slug: 'cookies',
    kicker: 'EPRIVACY & TRANSPARENCE DU STOCKAGE NAVIGATEUR',
    title: 'Politique Cookies & Stockage Navigateur',
    metaTitle: 'Politique Cookies | Akemis Limited',
    metaDesc:
      'Inventaire complet des cookies et stockages navigateur sur akemis.com : langue strictement nécessaire, mesure interne soumise à consentement, zéro cookie publicitaire.',
    subtitle:
      'Akemis fonctionne sans aucun cookie publicitaire ni traceur tiers. Voici l’inventaire exact de chaque élément stocké dans votre navigateur.',
    effectiveDate: 'Mise à jour novembre 2026',
    showConsentControls: true,
    sections: [
      {
        heading: '1. Inventaire complet des cookies et stockages',
        table: {
          headers: ['Nom', 'Type', 'Catégorie', 'Finalité', 'Durée'],
          rows: [
            [
              'akemis_lang',
              'Cookie HTTP (SameSite=Lax) & localStorage',
              'Strictement nécessaire',
              'Mémorise votre langue d’affichage (FR, EN, ES, DE, ZH).',
              '12 mois',
            ],
            [
              'akemis_consent_v1',
              'localStorage',
              'Strictement nécessaire',
              'Enregistre votre choix de consentement pour ne pas vous redemander à chaque page.',
              '12 mois',
            ],
            [
              'akemis_utm_attribution_v1',
              'sessionStorage',
              'Mesure interne (soumise à consentement)',
              'Conserve les paramètres de campagne (utm_*) dans l’onglet actif uniquement si vous l’acceptez.',
              'Supprimé automatiquement à la fermeture de l’onglet',
            ],
          ],
        },
      },
      {
        heading: '2. Ce que nous n’utilisons PAS',
        bullets: [
          'Aucun Google Analytics, Meta Pixel, LinkedIn Insight Tag ni cookie publicitaire.',
          'Aucun script chargé depuis un CDN tiers exposant votre adresse IP (toutes les bibliothèques sont auto-hébergées sur akemis.com).',
          'Aucun suivi inter-sites ni empreinte navigateur (fingerprinting).',
        ],
      },
      {
        heading: '3. Modifier votre choix à tout moment',
        paragraphs: [
          'Vous pouvez activer ou désactiver la mesure d’audience interne à tout moment via le panneau ci-dessus ou le bouton « Préférences cookies » en pied de page.',
        ],
      },
    ],
  },
  security: {
    slug: 'security',
    kicker: 'SÉCURITÉ DE L’INFORMATION · PRATIQUES ALIGNÉES ISO 27001',
    title: 'Sécurité & Souveraineté des Données',
    metaTitle: 'Sécurité & Confiance | Akemis Limited',
    metaDesc:
      'Contrôles de sécurité alignés ISO 27001 et RGPD appliqués par Akemis : niveaux de souveraineté IA, SSO fail-closed, stockage privé et MCP audité.',
    subtitle:
      'La sécurité de l’information et la confidentialité dès la conception (RGPD Art. 25) guident à la fois notre propre infrastructure et chaque application propriétaire que nous livrons.',
    effectiveDate: 'Mise à jour novembre 2026',
    sections: [
      {
        heading: '1. Contrôles d’ingénierie alignés ISO/IEC 27001',
        paragraphs: [
          'Sans revendiquer de certification tierce ISO 27001 pour le site vitrine akemis.com, notre ingénierie et nos livrables clients s’appuient sur les exigences de l’Annexe A d’ISO/IEC 27001 et du RGPD :',
        ],
        bullets: [
          'Identité & accès : SSO fail-closed (Microsoft Entra ID / OAuth 2.1), contrôle d’accès par rôles (RBAC), principe du moindre privilège en base de données.',
          'Stockage de fichiers privé : pièces jointes stockées en coffres privés avec vérification des droits à chaque accès (jamais d’URL publique non contrôlée).',
          'Chiffrement & isolation des secrets : TLS 1.2+ de bout en bout ; secrets strictement hors dépôts de code.',
          'Contrôle des changements : suites de tests automatisés, migrations additives idempotentes, portes CI isolées et jeux de tests synthétiques uniquement (aucune donnée client réelle dans le code).',
          'Traçabilité : journaux d’audit immuables sur les opérations sensibles, appliqués à l’identique entre l’interface Web et les outils MCP.',
        ],
      },
      {
        heading: '2. Trois niveaux de souveraineté IA',
        table: {
          headers: ['Niveau', 'Données envoyées à un LLM externe', 'Architecture cible'],
          rows: [
            [
              'Niveau 1 — Zéro LLM en exécution (Défaut)',
              '0 octet en production',
              'L’IA accélère uniquement la construction ; l’application déployée est 100 % déterministe dans votre cloud.',
            ],
            [
              'Niveau 2 — API Entreprise Zéro Rétention',
              'Uniquement sur les étapes ciblées · Zéro entraînement',
              'API zéro-rétention UE/US pour l’extraction documentaire, calculs déterministes et validation humaine.',
            ],
            [
              'Niveau 3 — Local-First / VPC Privé',
              '0 octet hors de votre périmètre',
              'Modèles ouverts et indexation locale hébergés sur votre VPC ou matériel dédié pour la PI sensible.',
            ],
          ],
        },
      },
      {
        heading: '3. Sécurité des accès IA (MCP)',
        paragraphs: [
          'Lorsqu’une application expose des outils MCP à Claude ou ChatGPT, l’assistant ne contourne jamais la sécurité applicative : chaque appel utilise le jeton OAuth personnel de l’utilisateur, respecte ses droits RBAC et limite par défaut les actions sensibles à des brouillons soumis à validation humaine.',
        ],
      },
      {
        heading: '4. Divulgation responsable',
        paragraphs: [
          'Pour signaler une vulnérabilité potentielle sur akemis.com ou un service Akemis, écrivez à contact@akemis.com avec les détails techniques. Nous accusons réception rapidement et coordonnons la remédiation.',
        ],
      },
    ],
  },
  terms: {
    slug: 'terms',
    kicker: 'CONDITIONS GÉNÉRALES D’UTILISATION',
    title: 'Conditions d’utilisation',
    metaTitle: 'Conditions d’utilisation | Akemis Limited',
    metaDesc:
      'Conditions d’accès au site akemis.com, propriété intellectuelle, caractère indicatif du simulateur ROI et droit applicable.',
    subtitle:
      'Les présentes conditions régissent l’accès au site public https://akemis.com édité par Akemis Limited.',
    effectiveDate: 'Mise à jour novembre 2026',
    sections: [
      {
        heading: '1. Portée & caractère informatif',
        paragraphs: [
          'Les contenus publiés sur akemis.com — y compris les Playbooks Terrain, architectures et simulateurs ROI — sont fournis à titre purement informatif B2B et ne constituent pas une offre contractuelle ferme.',
          'Toute mission d’ingénierie ou d’hébergement fait l’objet d’un contrat dédié (MSA, cahier des charges et accord de traitement des données / DPA) signé entre Akemis Limited et le client.',
        ],
      },
      {
        heading: '2. Propriété intellectuelle',
        paragraphs: [
          'Les textes, visuels, codes et playbooks publiés sur akemis.com sont la propriété exclusive d’Akemis Limited. Leur lecture et partage interne avec mention de source sont autorisés ; toute reproduction commerciale sans accord écrit est interdite.',
        ],
      },
      {
        heading: '3. Usage loyal & services tiers',
        bullets: [
          'Toute tentative d’intrusion, de surcharge automatisée ou de spam sur les formulaires et API d’akemis.com est interdite.',
          'Les services tiers accessibles par lien externe (comme Google Calendar pour la prise de rendez-vous) restent soumis aux conditions de leurs éditeurs.',
        ],
      },
      {
        heading: '4. Responsabilité & droit applicable',
        paragraphs: [
          'Le site est fourni « en l’état ». Les présentes conditions sont régies par le droit de la Région Administrative Spéciale de Hong Kong, sans préjudice des dispositions impératives applicables en matière de protection des données dans votre juridiction.',
        ],
      },
    ],
  },
  legal: {
    slug: 'legal',
    kicker: 'MENTIONS LÉGALES · IMPRINT · IMPRESSUM',
    title: 'Mentions légales',
    metaTitle: 'Mentions légales | Akemis Limited',
    metaDesc:
      'Éditeur, informations société, hébergeur et contacts légaux du site akemis.com (Akemis Limited, Hong Kong).',
    subtitle:
      'Informations légales d’édition et d’hébergement d’akemis.com, conformes aux standards européens (LCEN / DDG / LSSI) et hongkongais.',
    effectiveDate: 'Mise à jour novembre 2026',
    sections: [
      {
        heading: '1. Éditeur du site',
        bullets: [
          'Raison sociale : Akemis Limited (亞堅美時有限公司)',
          'Forme juridique : Private Company Limited by Shares (Hong Kong SAR, fondée en 2003)',
          'Enregistrement commercial (HK Business Registration) : 33369576',
          'Siège social : Unit 905-906, 9th Floor, Tower 2 Silvercord, 30 Canton Road, Tsim Sha Tsui, Kowloon, Hong Kong',
          'Contact général, légal & protection des données : contact@akemis.com',
          'Site web : https://akemis.com',
        ],
      },
      {
        heading: '2. Hébergement & infrastructure',
        bullets: [
          'Site public & diffusion Edge : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (https://vercel.com).',
          'Backend privé CRM & mesure interne : infrastructure administrée par Akemis Limited.',
        ],
      },
      {
        heading: '3. Marques & confidentialité clients',
        paragraphs: [
          'Les noms de standards ou protocoles cités à titre technique (ISO/IEC 27001, RGPD, Model Context Protocol, OAuth 2.1, Microsoft Entra ID) appartiennent à leurs propriétaires respectifs. Les retours d’expérience publiés sur akemis.com sont anonymisés conformément à nos accords de confidentialité (NDA).',
        ],
      },
      {
        heading: '4. Application distincte Creator Analytics',
        paragraphs: [
          'Les mentions propres à l’application interne Akemis Creator Analytics restent accessibles sur /creators/privacy et /creators/terms.',
        ],
      },
    ],
  },
}

export function getLegalDoc(lang: V4Locale, slug: LegalSlug): LegalDoc {
  switch (lang) {
    case 'fr':
      return FR_DOCS[slug]
    case 'es':
      return ES_LEGAL_DOCS[slug]
    case 'de':
      return DE_LEGAL_DOCS[slug]
    case 'zh-Hans':
      return ZH_HANS_LEGAL_DOCS[slug]
    case 'zh-Hant':
      return ZH_HANT_LEGAL_DOCS[slug]
    default:
      return EN_DOCS[slug]
  }
}
