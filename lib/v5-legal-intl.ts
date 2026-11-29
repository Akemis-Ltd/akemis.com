import type { LegalDoc, LegalSlug } from './v5-legal'

const HK_ADDR =
  'Unit 905-906, 9th Floor, Tower 2 Silvercord, 30 Canton Road, Tsim Sha Tsui, Kowloon, Hong Kong'

export const ES_LEGAL_DOCS: Record<LegalSlug, LegalDoc> = {
  privacy: {
    slug: 'privacy',
    kicker: 'PROTECCIÓN DE DATOS · RGPD Y HK PDPO',
    title: 'Política de Privacidad',
    metaTitle: 'Política de Privacidad | Akemis Limited',
    metaDesc:
      'Cómo Akemis Limited recopila, protege y conserva los datos personales en akemis.com conforme al RGPD y la normativa HK PDPO.',
    subtitle:
      'Información transparente sobre el tratamiento de datos personales en akemis.com: minimización de datos, cero cookies publicitarias y cero entrenamiento de IA con sus consultas.',
    effectiveDate: 'Actualizado noviembre 2026',
    sections: [
      {
        heading: '1. Responsable del tratamiento y contacto',
        paragraphs: [
          'El responsable del tratamiento de los datos recabados a través de https://akemis.com es Akemis Limited (亞堅美時有限公司), sociedad constituida en Hong Kong SAR desde 2003 (Registro Comercial de Hong Kong n.º 33369576).',
          `Domicilio social: ${HK_ADDR}.`,
          'Para cualquier consulta de privacidad o ejercicio de derechos RGPD / HK PDPO, escriba a contact@akemis.com. Respondemos a las solicitudes verificadas en un plazo máximo de 30 días naturales.',
        ],
      },
      {
        heading: '2. Finalidades, bases jurídicas y conservación',
        table: {
          headers: ['Actividad', 'Datos tratados', 'Base jurídica (RGPD Art. 6)', 'Conservación'],
          rows: [
            [
              'Formularios de contacto y Business Case ROI',
              'Nombre, correo profesional, empresa, tema, horizonte, mensaje, idioma',
              'Medidas precontractuales (Art. 6(1)(b)) e interés legítimo B2B (Art. 6(1)(f))',
              'Hasta 24 meses desde el último contacto o supresión previa bajo solicitud',
            ],
            [
              'Asistente interactivo de alcance',
              'Mensajes introducidos voluntariamente, idioma, identificador de sesión',
              'Medidas precontractuales a petición del usuario (Art. 6(1)(b))',
              'Hasta 12 meses',
            ],
            [
              'Medición anónima sin cookies (alineada CNIL)',
              'Ruta de página, idioma y origen general únicamente — sin cookies ni almacenamiento de IP o UTM',
              'Interés legítimo en medición agregada (Art. 6(1)(f)) con oposición en un clic',
              'Contadores agregados hasta 12 meses',
            ],
            [
              'Atribución de campaña e interacciones (con consentimiento)',
              'Parámetros UTM en la pestaña activa (sessionStorage) y métricas de interacción',
              'Consentimiento (Art. 6(1)(a)) — desactivado por defecto y revocable en cualquier momento',
              'Se borra al cerrar la pestaña; eventos agregados hasta 12 meses',
            ],
            [
              'Reserva opcional de citas',
              'Nombre, correo y franja elegida — solo si hace clic voluntariamente en Google Calendar',
              'Medidas precontractuales (Art. 6(1)(b))',
              'Duración de la relación de agenda y seguimiento',
            ],
          ],
        },
      },
      {
        heading: '3. Cero entrenamiento de IA y sin venta de datos',
        bullets: [
          'Nunca vendemos, alquilamos ni cedemos datos personales o listas B2B.',
          'No utilizamos píxeles publicitarios ni perfilado entre sitios web.',
          'Sus mensajes nunca se emplean para entrenar modelos de IA externos.',
        ],
      },
      {
        heading: '4. Infraestructura y encargados',
        bullets: [
          'Vercel Inc. — alojamiento web y entrega Edge (todas las librerías JavaScript están autoalojadas en akemis.com sin CDNs externos).',
          'Backend privado de Akemis (ledger.akemis.com) — CRM y analítica cifrados bajo control de Akemis.',
          'Proveedor SMTP transaccional cifrado con TLS y Google Calendar (solo bajo clic voluntario).',
        ],
      },
      {
        heading: '5. Sus derechos (RGPD y HK PDPO)',
        bullets: [
          'Acceso, rectificación, supresión, limitación, oposición y portabilidad (RGPD Arts. 15–22).',
          'Retirada del consentimiento en cualquier momento mediante «Ajustes de cookies» en el pie de página.',
          'Derecho a reclamar ante su autoridad de control (AEPD, CNIL, BfDI o PCPD en Hong Kong).',
        ],
      },
    ],
  },
  cookies: {
    slug: 'cookies',
    kicker: 'EPRIVACY Y TRANSPARENCIA DEL NAVEGADOR',
    title: 'Política de Cookies y Almacenamiento',
    metaTitle: 'Política de Cookies | Akemis Limited',
    metaDesc:
      'Inventario exacto de cookies y almacenamiento local en akemis.com: idioma estrictamente necesario, cero cookies publicitarias.',
    subtitle:
      'Akemis opera sin cookies publicitarias ni rastreadores de terceros. Este es el inventario técnico completo.',
    effectiveDate: 'Actualizado noviembre 2026',
    showConsentControls: true,
    sections: [
      {
        heading: '1. Inventario completo',
        table: {
          headers: ['Nombre', 'Tipo', 'Categoría', 'Finalidad', 'Duración'],
          rows: [
            ['akemis_lang', 'Cookie HTTP (SameSite=Lax) y localStorage', 'Estrictamente necesario', 'Recuerda el idioma elegido (ES, EN, FR, DE, ZH).', '12 meses'],
            ['akemis_consent_v1', 'localStorage', 'Estrictamente necesario', 'Guarda su preferencia de privacidad.', '12 meses'],
            ['akemis_utm_attribution_v1', 'sessionStorage', 'Analítica opcional (con consentimiento)', 'Conserva etiquetas de campaña solo en la pestaña activa si acepta.', 'Al cerrar la pestaña'],
          ],
        },
      },
      {
        heading: '2. Qué NO utilizamos',
        bullets: [
          'Sin Google Analytics, Meta Pixel, LinkedIn Insight Tag ni cookies de publicidad.',
          'Sin scripts cargados desde CDNs de terceros (todas las librerías están autoalojadas en akemis.com).',
        ],
      },
    ],
  },
  security: {
    slug: 'security',
    kicker: 'SEGURIDAD DE LA INFORMACIÓN · PRÁCTICAS ALINEADAS ISO 27001',
    title: 'Seguridad y Soberanía de Datos',
    metaTitle: 'Seguridad y Confianza | Akemis Limited',
    metaDesc:
      'Controles de ingeniería alineados con ISO 27001 y RGPD: niveles de soberanía IA, SSO fail-closed, almacenamiento privado y MCP auditado.',
    subtitle:
      'La seguridad de la información y la privacidad desde el diseño (RGPD Art. 25) rigen tanto nuestra infraestructura como cada aplicación entregada.',
    effectiveDate: 'Actualizado noviembre 2026',
    sections: [
      {
        heading: '1. Controles alineados con ISO/IEC 27001',
        paragraphs: [
          'Sin reclamar certificación ISO 27001 de terceros para akemis.com, nuestras prácticas de ingeniería siguen los controles del Anexo A de ISO/IEC 27001 y el RGPD:',
        ],
        bullets: [
          'Identidad y accesos: SSO fail-closed (Microsoft Entra ID / OAuth 2.1), RBAC estricto y privilegio mínimo.',
          'Almacenamiento privado de archivos verificado por registro — nunca URLs públicas sin control.',
          'Cifrado TLS 1.2+, secretos fuera del código fuente, tests automatizados y migraciones aditivas seguras.',
          'Trazabilidad inmutable idéntica tanto en Web UI como en herramientas MCP.',
        ],
      },
      {
        heading: '2. Niveles de soberanía IA y divulgación responsable',
        paragraphs: [
          'Ofrecemos tres niveles de despliegue: Nivel 1 (Cero LLM en producción), Nivel 2 (API empresarial sin retención con aprobación humana) y Nivel 3 (Local-First / VPC privada).',
          'Para comunicar de forma responsable cualquier vulnerabilidad, escriba a contact@akemis.com.',
        ],
      },
    ],
  },
  terms: {
    slug: 'terms',
    kicker: 'TÉRMINOS DE USO DEL SITIO WEB',
    title: 'Términos de Uso',
    metaTitle: 'Términos de Uso | Akemis Limited',
    metaDesc: 'Condiciones de acceso a akemis.com, propiedad intelectual y legislación aplicable.',
    subtitle: 'Estos Términos regulan el acceso al sitio público https://akemis.com de Akemis Limited.',
    effectiveDate: 'Actualizado noviembre 2026',
    sections: [
      {
        heading: '1. Carácter informativo y propiedad intelectual',
        paragraphs: [
          'Los contenidos, Playbooks y calculadoras ROI de akemis.com son informativos B2B y no constituyen una oferta contractual vinculante. Todo proyecto se rige por contrato MSA/SOW y DPA firmados por separado.',
          'Todos los contenidos y diseños pertenecen a Akemis Limited. Se permite su lectura y distribución interna citando la fuente.',
        ],
      },
      {
        heading: '2. Uso aceptable y legislación aplicable',
        paragraphs: [
          'Queda prohibido cualquier intento de abuso automatizado, spam o acceso no autorizado. Estos términos se rigen por las leyes de la Región Administrativa Especial de Hong Kong, sin perjuicio de normas imperativas de protección de datos aplicables en su jurisdicción.',
        ],
      },
    ],
  },
  legal: {
    slug: 'legal',
    kicker: 'AVISO LEGAL · IMPRINT · LSSI',
    title: 'Aviso Legal',
    metaTitle: 'Aviso Legal | Akemis Limited',
    metaDesc: 'Datos societarios, registro en Hong Kong y alojamiento de akemis.com (Akemis Limited).',
    subtitle: 'Información corporativa y de alojamiento oficial de akemis.com.',
    effectiveDate: 'Actualizado noviembre 2026',
    sections: [
      {
        heading: '1. Titular del sitio web',
        bullets: [
          'Razón social: Akemis Limited (亞堅美時有限公司)',
          'Forma jurídica: Private Company Limited by Shares (Hong Kong SAR, fundada en 2003)',
          'Registro Comercial de Hong Kong (BR No.): 33369576',
          `Domicilio social: ${HK_ADDR}`,
          'Contacto general, legal y protección de datos: contact@akemis.com',
        ],
      },
      {
        heading: '2. Alojamiento',
        bullets: [
          'Sitio público y Edge: Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, EE. UU. (https://vercel.com).',
          'Backend privado CRM: infraestructura administrada por Akemis Limited.',
        ],
      },
    ],
  },
}

export const DE_LEGAL_DOCS: Record<LegalSlug, LegalDoc> = {
  privacy: {
    slug: 'privacy',
    kicker: 'DATENSCHUTZ · DSGVO & HK PDPO',
    title: 'Datenschutzerklärung',
    metaTitle: 'Datenschutzerklärung | Akemis Limited',
    metaDesc:
      'Wie Akemis Limited personenbezogene Daten auf akemis.com gemäß DSGVO und HK PDPO verarbeitet und schützt.',
    subtitle:
      'Transparente Information zur Datenverarbeitung auf akemis.com — datensparsam, ohne Werbe-Tracker und ohne KI-Training auf Ihren Anfragen.',
    effectiveDate: 'Stand November 2026',
    sections: [
      {
        heading: '1. Verantwortlicher & Kontakt',
        paragraphs: [
          'Verantwortlich für die Datenverarbeitung auf https://akemis.com ist die Akemis Limited (亞堅美時有限公司), gegründet 2003 in Hongkong SAR (Hong Kong Business Registration Nr. 33369576).',
          `Geschäftsanschrift: ${HK_ADDR}.`,
          'Anfragen zum Datenschutz oder zur Wahrnehmung Ihrer Betroffenenrechte richten Sie bitte an contact@akemis.com (Antwort innerhalb von 30 Kalendertagen).',
        ],
      },
      {
        heading: '2. Verarbeitungszwecke, Rechtsgrundlagen & Speicherdauer',
        table: {
          headers: ['Aktivität', 'Datenarten', 'Rechtsgrundlage (DSGVO Art. 6)', 'Speicherdauer'],
          rows: [
            [
              'Kontaktformulare & ROI Business Case',
              'Name, geschäftliche E-Mail, Unternehmen, Thema, Zeitraum, Nachricht, Sprache',
              'Vorvertragliche Maßnahmen (Art. 6 Abs. 1 lit. b) & berechtigtes B2B-Interesse (lit. f)',
              'Bis zu 24 Monate nach letztem Kontakt oder frühere Löschung auf Anfrage',
            ],
            [
              'Anonyme, cookie-freie Seitenmessung (CNIL-konform)',
              'Seitenpfad, Sprache und grobe Herkunft — keine Cookies, keine IP-Speicherung, keine UTM-Sessiondaten',
              'Berechtigtes Interesse an aggregierter Reichweitenmessung (Art. 6 Abs. 1 lit. f) mit 1-Klick-Widerspruch',
              'Aggregierte Zähler bis zu 12 Monate',
            ],
            [
              'Kampagnen- & Interaktionsmetriken (Einwilligung)',
              'Tab-gebundene UTM-Parameter (sessionStorage) und Funktionsinteraktionen',
              'Einwilligung (Art. 6 Abs. 1 lit. a) — standardmäßig pausiert, jederzeit widerrufbar',
              'Beim Schließen des Tabs gelöscht; aggregierte Events bis 12 Monate',
            ],
            [
              'Optionale Terminbuchung',
              'Name, E-Mail und Terminwunsch — nur bei aktivem Klick zu Google Calendar',
              'Vorvertragliche Maßnahmen (Art. 6 Abs. 1 lit. b)',
              'Dauer der Termin- und Kontaktanbahnung',
            ],
          ],
        },
      },
      {
        heading: '3. Kein KI-Training, kein Datenverkauf & Auftragsverarbeiter',
        bullets: [
          'Wir verkaufen niemals Daten und nutzen keinerlei Werbe-Pixel oder Cross-Site-Tracking.',
          'Ihre Anfragen werden niemals zum Training externer KI-Modelle verwendet.',
          'Hosting über Vercel Inc. (alle JS-Bibliotheken selbst gehostet ohne Drittanbieter-CDN) und privates Akemis-CRM (ledger.akemis.com).',
        ],
      },
      {
        heading: '4. Ihre Rechte (DSGVO & HK PDPO)',
        bullets: [
          'Auskunft, Berichtigung, Löschung, Einschränkung, Widerspruch und Datenübertragbarkeit (DSGVO Art. 15–22).',
          'Jederzeitiger Widerruf über „Cookie-Einstellungen“ in der Fußzeile sowie Beschwerderecht bei einer Datenschutzaufsichtsbehörde (z. B. BfDI / Landesbehörden oder PCPD Hongkong).',
        ],
      },
    ],
  },
  cookies: {
    slug: 'cookies',
    kicker: 'EPRIVACY & SPEICHER-TRANSPARENZ',
    title: 'Cookie- & Speicherhinweis',
    metaTitle: 'Cookie-Hinweis | Akemis Limited',
    metaDesc:
      'Vollständige Übersicht aller Cookies und Browser-Speicher auf akemis.com — keine Werbe-Cookies, kein externes CDN.',
    subtitle:
      'akemis.com verwendet keine Werbe-Cookies und keine Drittanbieter-Tracker. Nachfolgend die exakte technische Liste.',
    effectiveDate: 'Stand November 2026',
    showConsentControls: true,
    sections: [
      {
        heading: '1. Vollständiges Verzeichnis',
        table: {
          headers: ['Name', 'Speicherart', 'Kategorie', 'Zweck', 'Dauer'],
          rows: [
            ['akemis_lang', 'HTTP-Cookie (SameSite=Lax) & localStorage', 'Technisch notwendig', 'Speichert Ihre gewählte Sprache.', '12 Monate'],
            ['akemis_consent_v1', 'localStorage', 'Technisch notwendig', 'Speichert Ihre Datenschutzauswahl.', '12 Monate'],
            ['akemis_utm_attribution_v1', 'sessionStorage', 'Optional (Einwilligung)', 'Speichert UTM-Parameter nur im aktiven Tab nach Zustimmung.', 'Bis Tab-Schließung'],
          ],
        },
      },
      {
        heading: '2. Was wir NICHT einsetzen',
        bullets: [
          'Kein Google Analytics, Meta Pixel, LinkedIn Insight Tag und keine Werbe-Cookies.',
          'Keine externen CDN-Skripte (alle UI- und 3D-Bibliotheken werden direkt von akemis.com ausgeliefert).',
        ],
      },
    ],
  },
  security: {
    slug: 'security',
    kicker: 'INFORMATIONSSICHERHEIT · ISO-27001-AUSGERICHTET',
    title: 'Sicherheit & Datensouveränität',
    metaTitle: 'Sicherheit & Vertrauen | Akemis Limited',
    metaDesc:
      'ISO-27001-ausgerichtete Sicherheitspraktiken bei Akemis: drei KI-Souveränitätsstufen, Fail-Closed-SSO, privater Speicher und auditiertes MCP.',
    subtitle:
      'Informationssicherheit und Privacy-by-Design (DSGVO Art. 25) prägen unsere Infrastruktur und jede ausgelieferte Eigentumsanwendung.',
    effectiveDate: 'Stand November 2026',
    sections: [
      {
        heading: '1. ISO/IEC-27001-ausgerichtete Kontrollen',
        paragraphs: [
          'Ohne eine externe ISO-27001-Zertifizierung für akemis.com selbst zu beanspruchen, orientiert sich unsere Entwicklung an ISO/IEC 27001 Anhang A:',
        ],
        bullets: [
          'Fail-Closed-SSO (Microsoft Entra ID / OAuth 2.1), striktes RBAC und Least-Privilege-Datenbankrollen.',
          'Privater Dateispeicher mit Berechtigungsprüfung pro Objekt — niemals ungeschützte öffentliche URLs.',
          'TLS 1.2+, strikte Secret-Trennung, automatisierte Testsuiten und unveränderliche Audit-Logs für Web-UI und MCP.',
        ],
      },
      {
        heading: '2. Verantwortliche Schwachstellenmeldung',
        paragraphs: [
          'Bitte melden Sie potenzielle Sicherheitslücken vertraulich an contact@akemis.com.',
        ],
      },
    ],
  },
  terms: {
    slug: 'terms',
    kicker: 'NUTZUNGSBEDINGUNGEN',
    title: 'Nutzungsbedingungen',
    metaTitle: 'Nutzungsbedingungen | Akemis Limited',
    metaDesc: 'Nutzungsbedingungen für akemis.com, Urheberrecht und anwendbares Recht.',
    subtitle: 'Diese Bedingungen regeln den Zugriff auf die öffentliche Website https://akemis.com der Akemis Limited.',
    effectiveDate: 'Stand November 2026',
    sections: [
      {
        heading: '1. Informationscharakter & Urheberrecht',
        paragraphs: [
          'Alle Playbooks, Beispiele und ROI-Rechner auf akemis.com dienen ausschließlich der allgemeinen B2B-Information und stellen kein verbindliches Angebot dar. Projektverträge erfolgen stets über separate schriftliche Vereinbarungen (MSA/SOW/AVV).',
          'Sämtliche Inhalte sind urheberrechtlich zugunsten der Akemis Limited geschützt.',
        ],
      },
      {
        heading: '2. Anwendbares Recht',
        paragraphs: [
          'Es gilt das Recht der Sonderverwaltungsregion Hongkong, unbeschadet zwingender Datenschutzvorschriften Ihrer Rechtsordnung.',
        ],
      },
    ],
  },
  legal: {
    slug: 'legal',
    kicker: 'IMPRESSUM · RECHTLICHE ANGABEN',
    title: 'Impressum',
    metaTitle: 'Impressum | Akemis Limited',
    metaDesc: 'Anbieterkennzeichnung, Handelsregister Hongkong und Hosting-Angaben für akemis.com (Akemis Limited).',
    subtitle: 'Pflichtangaben zu Herausgeber und Infrastruktur von akemis.com.',
    effectiveDate: 'Stand November 2026',
    sections: [
      {
        heading: '1. Herausgeber',
        bullets: [
          'Unternehmen: Akemis Limited (亞堅美時有限公司)',
          'Rechtsform: Private Company Limited by Shares (Hongkong SAR, gegründet 2003)',
          'Hong Kong Business Registration Nr.: 33369576',
          `Anschrift: ${HK_ADDR}`,
          'Kontakt (Allgemein, Recht & Datenschutz): contact@akemis.com',
        ],
      },
      {
        heading: '2. Hosting',
        bullets: [
          'Website & Edge-Auslieferung: Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA (https://vercel.com).',
          'Privates CRM-Backend: durch Akemis Limited betriebene Infrastruktur.',
        ],
      },
    ],
  },
}

export const ZH_HANS_LEGAL_DOCS: Record<LegalSlug, LegalDoc> = {
  privacy: {
    slug: 'privacy',
    kicker: '数据保护 · GDPR 与香港 PDPO',
    title: '隐私政策',
    metaTitle: '隐私政策 | Akemis Limited',
    metaDesc: 'Akemis Limited 如何依据欧盟 GDPR 与香港《个人资料（私隐）条例》收集、保护与保存 akemis.com 数据。',
    subtitle: '关于 akemis.com 个人数据处理的透明声明——坚持数据最小化、零广告追踪，绝不使用您的咨询训练外部 AI 模型。',
    effectiveDate: '2026 年 11 月更新',
    sections: [
      {
        heading: '1. 数据控制者与联系方式',
        paragraphs: [
          'https://akemis.com 的数据控制者为 Akemis Limited（亚坚美时有限公司，2003 年成立于香港特别行政区，商业登记证号 33369576）。',
          `注册地址：${HK_ADDR}。`,
          '如需行使 GDPR 或香港 PDPO 项下的数据权利，请联系 contact@akemis.com，我们将在 30 个自然日内回复已核验请求。',
        ],
      },
      {
        heading: '2. 处理目的、法律依据与保存期限',
        table: {
          headers: ['活动', '处理数据', '法律依据（GDPR 第 6 条）', '保存期限'],
          rows: [
            ['联系表单与 ROI 测算报告', '姓名、工作邮箱、公司、主题、周期、留言、语言', '缔约前措施（6(1)(b)）与 B2B 合法利益（6(1)(f)）', '最后互动起最长 24 个月，或应要求提前删除'],
            ['匿名无 Cookie 访问计数（参考 CNIL）', '仅页面路径、语言与粗略来源——无 Cookie、不存储 IP 或 UTM', '聚合访问统计的合法利益（6(1)(f)），支持一键拒绝', '聚合计数最长 12 个月'],
            ['来源归因与交互指标（经同意）', '当前标签页 UTM 参数（sessionStorage）及功能交互计数', '明确同意（6(1)(a)）——默认暂停，随时可撤回', '关闭标签页即清除；聚合事件最长 12 个月'],
            ['可选会议预约', '姓名、邮箱与时段——仅在主动点击外部 Google 日历预约时', '缔约前措施（6(1)(b)）', '预约与跟进周期内'],
          ],
        },
      },
      {
        heading: '3. 零 AI 训练承诺与您的权利',
        bullets: [
          '我们绝不出售数据，不使用任何第三方广告像素，也绝不使用您的咨询内容训练外部 AI 模型。',
          '所有前端库均直接自托管于 akemis.com，不调用第三方 CDN。',
          '您享有访问、更正、删除、限制处理、反对、数据可携及随时撤回同意的权利，并可向欧盟监管机构或香港个人资料私隐专员公署（PCPD）申诉。',
        ],
      },
    ],
  },
  cookies: {
    slug: 'cookies',
    kicker: '电子隐私与浏览器存储透明说明',
    title: 'Cookie 与浏览器存储说明',
    metaTitle: 'Cookie 说明 | Akemis Limited',
    metaDesc: 'akemis.com 使用的全部 Cookie 与本地存储完整清单——无广告追踪器。',
    subtitle: '本站不使用任何广告 Cookie 或第三方跨站追踪器，以下为全部浏览器存储项。',
    effectiveDate: '2026 年 11 月更新',
    showConsentControls: true,
    sections: [
      {
        heading: '1. 存储清单',
        table: {
          headers: ['名称', '存储类型', '类别', '用途', '期限'],
          rows: [
            ['akemis_lang', 'HTTP Cookie (SameSite=Lax) 与 localStorage', '严格必要', '记住您选择的界面语言。', '12 个月'],
            ['akemis_consent_v1', 'localStorage', '严格必要', '记录您的隐私偏好设置。', '12 个月'],
            ['akemis_utm_attribution_v1', 'sessionStorage', '可选统计（需同意）', '仅在您同意后于当前标签页保留 UTM 来源标签。', '关闭标签页自动删除'],
          ],
        },
      },
    ],
  },
  security: {
    slug: 'security',
    kicker: '信息安全与信任 · 对齐 ISO 27001 实践',
    title: '安全与数据主权中心',
    metaTitle: '安全与信任 | Akemis Limited',
    metaDesc: 'Akemis 对齐 ISO 27001 与 GDPR 的工程安全实践、三级数据主权架构与 MCP 安全边界。',
    subtitle: '信息安全与默认隐私保护（GDPR 第 25 条）贯穿我们的基础设施与每一套交付应用。',
    effectiveDate: '2026 年 11 月更新',
    sections: [
      {
        heading: '1. 对齐 ISO/IEC 27001 的工程控制',
        paragraphs: [
          '（注：本站不宣称第三方 ISO 27001 认证，所有工程实践与客户交付均参照 ISO/IEC 27001 附录 A 控制域设计。）',
        ],
        bullets: [
          '身份与权限：默认拒绝型 SSO（Microsoft Entra ID / OAuth 2.1）、严格 RBAC 与最小权限数据库角色。',
          '私有对象存储：文件按记录校验权限，绝不使用公开无鉴权链接。',
          '端到端 TLS 1.2+、密钥严禁入库、自动化测试与不可篡改审计日志同时覆盖 Web UI 与 MCP 工具。',
        ],
      },
      {
        heading: '2. 负责任漏洞披露',
        paragraphs: ['如发现安全隐患，请发送技术细节至 contact@akemis.com。'],
      },
    ],
  },
  terms: {
    slug: 'terms',
    kicker: '网站使用条款',
    title: '使用条款',
    metaTitle: '使用条款 | Akemis Limited',
    metaDesc: '访问 akemis.com 的条款、知识产权与适用法律。',
    subtitle: '本条款适用于由 Akemis Limited 运营的公开网站 https://akemis.com。',
    effectiveDate: '2026 年 11 月更新',
    sections: [
      {
        heading: '1. 信息性质与知识产权',
        paragraphs: [
          '本站发布的指南、架构示例及 ROI 测算仅供 B2B 参考，不构成具有约束力的商业要约；具体项目均以双方另行签署的正式合同（MSA/SOW/DPA）为准。',
          '本站所有原创文字、设计与代码归 Akemis Limited 所有。',
        ],
      },
      {
        heading: '2. 适用法律',
        paragraphs: ['本条款受香港特别行政区法律管辖，同时不影响您所在司法辖区强制性数据保护法律的适用。'],
      },
    ],
  },
  legal: {
    slug: 'legal',
    kicker: '法律声明 · 企业主体信息',
    title: '法律声明',
    metaTitle: '法律声明 | Akemis Limited',
    metaDesc: 'akemis.com 的运营主体 Akemis Limited（香港）注册与托管信息。',
    subtitle: 'Akemis Limited 官方发布与基础设施披露信息。',
    effectiveDate: '2026 年 11 月更新',
    sections: [
      {
        heading: '1. 运营主体',
        bullets: [
          '公司名称：Akemis Limited（亞堅美時有限公司）',
          '法律形式：香港私人股份有限公司（成立于 2003 年）',
          '香港商业登记证号（BR No.）：33369576',
          `注册地址：${HK_ADDR}`,
          '通用、法务与隐私联系邮箱：contact@akemis.com',
        ],
      },
      {
        heading: '2. 托管基础设施',
        bullets: [
          '公开网站与边缘节点：Vercel Inc.（https://vercel.com）。',
          '内部 CRM 与统计后端：由 Akemis Limited 自主管理的私有基础设施。',
        ],
      },
    ],
  },
}

export const ZH_HANT_LEGAL_DOCS: Record<LegalSlug, LegalDoc> = {
  privacy: {
    slug: 'privacy',
    kicker: '資料保護 · GDPR 與香港 PDPO',
    title: '隱私權政策',
    metaTitle: '隱私權政策 | Akemis Limited',
    metaDesc: 'Akemis Limited 如何依據歐盟 GDPR 與香港《個人資料（私隱）條例》保護 akemis.com 資料。',
    subtitle: '關於 akemis.com 個人資料處理的透明聲明——堅持資料最小化、零廣告追蹤，絕不以您的諮詢訓練外部 AI 模型。',
    effectiveDate: '2026 年 11 月更新',
    sections: [
      {
        heading: '1. 資料控制者與聯絡方式',
        paragraphs: [
          'https://akemis.com 的資料控制者為 Akemis Limited（亞堅美時有限公司，2003 年成立於香港特別行政區，商業登記證號 33369576）。',
          `註冊地址：${HK_ADDR}。`,
          '如需行使 GDPR 或香港 PDPO 權限，請聯繫 contact@akemis.com，我們將於 30 個日曆日內回覆已驗證請求。',
        ],
      },
      {
        heading: '2. 處理目的、法律依據與保存期限',
        table: {
          headers: ['活動', '處理資料', '法律依據（GDPR 第 6 條）', '保存期限'],
          rows: [
            ['聯絡表單與 ROI 試算報告', '姓名、工作信箱、公司、主題、時程、訊息、語言', '締約前措施（6(1)(b)）與 B2B 合法利益（6(1)(f)）', '最後互動起最長 24 個月，或依要求提前刪除'],
            ['匿名無 Cookie 存取計數（參考 CNIL）', '僅頁面路徑、語言與粗略來源——無 Cookie、不儲存 IP 或 UTM', '彙總統計之合法利益（6(1)(f)），支援一鍵拒絕', '彙總計數最長 12 個月'],
            ['來源歸因與互動指標（經同意）', '目前分頁 UTM 參數（sessionStorage）及功能互動計數', '明確同意（6(1)(a)）——預設暫停，隨時可撤回', '關閉分頁即清除；彙總事件最長 12 個月'],
            ['可選會議預約', '姓名、信箱與時段——僅於主動點擊外部 Google 日曆預約時', '締約前措施（6(1)(b)）', '預約與後續跟進期間'],
          ],
        },
      },
      {
        heading: '3. 零 AI 訓練承諾與您的權利',
        bullets: [
          '我們絕不出售資料，不使用任何第三方廣告像素，也絕不使用您的諮詢訓練外部 AI 模型。',
          '所有前端程式庫均直接自託管於 akemis.com，不呼叫第三方 CDN。',
          '您享有查閱、更正、刪除、限制處理、反對、資料可攜及隨時撤回同意之權利，並可向歐盟監管機關或香港個人資料私隱專員公署（PCPD）申訴。',
        ],
      },
    ],
  },
  cookies: {
    slug: 'cookies',
    kicker: '電子隱私與瀏覽器儲存透明說明',
    title: 'Cookie 與瀏覽器儲存說明',
    metaTitle: 'Cookie 說明 | Akemis Limited',
    metaDesc: 'akemis.com 使用的全部 Cookie 與本地儲存完整清單——無廣告追蹤器。',
    subtitle: '本站不使用任何廣告 Cookie 或第三方跨站追蹤器，以下為全部瀏覽器儲存項。',
    effectiveDate: '2026 年 11 月更新',
    showConsentControls: true,
    sections: [
      {
        heading: '1. 儲存清單',
        table: {
          headers: ['名稱', '儲存類型', '類別', '用途', '期限'],
          rows: [
            ['akemis_lang', 'HTTP Cookie (SameSite=Lax) 與 localStorage', '嚴格必要', '記住您選擇的介面語言。', '12 個月'],
            ['akemis_consent_v1', 'localStorage', '嚴格必要', '記錄您的隱私偏好設定。', '12 個月'],
            ['akemis_utm_attribution_v1', 'sessionStorage', '可選統計（需同意）', '僅於您同意後在目前分頁保留 UTM 來源標籤。', '關閉分頁自動刪除'],
          ],
        },
      },
    ],
  },
  security: {
    slug: 'security',
    kicker: '資訊安全與信任 · 對齊 ISO 27001 實踐',
    title: '安全與資料主權中心',
    metaTitle: '安全與信任 | Akemis Limited',
    metaDesc: 'Akemis 對齊 ISO 27001 與 GDPR 的工程安全實踐、三級資料主權架構與 MCP 安全邊界。',
    subtitle: '資訊安全與預設隱私保護（GDPR 第 25 條）貫穿我們的基礎設施與每套交付應用。',
    effectiveDate: '2026 年 11 月更新',
    sections: [
      {
        heading: '1. 對齊 ISO/IEC 27001 的工程控制',
        paragraphs: [
          '（註：本站不宣稱第三方 ISO 27001 認證，所有工程實踐與客戶交付均參照 ISO/IEC 27001 附錄 A 控制域設計。）',
        ],
        bullets: [
          '身份與權限：預設拒絕型 SSO（Microsoft Entra ID / OAuth 2.1）、嚴格 RBAC 與最小權限資料庫角色。',
          '私有物件儲存：檔案按紀錄校驗權限，絕不使用公開無鑑權連結。',
          '端對端 TLS 1.2+、金鑰嚴禁入庫、自動化測試與不可竄改稽核日誌同時覆蓋 Web UI 與 MCP 工具。',
        ],
      },
      {
        heading: '2. 負責任漏洞揭露',
        paragraphs: ['如發現安全隱憂，請寄送技術細節至 contact@akemis.com。'],
      },
    ],
  },
  terms: {
    slug: 'terms',
    kicker: '網站使用條款',
    title: '使用條款',
    metaTitle: '使用條款 | Akemis Limited',
    metaDesc: '存取 akemis.com 之條款、智慧財產權與準據法。',
    subtitle: '本條款適用於由 Akemis Limited 營運之公開網站 https://akemis.com。',
    effectiveDate: '2026 年 11 月更新',
    sections: [
      {
        heading: '1. 資訊性質與智慧財產權',
        paragraphs: [
          '本站發布之指南、架構範例與 ROI 試算僅供 B2B 參考，不構成具拘束力之商業要約；具體專案均以雙方另行簽署之正式合約（MSA/SOW/DPA）為準。',
          '本站所有原創文字、設計與程式碼歸 Akemis Limited 所有。',
        ],
      },
      {
        heading: '2. 準據法',
        paragraphs: ['本條款受香港特別行政區法律管轄，且不影響您所在司法管轄區強制性資料保護法律之適用。'],
      },
    ],
  },
  legal: {
    slug: 'legal',
    kicker: '法律聲明 · 企業主體資訊',
    title: '法律聲明',
    metaTitle: '法律聲明 | Akemis Limited',
    metaDesc: 'akemis.com 之營運主體 Akemis Limited（香港）註冊與託管資訊。',
    subtitle: 'Akemis Limited 官方發布與基礎設施揭露資訊。',
    effectiveDate: '2026 年 11 月更新',
    sections: [
      {
        heading: '1. 營運主體',
        bullets: [
          '公司名稱：Akemis Limited（亞堅美時有限公司）',
          '法律形式：香港私人股份有限公司（成立於 2003 年）',
          '香港商業登記證號（BR No.）：33369576',
          `註冊地址：${HK_ADDR}`,
          '通用、法務與隱私聯絡信箱：contact@akemis.com',
        ],
      },
      {
        heading: '2. 託管基礎設施',
        bullets: [
          '公開網站與邊緣節點：Vercel Inc.（https://vercel.com）。',
          '內部 CRM 與統計後端：由 Akemis Limited 自主管理之私有基礎設施。',
        ],
      },
    ],
  },
}
