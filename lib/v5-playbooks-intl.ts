import type { PlaybooksBundle } from './v5-playbooks'

export const ES_PLAYBOOKS_BUNDLE: PlaybooksBundle = {
  navMcp: 'Operable IA (MCP)',
  navPlaybooks: 'Playbooks',

  patternsKicker: 'PROBADO EN CAMPO · ARQUITECTURAS ANONIMIZADAS',
  patternsH2: 'Plataformas internas reales — sin impuesto por usuario',
  patternsSub:
    'Construidas para equipos internacionales donde el SaaS genérico choca con permisos, costes por asiento o hojas de cálculo. Sin marcas de terceros — solo arquitecturas entregadas.',
  patternsCta: 'Explorar todos los Playbooks →',
  patterns: [
    {
      category: 'Conocimiento y Cumplimiento',
      badge: 'Producción · MCP',
      title: 'Wiki corporativo y Hub ISO 27001 propio',
      line: 'Almacenamiento privado por página, SSO sin contraseña para auditores y redacción IA con citas.',
      slug: 'unified-internal-platforms',
    },
    {
      category: 'RR. HH. y Talento',
      badge: 'Producción · MCP',
      title: 'Objetivos, 1:1 y ATS de selección propio',
      line: 'Límites por oficina regional, validaciones independientes de RR. HH. y SSO fail-closed.',
      slug: 'unified-internal-platforms',
    },
    {
      category: 'Operaciones Financieras',
      badge: 'En vivo · Sistema propio',
      title: 'Ledger multidivisa y conciliación bancaria',
      line: 'Conciliación multibanco automatizada, portal de colaboradores, 855+ tests y MCP activo.',
      slug: 'multi-currency-finance-ledger',
    },
    {
      category: 'Modernización ERP',
      badge: 'Piloto activo · UE',
      title: 'Compañero ERP y captura de pedidos',
      line: 'Mantiene intacto el ERP fiscal mientras añade flujos web y mensajería modernos.',
      slug: 'erp-companion-without-rip-and-replace',
    },
  ],

  mcpKicker: 'LA VENTAJA POST-SAAS · MCP NATIVO',
  mcpH2: 'No solo sustituya SaaS — haga su aplicación operable por IA',
  mcpSub:
    'Cada aplicación propiedad del cliente que construye Akemis expone una única capa de negocio auditada tanto a una interfaz Web clara como a un servidor MCP autenticado, permitiendo operar procesos transversales desde Claude o ChatGPT bajo los mismos permisos RBAC.',
  uiPaneLabel: 'Web App Propia · Estructurada y Determinista',
  chatPaneLabel: 'Misma App vía Claude / ChatGPT · MCP Autenticado',
  toolsLabel: 'Llamadas MCP autorizadas ejecutadas',
  guardrailNote:
    'Misma identidad OAuth de usuario, mismos permisos de oficina/rol, cálculo determinista y registro de auditoría idéntico entre UI y chat.',
  scenarios: [
    {
      id: 'finance',
      tab: 'Finanzas y Ledger',
      uiTitle: 'Conciliación multidivisa y facturación',
      uiRows: [
        { label: 'FAC-2026-0148 · EUR', value: 'Conciliada · Banco A', status: 'Cruce automático' },
        { label: 'FAC-2026-0151 · USD', value: 'Revisión FX · 9d', status: 'Sin conciliar' },
        { label: 'Lote colaboradores · Nov', value: '18 pagos', status: 'Pendiente firma CFO' },
      ],
      chatPrompt:
        '«Cruza las facturas impagadas en EUR y USD con los extractos bancarios de esta semana, marca las vencidas > 7 días y prepara borradores de seguimiento sin enviarlos.»',
      mcpTools: ['invoices_list(UNPAID)', 'reconciliation_unmatched()', 'email_drafts_create()'],
      chatOutcome:
        'Cruza 2 bancos y 47 facturas en 6 segundos, aísla la diferencia de cambio y guarda 1 borrador listo para revisión humana.',
    },
    {
      id: 'compliance',
      tab: 'Wiki e ISO 27001',
      uiTitle: 'Base de conocimiento + Hub de cumplimiento',
      uiRows: [
        { label: 'Política de acceso v3.2', value: 'ISO A.5.15', status: 'Verificada · T4' },
        { label: 'Revisión proveedor Cloud', value: 'Riesgo bajo', status: 'Vence en 12d' },
        { label: 'SOP Onboarding UE/HK', value: 'Wiki', status: 'Publicada' },
      ],
      chatPrompt:
        '«Identifica los controles ISO 27001 con evidencias de más de 90 días, recupera las políticas asociadas del wiki y prepara el resumen para auditoría.»',
      mcpTools: ['isms_controls_due()', 'wiki_search(iso27001)', 'isms_report_draft()'],
      chatOutcome:
        'Conecta cumplimiento y documentación interna en una sola conversación — imposible de consolidar manualmente entre SaaS aislados.',
    },
    {
      id: 'hr',
      tab: 'RR. HH. y Objetivos',
      uiTitle: 'Objetivos, 1:1 y gestión de talento',
      uiRows: [
        { label: 'Validaciones T4 · EMEA', value: '42 / 48', status: '6 pendientes' },
        { label: 'Cobertura 1:1 · Ops', value: '91 %', status: 'Al día' },
        { label: 'Vacante · Lead Sistemas', value: '3 finalistas', status: 'SSO por rol' },
      ],
      chatPrompt:
        '«Resume el avance de objetivos T4 de mi oficina regional, señala quién no tiene 1:1 en 30 días y prepara puntos de agenda.»',
      mcpTools: ['goals_office_summary()', 'one_on_ones_coverage(30d)'],
      chatOutcome:
        'Estrictamente acotado al perímetro SSO del responsable — cero fugas entre oficinas y resumen ejecutivo al instante.',
    },
  ],
  sovereigntyHeading: '¿Preocupado por exponer datos a LLMs? Elija su nivel de soberanía:',
  sovereigntyLinkLabel: 'Ver arquitectura de Seguridad y Privacidad →',
  tiers: [
    {
      badge: 'Nivel 1 · Por defecto',
      title: 'Cero LLM en ejecución',
      llmTouch: '0 bytes enviados a un LLM en producción',
      summary: 'La IA acelera solo la ingeniería. La app en producción es código 100 % determinista + Postgres en su nube.',
    },
    {
      badge: 'Nivel 2 · Supervisado',
      title: 'API Cero Retención',
      llmTouch: 'Solo extracción acotada · Sin entrenamiento',
      summary: 'APIs empresariales UE/EE. UU. sin retención para leer PDFs o pedidos, con cálculo determinista y firma humana.',
    },
    {
      badge: 'Nivel 3 · Privado',
      title: 'Local-First / VPC Privada',
      llmTouch: 'Ejecución en infraestructura bajo su control',
      summary: 'Modelos abiertos locales que mantienen planos, grabaciones o expedientes sensibles dentro de su red.',
    },
  ],

  featuredKicker: 'PLAYBOOKS DE CAMPO · GUÍAS EJECUTIVAS Y CASOS',
  featuredH2: 'Guías prácticas para dirección general, finanzas y operaciones',
  featuredAllBtn: 'Abrir biblioteca completa de Playbooks →',
  readPlaybookLabel: 'Leer playbook →',

  hubKicker: 'PLAYBOOKS DE CAMPO AKEMIS · BIBLIOTECA PERMANENTE',
  hubTitle: 'Playbooks de Campo y Patrones de Arquitectura',
  hubSub:
    'Guías breves e intemporales nacidas de entregas reales — sobre software operable por IA (MCP), soberanía de datos, economía «mantener vs. construir» y patrones anonimizados.',
  confidentialNote:
    'Todos los casos están estrictamente anonimizados bajo NDA y sin citar marcas SaaS de terceros.',
  filterAll: 'Todos los Playbooks (6)',
  filterBriefs: 'Guías Ejecutivas (3)',
  filterCases: 'Patrones de Caso (3)',
  backHome: '← Volver a Akemis',
  backHub: '← Todos los Playbooks',
  printBtn: 'Imprimir / Guardar PDF',
  takeawaysLabel: 'Claves ejecutivas',
  nextPlaybooksLabel: 'Seguir leyendo',
  ctaBannerTitle: '¿Alguno de estos patrones coincide con su cuello de botella actual?',
  ctaBannerSub:
    'Empiece con una llamada breve — le diremos con franqueza si conviene mantener su SaaS, rodearlo de un compañero + MCP o sustituirlo por software propio.',
  ctaBannerContact: 'Definir un proyecto →',
  rdBadge: 'Laboratorio I+D activo',
  rdText:
    'Línea experimental en curso: estimación de horas de taller desde planos técnicos (CAD/PDF calibrados con históricos reales) bajo NDA estricto y datos sintéticos aislados.',

  diagnostic: {
    kicker: 'AUTODIAGNÓSTICO EN 60 SEGUNDOS',
    title: '¿Mantener su SaaS, rodearlo o sustituirlo?',
    subtitle: 'Marque las afirmaciones que describen hoy a su equipo:',
    questions: [
      { id: 'seats', text: 'La factura por licencia sube cada vez que añade personal o usuarios ocasionales', weight: 2 },
      { id: 'excel', text: 'El equipo exporta a hojas de cálculo cada semana para aplicar reglas o márgenes reales', weight: 2 },
      { id: 'champion', text: 'Cuenta con 1 usuario interno motivado para definir un flujo de trabajo mejor', weight: 2 },
      { id: 'erp', text: 'Su ERP contable o fiscal funciona bien y NO debe tocarse', weight: 1 },
      { id: 'mcp', text: 'La dirección quiere consultar y operar procesos con seguridad desde Claude o ChatGPT', weight: 1 },
    ],
    yesLabel: 'Sí',
    noLabel: 'No',
    resultKeep: {
      badge: 'Recomendación: Mantener SaaS estándar',
      title: 'Siga con sus herramientas actuales por ahora',
      advice:
        'Si el coste por asiento es moderado y las hojas de cálculo no frenan la operación, el desarrollo a medida es prematuro.',
    },
    resultWrap: {
      badge: 'Recomendación: Aplicación Compañera + MCP Nativo',
      title: 'Conserve el núcleo — elimine solo la capa de fricción',
      advice:
        'Deje intacto su ERP contable y despliegue en 2–4 semanas una app compañera propia + servidor MCP sobre el cuello de botella concreto.',
    },
    resultSwap: {
      badge: 'Recomendación: Sustitución por Software Propio',
      title: 'Alto ROI a 36 meses con plataforma propia + MCP',
      advice:
        'Costes crecientes por usuario, lógica en hojas de cálculo y un usuario líder interno: candidato ideal para un prototipo sandbox en 10 días.',
    },
    ctaBtn: 'Comentar este resultado con Akemis →',
  },

  decisionCard: {
    badge: 'Ejemplo real · Formato estricto de 1 página',
    title: 'Ficha de Decisión #04 — Bloqueo de Abonos y Conciliación',
    meta: 'Lectura: 90 segundos · Concisa, verificable, cero relleno IA',
    triggerLabel: '1. Disparador y objetivo',
    triggerText:
      'Cuando finanzas emite un abono parcial sobre una factura EUR cobrada, el saldo neto se ajusta automáticamente sin alterar jamás el PDF fiscal bloqueado.',
    rulesLabel: '2. Reglas de negocio exactas y casos límite',
    rules: [
      'El importe del abono nunca puede superar el saldo pendiente sin acreditar de la factura original.',
      'Numeración secuencial fiscal estricta (CN-AAAA-NNNN); prohibido borrar tras la emisión.',
      'La conciliación multidivisa conserva la moneda de la factura y registra aparte la diferencia de cambio.',
      'Solo el rol ADMIN puede emitir; la herramienta MCP crea únicamente un BORRADOR para firma en UI.',
    ],
    outOfScopeLabel: '3. Explícitamente fuera de alcance en este ciclo',
    outOfScope: 'Emisión automática de transferencias bancarias y exportación masiva de IVA (siguiente ciclo).',
    checksLabel: '4. Verificación en sandbox (3 minutos)',
    checks: [
      'Intentar un abono superior a la factura → bloqueado mostrando el saldo exacto disponible.',
      'Emitir abono parcial válido → saldo actualizado + registro de auditoría inmutable.',
      'Lanzar vía Claude MCP → genera solo BORRADOR visible en la bandeja de aprobación.',
    ],
  },

  entries: [
    {
      slug: 'ai-operable-apps-mcp',
      kind: 'brief',
      kindLabel: 'Guía Ejecutiva',
      readTime: '4 min',
      tag: 'MCP Nativo',
      title: 'Cómo hacer sus aplicaciones de negocio operables por IA (Guía MCP para CEOs)',
      metaTitle: 'Aplicaciones de negocio operables por IA (MCP) | Akemis Playbooks',
      metaDesc:
        'Cómo el protocolo MCP permite operar finanzas, RR. HH. y cumplimiento desde Claude o ChatGPT con los mismos permisos RBAC.',
      summary:
        'Sustituir software por asiento ahorra costes. Hacer que la nueva aplicación sea operable desde Claude o ChatGPT transforma cómo trabaja la empresa.',
      keyTakeaways: [
        'Una sola capa de negocio auditada alimenta tanto la Web UI estructurada como las herramientas MCP.',
        'El chat conecta módulos distintos (Finanzas + Cumplimiento + Wiki) imposibles de cruzar en SaaS aislados.',
        'Seguridad intacta: cada llamada MCP respeta identidad OAuth, permisos RBAC y borradores con aprobación humana.',
      ],
      sections: [
        {
          heading: 'Por qué decepcionan los «copilotos» de SaaS tradicionales',
          paragraphs: [
            'La mayoría de proveedores añaden un chatbot de pago por usuario encerrado en un único silo. Resume una ficha, pero no puede cruzar una factura impagada con un extracto bancario, revisar cumplimiento y preparar un borrador validado.',
          ],
        },
        {
          heading: 'El patrón de doble interfaz: Web UI + MCP autenticado',
          paragraphs: [
            'En las aplicaciones construidas por Akemis, las reglas viven en una capa de servicios tipada y probada que sirve simultáneamente a:',
          ],
          bullets: [
            'Una Web UI rápida y determinista para el trabajo diario y las aprobaciones.',
            'Un servidor MCP Streamable HTTP protegido con OAuth 2.1 / SSO para operar desde Claude o ChatGPT.',
          ],
        },
        {
          heading: 'Controles diseñados para CFOs y DPOs',
          bullets: [
            'Perímetro estricto: cada usuario ve en el chat exactamente lo mismo que en su sesión web.',
            'Matemática determinista: la IA orquesta; totales, márgenes y reglas fiscales corren en código auditado.',
            'Escrituras en borrador: acciones sensibles exigen siempre confirmación humana explícita.',
          ],
        },
      ],
    },
    {
      slug: 'data-sovereignty-tiers',
      kind: 'brief',
      kindLabel: 'Guía Ejecutiva',
      readTime: '3 min',
      tag: 'RGPD y Privacidad',
      title: 'Privacidad de datos e IA empresarial: elija su nivel de soberanía',
      metaTitle: 'Soberanía de datos y privacidad LLM | Akemis Playbooks',
      metaDesc:
        'Cómo aprovechar la velocidad de ingeniería con IA sin exponer precios, nóminas o datos financieros a modelos externos.',
      summary:
        'El mayor mito del desarrollo asistido por IA es creer que los datos reales deben enviarse a un LLM. En el 80 % de los proyectos, cero bytes tocan un modelo en producción.',
      keyTakeaways: [
        'Separe «construido con IA» (velocidad de entrega) de «ejecutado con IA» (llamadas en producción).',
        'Elija entre 3 niveles explícitos de soberanía antes de escribir código.',
        'Consolidar SaaS fragmentados en software propio reduce drásticamente su lista de subencargados RGPD.',
      ],
      sections: [
        {
          heading: 'Nivel 1 — Cero LLM en ejecución (Por defecto)',
          paragraphs: [
            'La IA acelera a nuestros ingenieros al diseñar, programar y crear pruebas. Una vez desplegada en su nube, la aplicación es 100 % código determinista y Postgres: ningún dato real sale hacia modelos externos.',
          ],
        },
        {
          heading: 'Nivel 2 — API Empresarial Cero Retención',
          paragraphs: [
            'Cuando la IA aporta valor directo en producción (leer PDFs de proveedores o mensajes de pedidos), solo los fragmentos necesarios pasan por APIs empresariales UE/EE. UU. con cero retención y cero entrenamiento, verificados por código determinista y aprobación humana.',
          ],
        },
        {
          heading: 'Nivel 3 — Local-First / VPC Privada',
          paragraphs: [
            'Para planos industriales, expedientes confidenciales o transcripción local, modelos abiertos e índices vectoriales locales operan íntegramente en su propia VPC o hardware dedicado.',
          ],
        },
      ],
    },
    {
      slug: 'build-vs-keep-saas',
      kind: 'brief',
      kindLabel: 'Guía Ejecutiva',
      readTime: '4 min',
      tag: 'Marco de Decisión',
      title: 'Mantener o construir: cómo definimos aplicaciones propias sin burocracia',
      metaTitle: 'Mantener vs. Construir y Fichas de Decisión | Akemis Playbooks',
      metaDesc:
        'Cuándo NO desarrollar a medida, por qué entender el proceso importa más que programar rápido y cómo funcionan nuestras Fichas de Decisión de 1 página.',
      summary:
        'La IA redujo el tiempo de programación entre 5× y 10×. Eso reveló el verdadero cuello de botella: definir con claridad las reglas operativas reales y saber cuándo mantener un SaaS estándar.',
      keyTakeaways: [
        'Mantenga herramientas estándar cuando encajen limpiamente y sin escalada de licencias.',
        'Todo proyecto exitoso requiere 1 usuario interno comprometido que valide pantallas reales.',
        'Fichas de Decisión estrictas de 1 página + sandbox en 48–72 h evitan tanto especificaciones interminables como prototipos frágiles.',
      ],
      sections: [
        {
          heading: 'Cuándo NO construir software a medida',
          bullets: [
            'Herramientas estandarizadas (correo, nóminas reguladas, contabilidad general) donde el SaaS ya es imbatible.',
            'Equipos pequeños con bajo gasto en licencias y mínimos rodeos en hojas de cálculo.',
            'Iniciativas sin un usuario operativo dispuesto a dedicar 30 minutos semanales a probar pantallas reales.',
          ],
        },
        {
          heading: 'Claridad operativa en 1 sola página',
          paragraphs: [
            'Para alinear negocio e ingeniería sin documentos inflados por IA, cada iteración parte de una Ficha de Decisión de 1 página legible en 90 segundos:',
          ],
        },
      ],
      showDecisionCard: true,
    },
    {
      slug: 'unified-internal-platforms',
      kind: 'case',
      kindLabel: 'Patrón de Caso',
      readTime: '3 min',
      tag: 'Sustitución SaaS',
      title: 'Unificar Wiki, Desempeño y Cumplimiento ISO 27001 en plataformas propias',
      metaTitle: 'Patrón: Wiki, RR. HH. y Cumplimiento propios | Akemis Playbooks',
      metaDesc:
        'Cómo sustituir suscripciones por asiento de documentación, evaluación, selección y cumplimiento ISO 27001 por módulos propios con SSO y MCP.',
      summary:
        'Las empresas de servicios suelen acumular 4 suscripciones por usuario para documentación, evaluaciones, selección y cumplimiento ISO 27001 — duplicando directorios y permisos.',
      keyTakeaways: [
        'Un único SSO fail-closed y un directorio común eliminan la gestión duplicada de cuentas.',
        'Almacenamiento privado verificado por registro evita fugas por enlaces públicos.',
        'Herramientas MCP nativas permiten auditar políticas y evidencias directamente desde el chat.',
      ],
      sections: [
        {
          heading: 'Qué aporta una arquitectura modular propia',
          bullets: [
            'Base de conocimiento propia: espacios jerárquicos, edición colaborativa, permisos por página y MCP autenticado.',
            'Plataforma de objetivos y 1:1: múltiples roles, límites por oficina regional, validaciones independientes de RR. HH. e historial inmutable.',
            'ATS de selección y asignación: archivo histórico en solo lectura para migración limpia y escaneo antivirus de adjuntos.',
            'Hub ISO 27001 y RGPD: controles, políticas, evidencias, riesgos, proveedores y acceso sin contraseña para auditores externos.',
          ],
        },
      ],
    },
    {
      slug: 'multi-currency-finance-ledger',
      kind: 'case',
      kindLabel: 'Patrón de Caso',
      readTime: '3 min',
      tag: 'Desde cero',
      title: 'Gestionar facturación multidivisa y conciliación bancaria con código propio',
      metaTitle: 'Patrón: Ledger Financiero Multidivisa y MCP | Akemis Playbooks',
      metaDesc:
        'Cómo funciona nuestro propio sistema de facturación multidivisa, conciliación multibanco, portal de colaboradores y MCP.',
      summary:
        'En lugar de encadenar 4 suscripciones financieras y hojas de cálculo, construimos nuestro propio ledger operativo desde cero — y dirigimos nuestra empresa sobre él a diario.',
      keyTakeaways: [
        'La conciliación multibanco multidivisa elimina horas de cuadre manual cada mes.',
        'Más de 855 pruebas automatizadas y puertas CI aisladas protegen cada despliegue.',
        'Operación dual mediante Web UI estructurada y servidor MCP Streamable HTTP.',
      ],
      sections: [
        {
          heading: 'Arquitectura probada en operación real Europa / Hong Kong',
          bullets: [
            'Facturación multidivisa, abonos bloqueados, seguimiento de cambio y paquete de auditoría anual.',
            'Ingesta automatizada de extractos bancarios con revisión humana de excepciones.',
            'Portal de colaboradores con acceso magic-link, datos bancarios enmascarados y solicitudes verificadas.',
            'Capa de operaciones compartida expuesta vía MCP autenticado.',
          ],
        },
      ],
    },
    {
      slug: 'erp-companion-without-rip-and-replace',
      kind: 'case',
      kindLabel: 'Patrón de Caso',
      readTime: '3 min',
      tag: 'Compañero ERP',
      title: 'Conserve su ERP fiscal y elimine únicamente la fricción diaria',
      metaTitle: 'Patrón: Compañero ERP y automatización de pedidos | Akemis Playbooks',
      metaDesc:
        'Cómo modernizar recepción de pedidos, planificación de lotes y alertas de stock sin sustituir un ERP fiscal que ya funciona.',
      summary:
        'Muchas pymes frenan su digitalización por miedo a tocar su ERP contable. A menudo la mejor estrategia es mantener el núcleo fiscal intacto y envolverlo con una capa operativa moderna.',
      keyTakeaways: [
        'Cero riesgo sobre la contabilidad reglamentaria y la facturación fiscal existente.',
        'Automatiza los cuellos reales: pedidos por mensajería, planificación de producción y alertas de stock.',
        'Validado con datos sintéticos en infraestructura europea antes de tocar canales reales.',
      ],
      sections: [
        {
          heading: 'Arquitectura compañera de bajo riesgo',
          bullets: [
            'API oficial de mensajería que convierte pedidos desestructurados en borradores verificados.',
            'Pantallas web limpias para planificación de lotes, stock mínimo y confirmación humana.',
            'Ningún asiento llega al ERP fiscal sin validación explícita del operador.',
          ],
        },
      ],
    },
  ],
}

export const DE_PLAYBOOKS_BUNDLE: PlaybooksBundle = {
  navMcp: 'KI-Steuerbar (MCP)',
  navPlaybooks: 'Praxis-Playbooks',

  patternsKicker: 'IN DER PRAXIS BEWÄHRT · ANONYMISIERTE ARCHITEKTUREN',
  patternsH2: 'Echte interne Plattformen — ohne Pro-Platz-Steuer',
  patternsSub:
    'Entwickelt für internationale Teams, bei denen Standard-SaaS an Berechtigungen, Lizenzkosten oder Excel-Workarounds scheitert. Ohne Drittanbieter-Marken — reine Lieferarchitektur.',
  patternsCta: 'Alle Praxis-Playbooks öffnen →',
  patterns: [
    {
      category: 'Wissen & Compliance',
      badge: 'Produktiv · MCP',
      title: 'Eigenes Firmen-Wiki & ISO-27001-Hub',
      line: 'Privater Dateispeicher pro Seite, passwortloses Prüfer-SSO und quellenbasiertes KI-Authoring.',
      slug: 'unified-internal-platforms',
    },
    {
      category: 'HR & Recruiting',
      badge: 'Produktiv · MCP',
      title: 'Ziele, 1:1-Reviews & eigenes ATS',
      line: 'Standortgrenzen, unabhängige HR-Freigaben und Fail-Closed-SSO.',
      slug: 'unified-internal-platforms',
    },
    {
      category: 'Finanzprozesse',
      badge: 'Live · Eigenes System',
      title: 'Mehrwährungs-Ledger & Bankabgleich',
      line: 'Automatisierter Multi-Bank-Abgleich, Partnerportal, 855+ Tests und Live-MCP.',
      slug: 'multi-currency-finance-ledger',
    },
    {
      category: 'ERP-Modernisierung',
      badge: 'Aktiver Pilot · EU',
      title: 'Legacy-ERP-Begleiter & Auftragserfassung',
      line: 'Bewährtes Buchhaltungs-ERP bleibt unberührt, ergänzt um moderne Web- & Messaging-Abläufe.',
      slug: 'erp-companion-without-rip-and-replace',
    },
  ],

  mcpKicker: 'DER POST-SAAS-VORTEIL · NATIVES MCP',
  mcpH2: 'Nicht nur SaaS ablösen — Ihre App direkt per KI-Chat steuerbar machen',
  mcpSub:
    'Jede von Akemis entwickelte Eigentums-App stellt dieselbe geprüfte Geschäftslogik sowohl einer klaren Web-UI als auch einem authentifizierten MCP-Server bereit — für systemübergreifende Aufgaben direkt aus Claude oder ChatGPT unter identischen RBAC-Rechten.',
  uiPaneLabel: 'Eigene Web-App · Strukturiert & Deterministisch',
  chatPaneLabel: 'Dieselbe App via Claude / ChatGPT · Authentifiziertes MCP',
  toolsLabel: 'Ausgeführte berechtigte MCP-Tools',
  guardrailNote:
    'Identische OAuth-Nutzeridentität, Standort-/Rollenrechte, deterministische Logik und Audit-Protokoll in UI und Chat.',
  scenarios: [
    {
      id: 'finance',
      tab: 'Finanzen & Ledger',
      uiTitle: 'Mehrwährungs-Abgleich & Fakturierung',
      uiRows: [
        { label: 'RE-2026-0148 · EUR', value: 'Abgeglichen · Bank A', status: 'Auto-Match' },
        { label: 'RE-2026-0151 · USD', value: 'FX-Prüfung · 9T', status: 'Offen' },
        { label: 'Partner-Lauf · Nov', value: '18 Auszahlungen', status: 'CFO-Freigabe offen' },
      ],
      chatPrompt:
        '„Gleiche offene EUR- und USD-Rechnungen mit den Bank-Feeds dieser Woche ab, markiere alles > 7 Tage überfällig und erstelle freundliche Entwürfe ohne Versand.“',
      mcpTools: ['invoices_list(UNPAID)', 'reconciliation_unmatched()', 'email_drafts_create()'],
      chatOutcome:
        'Prüft 2 Banken + 47 Rechnungen in 6 Sekunden, isoliert Kursdifferenzen und speichert 1 prüfbereiten Entwurf.',
    },
    {
      id: 'compliance',
      tab: 'Wiki & ISO 27001',
      uiTitle: 'Wissensdatenbank + Compliance-Hub',
      uiRows: [
        { label: 'Zugriffsrichtlinie v3.2', value: 'ISO A.5.15', status: 'Geprüft · Q4' },
        { label: 'Cloud-Lieferantenprüfung', value: 'Risiko: Niedrig', status: 'Fällig in 12T' },
        { label: 'EU/HK Onboarding SOP', value: 'Wiki', status: 'Veröffentlicht' },
      ],
      chatPrompt:
        '„Finde ISO-27001-Kontrollen mit Nachweisen älter als 90 Tage, ziehe die zugehörigen Wiki-Richtlinien heran und erstelle die Audit-Übersicht.“',
      mcpTools: ['isms_controls_due()', 'wiki_search(iso27001)', 'isms_report_draft()'],
      chatOutcome:
        'Verknüpft Compliance und interne Richtlinien in einem Gespräch — unmöglich in isolierten SaaS-Tabs.',
    },
    {
      id: 'hr',
      tab: 'HR & Ziele',
      uiTitle: 'Ziele, 1:1-Gespräche & Besetzung',
      uiRows: [
        { label: 'Q4-Zielfreigaben · EMEA', value: '42 / 48', status: '6 offen' },
        { label: '1:1-Abdeckung · Ops', value: '91 %', status: 'Im Plan' },
        { label: 'Vakanz · Systems Lead', value: '3 Finalisten', status: 'Rollen-SSO' },
      ],
      chatPrompt:
        '„Fasse den Q4-Zielstatus meines Regionalbüros zusammen, zeige Mitarbeitende ohne 1:1 seit 30 Tagen und schlage Agendapunkte vor.“',
      mcpTools: ['goals_office_summary()', 'one_on_ones_coverage(30d)'],
      chatOutcome:
        'Strikt auf den SSO-Standort der Führungskraft begrenzt — null bereichsübergreifender Datenabfluss.',
    },
  ],
  sovereigntyHeading: 'Bedenken bei Unternehmensdaten in LLMs? Wählen Sie Ihre Souveränitätsstufe:',
  sovereigntyLinkLabel: 'Sicherheits- & Datenschutzarchitektur lesen →',
  tiers: [
    {
      badge: 'Stufe 1 · Standard',
      title: 'Zero-LLM-Laufzeit',
      llmTouch: '0 Bytes an externe LLMs im Betrieb',
      summary: 'KI beschleunigt nur die Entwicklung. Im Betrieb läuft 100 % deterministischer Code + Postgres in Ihrer Cloud.',
    },
    {
      badge: 'Stufe 2 · Überwacht',
      title: 'Zero-Retention-API',
      llmTouch: 'Nur begrenzte Extraktion · Kein Training',
      summary: 'Vertragliche EU/US-Zero-Retention-APIs für Dokumente/Aufträge mit deterministischer Prüfung & Freigabe.',
    },
    {
      badge: 'Stufe 3 · Privat',
      title: 'Local-First / Private VPC',
      llmTouch: 'Läuft ausschließlich auf Ihrer Hardware',
      summary: 'Offene lokale Modelle halten technische Zeichnungen, Sprache oder sensible Daten im eigenen Netz.',
    },
  ],

  featuredKicker: 'PRAXIS-PLAYBOOKS · LEITFÄDEN & ARCHITEKTURMUSTER',
  featuredH2: 'Kompakte Leitfäden für Geschäftsführung, CFOs und Operations',
  featuredAllBtn: 'Alle Praxis-Playbooks öffnen →',
  readPlaybookLabel: 'Playbook lesen →',

  hubKicker: 'AKEMIS PRAXIS-PLAYBOOKS · DAUERHAFTE BIBLIOTHEK',
  hubTitle: 'Praxis-Playbooks & Architektur-Muster',
  hubSub:
    'Kompakte, zeitlose Leitfäden aus realen Lieferprojekten — zu KI-steuerbarer Software (MCP), Datensouveränität, Build-vs.-Keep-Ökonomie und anonymisierten Produktivmustern.',
  confidentialNote:
    'Alle Fallmuster sind streng unter NDA anonymisiert und nennen keine Drittanbieter-SaaS-Marken.',
  filterAll: 'Alle Playbooks (6)',
  filterBriefs: 'Executive Briefs (3)',
  filterCases: 'Fallmuster (3)',
  backHome: '← Zurück zu Akemis',
  backHub: '← Alle Playbooks',
  printBtn: 'Drucken / PDF speichern',
  takeawaysLabel: 'Kernaussagen',
  nextPlaybooksLabel: 'Weiterlesen',
  ctaBannerTitle: 'Passt eines dieser Muster zu Ihrem aktuellen Engpass?',
  ctaBannerSub:
    'Starten Sie mit einem kurzen Gespräch — wir sagen Ihnen offen, ob Standard-SaaS, ein Begleiter + MCP oder eine eigene Lösung sinnvoll ist.',
  ctaBannerContact: 'Projekt besprechen →',
  rdBadge: 'Aktives F&E-Labor',
  rdText:
    'Experimentelle Entwicklung: Industrielle Stundenkalkulation aus CAD-/PDF-Zeichnungen kalibriert auf historische Werkstattzeiten — unter striktem NDA.',

  diagnostic: {
    kicker: '60-SEKUNDEN-SELBSTCHECK',
    title: 'SaaS behalten, erweitern oder ablösen?',
    subtitle: 'Wählen Sie aus, was heute auf Ihr Team zutrifft:',
    questions: [
      { id: 'seats', text: 'Lizenzkosten steigen sprunghaft bei jedem neuen oder gelegentlichen Nutzer', weight: 2 },
      { id: 'excel', text: 'Ihr Team exportiert wöchentlich nach Excel für echte Regeln oder Kalkulationen', weight: 2 },
      { id: 'champion', text: 'Sie haben 1 engagierten internen Power-User als Prozess-Ansprechpartner', weight: 2 },
      { id: 'erp', text: 'Ihr Buchhaltungs-/Steuer-ERP läuft stabil und soll NICHT ersetzt werden', weight: 1 },
      { id: 'mcp', text: 'Die Leitung möchte Abläufe sicher direkt aus Claude oder ChatGPT abfragen/steuern', weight: 1 },
    ],
    yesLabel: 'Ja',
    noLabel: 'Nein',
    resultKeep: {
      badge: 'Empfehlung: Standard-SaaS behalten',
      title: 'Bleiben Sie vorerst bei Ihren aktuellen Tools',
      advice:
        'Bei überschaubaren Lizenzkosten und wenigen Excel-Workarounds ist eine Eigenentwicklung noch verfrüht.',
    },
    resultWrap: {
      badge: 'Empfehlung: Begleit-App + Natives MCP',
      title: 'Kern behalten — nur die tägliche Reibung ersetzen',
      advice:
        'Lassen Sie das Buchhaltungs-ERP unberührt und ergänzen Sie in 2–4 Wochen eine eigene Begleit-App + MCP-Server am Engpass.',
    },
    resultSwap: {
      badge: 'Empfehlung: Vollständige Eigentums-Ablösung',
      title: 'Starker 36-Monats-ROI für eigene Plattform + MCP',
      advice:
        'Hohe Lizenzkosten, Excel-Workarounds und ein interner Champion sind ideal für einen 10-Tage-Sandbox-Prototyp.',
    },
    ctaBtn: 'Ergebnis mit Akemis besprechen →',
  },

  decisionCard: {
    badge: 'Praxis-Beispiel · Strikt 1 Seite',
    title: 'Entscheidungskarte #04 — Gutschrift & Bankabgleich-Sperre',
    meta: 'Lesezeit: 90 Sekunden · Kompakt, prüfbar, kein KI-Fülltext',
    triggerLabel: '1. Auslöser & Ziel',
    triggerText:
      'Erstellt die Buchhaltung eine Teilgutschrift zu einer bezahlten EUR-Rechnung, passt sich der offene Saldo automatisch an — ohne das festgeschriebene Rechnungs-PDF zu verändern.',
    rulesLabel: '2. Exakte Geschäftsregeln & Grenzfälle',
    rules: [
      'Gutschrift darf nie höher sein als der noch nicht gutgeschriebene Restbetrag der Ursprungsrechnung.',
      'Strikte fortlaufende Nummernfolge (CN-JJJJ-NNNN); Löschung nach Ausstellung gesperrt.',
      'Mehrwährungs-Abgleich nutzt Rechnungswährung und bucht Kursdifferenzen separat.',
      'Nur ADMIN darf ausstellen; das MCP-Tool erzeugt nur einen ENTWURF zur Freigabe in der UI.',
    ],
    outOfScopeLabel: '3. Bewusst außerhalb dieses Zyklus',
    outOfScope: 'Automatische Banküberweisung und Sammel-USt-Export (nächster Zyklus).',
    checksLabel: '4. 3-Minuten-Sandbox-Prüfung',
    checks: [
      'Gutschrift über Rechnungsbetrag testen → geblockt mit genauem Restlimit.',
      'Gültige Teilgutschrift ausstellen → Saldo aktualisiert + unveränderlicher Audit-Eintrag.',
      'Aufruf über Claude MCP → nur ENTWURF in der Freigabe-Inbox.',
    ],
  },

  entries: [
    {
      slug: 'ai-operable-apps-mcp',
      kind: 'brief',
      kindLabel: 'Executive Brief',
      readTime: '4 Min.',
      tag: 'Natives MCP',
      title: 'Interne Geschäftsanwendungen KI-steuerbar machen (MCP-Leitfaden)',
      metaTitle: 'Geschäftsanwendungen KI-steuerbar via MCP | Akemis Playbooks',
      metaDesc:
        'Wie das Model Context Protocol (MCP) Führungskräften erlaubt, Finanzen, HR und Compliance sicher aus Claude oder ChatGPT zu steuern.',
      summary:
        'SaaS abzulösen spart Lizenzkosten. Die eigene Anwendung nativ über Claude oder ChatGPT steuerbar zu machen verändert den Arbeitsalltag grundlegend.',
      keyTakeaways: [
        'Eine geprüfte Serviceschicht versorgt sowohl die strukturierte Web-UI als auch authentifizierte MCP-Tools.',
        'Chat-Workflows verbinden Module (Finanzen + Compliance + Wiki), die isolierte SaaS-Tabs trennen.',
        'Sicherheit bleibt unberührt: jeder MCP-Aufruf läuft mit Nutzer-OAuth, RBAC-Rechten und Entwurfs-Freigabe.',
      ],
      sections: [
        {
          heading: 'Warum klassische SaaS-„Copiloten“ enttäuschen',
          paragraphs: [
            'Viele Anbieter verlangen Aufpreise für isolierte Chatbots innerhalb eines einzelnen Tools. Sie können keinen offenen Posten gegen Bankfeeds prüfen, Compliance-Nachweise abgleichen und eine freigegebene Erinnerung vorbereiten.',
          ],
        },
        {
          heading: 'Das Dual-Interface-Prinzip: Web-UI + Authentifiziertes MCP',
          bullets: [
            'Eine schnelle, deterministische Web-Oberfläche für tägliche Routine und Freigaben.',
            'Ein OAuth-2.1-/SSO-geschützter Streamable-HTTP-MCP-Server für systemübergreifende Analysen in Claude oder ChatGPT.',
          ],
        },
      ],
    },
    {
      slug: 'data-sovereignty-tiers',
      kind: 'brief',
      kindLabel: 'Executive Brief',
      readTime: '3 Min.',
      tag: 'DSGVO & Schutz',
      title: 'Datenschutz & Unternehmens-KI: Die drei Souveränitätsstufen',
      metaTitle: 'Datensouveränität & LLM-Datenschutz | Akemis Playbooks',
      metaDesc:
        'KI-Entwicklungsgeschwindigkeit nutzen, ohne Preislisten, Personal- oder Finanzdaten an externe LLMs zu senden.',
      summary:
        'Das häufigste Missverständnis: Wer mit KI entwickelt, müsse Produktivdaten an ein LLM schicken. In 80 % der Projekte berührt kein einziges Produktiv-Byte ein Sprachmodell.',
      keyTakeaways: [
        'Klare Trennung zwischen „mit KI gebaut“ und „mit KI im Laufzeitbetrieb“.',
        'Drei explizite Souveränitätsstufen vor Projektstart vereinbar.',
        'Weniger DSGVO-Auftragsverarbeiter durch Konsolidierung fragmentierter SaaS-Tools.',
      ],
      sections: [
        {
          heading: 'Stufe 1 — Zero-LLM-Laufzeit (Standard)',
          paragraphs: [
            'KI beschleunigt Architektur, Code und Tests während der Entwicklung. Nach dem Deployment läuft reiner deterministischer Code mit Postgres in Ihrer Cloud — null externe Modellaufrufe.',
          ],
        },
        {
          heading: 'Stufe 2 — Überwachte Zero-Retention-API',
          paragraphs: [
            'Nur dort, wo Extraktion klaren Nutzen bringt (Lieferanten-PDFs, unstrukturierte Bestellungen), fließen begrenzte Nutzdaten über vertragliche Zero-Retention-APIs mit deterministischer Prüfung und menschlicher Freigabe.',
          ],
        },
        {
          heading: 'Stufe 3 — Local-First / Private VPC',
          paragraphs: [
            'Offene lokale Modelle und Vektor-Indizes laufen ausschließlich auf eigener Infrastruktur — null Daten verlassen Ihr Netzwerk.',
          ],
        },
      ],
    },
    {
      slug: 'build-vs-keep-saas',
      kind: 'brief',
      kindLabel: 'Executive Brief',
      readTime: '4 Min.',
      tag: 'Methodik',
      title: 'Behalten oder bauen: Präzises Scoping ohne Dokumentenflut',
      metaTitle: 'Build vs. Keep & 1-Seiten-Entscheidungskarten | Akemis Playbooks',
      metaDesc:
        'Wann Sie NICHT individuell entwickeln sollten und wie 1-Seiten-Entscheidungskarten Teams klar ausrichten.',
      summary:
        'KI hat die Entwicklungszeit um das 5–10-Fache verkürzt. Der wahre Engpass bleibt das präzise Verständnis betrieblicher Regeln — und die Ehrlichkeit, wann Standard-SaaS besser passt.',
      keyTakeaways: [
        'Standard-Tools behalten, solange Lizenzkosten und Prozesspassung stimmen.',
        'Ein engagierter interner Power-User ist der entscheidende Erfolgsfaktor.',
        'Kompakte 1-Seiten-Entscheidungskarten + Live-Sandbox in 48–72 Stunden schaffen Klarheit ohne Papierflut.',
      ],
      sections: [
        {
          heading: 'Wann Sie NICHT individuell entwickeln sollten',
          bullets: [
            'Standard-Basissysteme (E-Mail, gesetzliche Lohnabrechnung, Finanzbuchhaltung).',
            'Kleine Teams mit geringen Lizenzkosten und minimalem Tabellen-Workaround.',
            'Vorhaben ohne internen Ansprechpartner für kurze wöchentliche Sandbox-Checks.',
          ],
        },
      ],
      showDecisionCard: true,
    },
    {
      slug: 'unified-internal-platforms',
      kind: 'case',
      kindLabel: 'Fallmuster',
      readTime: '3 Min.',
      tag: 'SaaS-Ablösung',
      title: 'Wiki, Zielvereinbarungen & ISO-27001-Compliance auf eigenen Plattformen bündeln',
      metaTitle: 'Fallmuster: Eigenes Wiki, HR & Compliance | Akemis Playbooks',
      metaDesc:
        'Wie Dienstleister Pro-Platz-Abos für Dokumentation, Performance, Recruiting und ISO-27001-Nachweise durch eigene Module ablösen.',
      summary:
        'Wachsende Dienstleister zahlen oft vier getrennte Pro-Nutzer-Abos für Wiki, Mitarbeitergespräche, Recruiting und Compliance — samt doppelter Rechtepflege.',
      keyTakeaways: [
        'Ein Fail-Closed-SSO und ein zentrales Verzeichnis beenden doppelte Kontoverwaltung.',
        'Privater Objektspeicher mit Berechtigungsprüfung pro Datensatz verhindert Datenlecks.',
        'Native MCP-Tools verbinden Compliance-Nachweise und Richtlinien direkt im Chat.',
      ],
      sections: [
        {
          heading: 'Bausteine der eigenen modularen Suite',
          bullets: [
            'Eigenes Wissens-Wiki mit hierarchischen Bereichen, privatem Dateispeicher und MCP.',
            'Ziel- & 1:1-Plattform mit Standortgrenzen, unabhängigen HR-Freigaben und unveränderlicher Historie.',
            'Recruiting-ATS mit schreibgeschütztem Altarchiv und Malware-Scan für Anhänge.',
            'ISO-27001- & DSGVO-Hub mit Kontrollen, Nachweisen, Risiko-/Lieferantenregistern und Prüfer-SSO.',
          ],
        },
      ],
    },
    {
      slug: 'multi-currency-finance-ledger',
      kind: 'case',
      kindLabel: 'Fallmuster',
      readTime: '3 Min.',
      tag: 'Eigenentwicklung',
      title: 'Mehrwährungs-Finanzen & Bankabgleich auf eigenem Code betreiben',
      metaTitle: 'Fallmuster: Eigenes Mehrwährungs-Finanzledger | Akemis Playbooks',
      metaDesc:
        'Einblick in unser eigenes System für Mehrwährungs-Rechnungen, automatisierten Bankabgleich, Partnerportal und MCP.',
      summary:
        'Statt vier Finanz-Tools und Excel-Dateien zu verbinden, haben wir unser eigenes operatives Ledger von Grund auf gebaut — und steuern damit täglich unser Unternehmen.',
      keyTakeaways: [
        'Automatisierter Multi-Bank-Abgleich spart Stunden beim Monatsabschluss.',
        'Über 855 automatisierte Tests und isolierte CI-Gates sichern jedes Release.',
        'Duale Bedienung per strukturierter Web-UI und authentifiziertem MCP-Server.',
      ],
      sections: [
        {
          heading: 'Bewährt im Europa-Hongkong-Tagesgeschäft',
          bullets: [
            'Mehrwährungs-Fakturierung, gesperrte Gutschriften, Kursverfolgung und Jahresabschluss-Auditpaket.',
            'Automatischer Bankfeed-Abgleich mit menschlicher Ausnahmenprüfung.',
            'Partnerportal mit Magic-Link-Login und geschützten Bankdaten.',
          ],
        },
      ],
    },
    {
      slug: 'erp-companion-without-rip-and-replace',
      kind: 'case',
      kindLabel: 'Fallmuster',
      readTime: '3 Min.',
      tag: 'ERP-Begleiter',
      title: 'Das funktionierende Steuer-ERP behalten — nur die tägliche Reibung ablösen',
      metaTitle: 'Fallmuster: ERP-Begleiter & Auftragsautomatisierung | Akemis Playbooks',
      metaDesc:
        'Wie Großhändler Auftragseingang, Chargenplanung und Bestandsalarme modernisieren, ohne das laufende Buchhaltungs-ERP abzulösen.',
      summary:
        'Viele mittelständische Betriebe scheuen ein risikoreiches ERP-Projekt. Oft ist der klügere Weg, den steuerlichen Kern unangetastet zu lassen und nur die operative Schicht zu erneuern.',
      keyTakeaways: [
        'Kein Eingriff in bewährte Finanzbuchhaltung und gesetzliche Rechnungsstellung.',
        'Automatisiert tägliche Engpässe: unstrukturierte Kundenbestellungen, Chargenplanung und Bestandsalarme.',
        'Zuerst auf synthetischen Testdaten in EU-Infrastruktur validiert.',
      ],
      sections: [
        {
          heading: 'Risikoarme Begleit-Architektur',
          bullets: [
            'Offizielle Messaging-Cloud-API wandelt freie Kundenbestellungen in prüfbare Entwürfe.',
            'Klare Web-Masken für Tagesplanung, Bestandsalarme und menschliche Freigabe.',
            'Keine Buchung im Alt-ERP ohne explizite Bestätigung.',
          ],
        },
      ],
    },
  ],
}

export const ZH_HANS_PLAYBOOKS_BUNDLE: PlaybooksBundle = {
  navMcp: 'AI 原生操控 (MCP)',
  navPlaybooks: '实战指南',

  patternsKicker: '一线实战沉淀 · 匿名架构范式',
  patternsH2: '真实落地的企业内部平台 — 告别按席位付费',
  patternsSub:
    '面向跨境与成长型团队：当通用 SaaS 受限于权限隔离、席位费暴涨或表格拼凑时，我们交付 100% 源码归属的自有平台。不点名第三方厂商，只呈现真实交付架构。',
  patternsCta: '浏览全部实战指南 →',
  patterns: [
    {
      category: '知识库与合规',
      badge: '生产运行 · MCP',
      title: '自有企业知识库与 ISO 27001 合规中心',
      line: '按页面鉴权的私有文件存储、外部审计无密码 SSO 与可溯源 AI 写作。',
      slug: 'unified-internal-platforms',
    },
    {
      category: '人事与招聘',
      badge: '生产运行 · MCP',
      title: '绩效目标、1:1 沟通与自有招聘 ATS',
      line: '跨区域办公室权限隔离、独立 HR 审批流与默认拒绝型 SSO。',
      slug: 'unified-internal-platforms',
    },
    {
      category: '财务运营',
      badge: '真实自用系统',
      title: '多币种账务与自动化银行对账系统',
      line: '多银行自动对账、供应商/顾问自助门户、855+ 自动化测试与在线 MCP。',
      slug: 'multi-currency-finance-ledger',
    },
    {
      category: 'ERP 伴生升级',
      badge: '欧盟试点中',
      title: '传统 ERP 伴生应用与消息接单自动化',
      line: '保留原有法定税务 ERP 不动，在外围叠加现代网页与官方消息接单流程。',
      slug: 'erp-companion-without-rip-and-replace',
    },
  ],

  mcpKicker: '后 SaaS 时代核心优势 · 原生 MCP',
  mcpH2: '不只是替代 SaaS — 让您的业务系统原生支持 AI 操控',
  mcpSub:
    'Akemis 交付的每一套自有应用，都将同一套受审计的业务逻辑同时开放给简洁的 Web 界面与 OAuth 认证的 MCP 服务器，让授权人员在 Claude 或 ChatGPT 中以完全一致的权限执行跨模块操作。',
  uiPaneLabel: '自有 Web 界面 · 结构化与确定性规则',
  chatPaneLabel: '同一系统接入 Claude / ChatGPT · 认证 MCP',
  toolsLabel: '已执行的授权 MCP 工具调用',
  guardrailNote:
    '对话操控与网页端共享同一套用户 OAuth 身份、部门/角色权限、确定性计算与不可篡改审计日志。',
  scenarios: [
    {
      id: 'finance',
      tab: '财务与账务',
      uiTitle: '多币种对账与发票管理',
      uiRows: [
        { label: 'INV-2026-0148 · EUR', value: '已匹配 · 银行 A', status: '自动对账' },
        { label: 'INV-2026-0151 · USD', value: '汇差核验 · 9天', status: '待对账' },
        { label: '顾问结算批次 · 11月', value: '18 笔付款', status: '待财务审批' },
      ],
      chatPrompt:
        '“将本周各银行流水与未付 EUR/USD 发票交叉核对，标出逾期超过 7 天的项目，并生成礼貌催款草稿（先不发送）。”',
      mcpTools: ['invoices_list(UNPAID)', 'reconciliation_unmatched()', 'email_drafts_create()'],
      chatOutcome:
        '6 秒内交叉核验 2 家银行与 47 张发票，分离汇率差异，并保存 1 份待人工确认的邮件草稿。',
    },
    {
      id: 'compliance',
      tab: '知识库与 ISO 27001',
      uiTitle: '自有知识库 + 合规管理中心',
      uiRows: [
        { label: '访问控制策略 v3.2', value: 'ISO A.5.15', status: '已复核 · Q4' },
        { label: '云供应商安全评估', value: '低风险', status: '12 天后到期' },
        { label: '欧亚入职标准流程', value: '知识库', status: '已发布' },
      ],
      chatPrompt:
        '“找出证据超过 90 天未更新的 ISO 27001 控制项，拉取知识库中对应制度页面，并起草审计准备摘要。”',
      mcpTools: ['isms_controls_due()', 'wiki_search(iso27001)', 'isms_report_draft()'],
      chatOutcome:
        '在一次对话中打通合规台账与内部知识库，生成带引用的差距清单——传统孤岛 SaaS 无法完成。',
    },
    {
      id: 'hr',
      tab: '人事与目标',
      uiTitle: '目标管理、1:1 面谈与招聘流程',
      uiRows: [
        { label: 'Q4 目标签核 · 欧洲区', value: '42 / 48', status: '6 项待签' },
        { label: '1:1 覆盖率 · 运营部', value: '91%', status: '正常' },
        { label: '在招岗位 · 系统负责人', value: '3 位终面', status: '角色 SSO' },
      ],
      chatPrompt:
        '“汇总我所负责区域办公室的 Q4 目标进度，列出超过 30 天未做 1:1 沟通的成员，并准备谈话提纲。”',
      mcpTools: ['goals_office_summary()', 'one_on_ones_coverage(30d)'],
      chatOutcome:
        '严格限制在管理者本人 SSO 区域权限内，零跨部门数据泄露，即刻生成管理简报。',
    },
  ],
  sovereigntyHeading: '担心业务数据暴露给外部大模型？三种数据主权级别任您选择：',
  sovereigntyLinkLabel: '查看安全与隐私架构说明 →',
  tiers: [
    {
      badge: '级别 1 · 默认方案',
      title: '运行期零 LLM 接触',
      llmTouch: '生产环境 0 字节发送至外部大模型',
      summary: 'AI 仅用于加速工程研发；上线后为 100% 确定性代码与 Postgres，部署在您的专属云端。',
    },
    {
      badge: '级别 2 · 受控提取',
      title: '零留存企业级 API',
      llmTouch: '仅限受限文档提取 · 绝不用于训练',
      summary: '通过签约零留存 EU/US 企业 API 解析 PDF 或订单，配合确定性计算与人工确认。',
    },
    {
      badge: '级别 3 · 私有隔离',
      title: '本地优先 / 私有 VPC',
      llmTouch: '完全运行于您掌控的硬件或 VPC',
      summary: '开源本地模型与本地检索确保工业图纸、录音或敏感文件绝不离开您的网络边界。',
    },
  ],

  featuredKicker: '实战指南 · 常青简报与架构范式',
  featuredH2: '写给创始人、财务与运营负责人的精炼参考',
  featuredAllBtn: '打开完整实战指南库 →',
  readPlaybookLabel: '阅读指南 →',

  hubKicker: 'AKEMIS 实战指南 · 常青文库',
  hubTitle: '实战指南与架构范式库',
  hubSub:
    '来自一线交付的短篇常青指南——涵盖 AI 可操控软件（MCP）、数据主权分级、自建与留用决策框架及匿名实战架构。',
  confidentialNote:
    '所有案例范式均在严格 NDA 下匿名呈现，不涉及任何第三方 SaaS 商标。',
  filterAll: '全部指南 (6)',
  filterBriefs: '高管简报 (3)',
  filterCases: '架构范式 (3)',
  backHome: '← 返回 Akemis',
  backHub: '← 全部实战指南',
  printBtn: '打印 / 保存 PDF',
  takeawaysLabel: '核心要点',
  nextPlaybooksLabel: '继续阅读',
  ctaBannerTitle: '其中某个场景是否正是您团队当前的瓶颈？',
  ctaBannerSub:
    '从一次简短沟通开始——我们会坦诚建议您保留现有 SaaS、外挂伴生应用 + MCP，或构建自有系统。',
  ctaBannerContact: '评估我的项目 →',
  rdBadge: '前沿研发试点',
  rdText:
    '探索方向：基于工程图纸（CAD/PDF）并结合历史车间工时的辅助报价估算，严格在 NDA 与隔离合成数据下推进。',

  diagnostic: {
    kicker: '60 秒快速自测',
    title: '现有 SaaS 应该留用、外挂增强，还是全面替换？',
    subtitle: '勾选符合您团队现状的选项：',
    questions: [
      { id: 'seats', text: '每增加员工或偶发用户，按席位订阅费用就明显攀升', weight: 2 },
      { id: 'excel', text: '团队每周仍需导出到电子表格才能执行真实业务或利润规则', weight: 2 },
      { id: 'champion', text: '内部有 1 位积极的核心业务用户愿意参与共创更好用的工具', weight: 2 },
      { id: 'erp', text: '现有财务/税务 ERP 运行稳定，不希望轻易替换', weight: 1 },
      { id: 'mcp', text: '管理层希望能在 Claude 或 ChatGPT 中安全查询并操作业务流程', weight: 1 },
    ],
    yesLabel: '是',
    noLabel: '否',
    resultKeep: {
      badge: '建议：继续使用标准 SaaS',
      title: '现阶段无需定制开发',
      advice: '如果订阅成本温和且表格绕行不多，标准软件最具性价比，等规模或痛点上升后再评估。',
    },
    resultWrap: {
      badge: '建议：自有伴生应用 + 原生 MCP',
      title: '保留稳定核心，只替换高频摩擦层',
      advice: '保持现有会计/ERP 不动，在 2–4 周内针对核心瓶颈叠加轻量自有模块与 MCP 服务器。',
    },
    resultSwap: {
      badge: '建议：构建自有软件替代 SaaS',
      title: '36 个月投资回报显著（自有平台 + MCP）',
      advice: '高昂席位费、表格绕行与内部推动者齐备，非常适合先用 10 天沙盒原型验证再正式落地。',
    },
    ctaBtn: '与 Akemis 讨论评估结果 →',
  },

  decisionCard: {
    badge: '实战样本 · 严格 1 页',
    title: '功能决策卡 #04 — 贷项通知单与银行对账锁定',
    meta: '阅读时间：90 秒 · 精炼、可验证、零 AI 冗余',
    triggerLabel: '1. 业务触发与目标',
    triggerText:
      '财务对已收款 EUR 发票开具部分红字贷项单时，系统自动扣减应收净额，同时绝不改动已锁定的原始法定发票 PDF。',
    rulesLabel: '2. 精确业务规则与边界条件',
    rules: [
      '贷项单总额绝不能超过原发票尚未冲减的余额。',
      '采用严格连续税务编号（CN-YYYY-NNNN），签发后禁止删除。',
      '多币种银行对账以发票币种为准，汇兑损益单独记录。',
      '仅 ADMIN 角色可签发；MCP 工具仅创建草稿，需在网页端显式确认。',
    ],
    outOfScopeLabel: '3. 本周期明确不包含',
    outOfScope: '自动发起银行付款与批量税务导出（排入下一周期）。',
    checksLabel: '4. 业务负责人的 3 分钟沙盒验收',
    checks: [
      '尝试开具超额贷项单 → 系统拦截并提示精确可用余额。',
      '签发合法部分贷项单 → 净额自动更新并写入不可篡改审计日志。',
      '通过 Claude MCP 触发 → 仅生成草稿，出现在审批收件箱中。',
    ],
  },

  entries: [
    {
      slug: 'ai-operable-apps-mcp',
      kind: 'brief',
      kindLabel: '高管简报',
      readTime: '4 分钟',
      tag: '原生 MCP',
      title: '让企业内部应用原生支持 AI 操控（CEO 的 MCP 实用指南）',
      metaTitle: '让业务应用支持 AI 操控 (MCP) | Akemis 实战指南',
      metaDesc:
        '通过 Model Context Protocol (MCP) 让管理层在 Claude 或 ChatGPT 中以同等 RBAC 权限安全操作财务、人事与合规系统。',
      summary:
        '替换按席位付费软件可以省钱；让自有应用原生支持从 Claude 或 ChatGPT 操控，则会彻底提升企业运转效率。',
      keyTakeaways: [
        '同一套受审计的服务层同时驱动结构化 Web 界面与认证 MCP 工具。',
        '对话式操作可以跨模块联动（财务 + 合规 + 知识库），打破 SaaS 孤岛。',
        '权限绝不降级：每次 MCP 调用都受用户 OAuth、RBAC 与草稿审批约束。',
      ],
      sections: [
        {
          heading: '双界面架构：Web 界面 + OAuth 认证 MCP',
          bullets: [
            '日常结构化录入与审批使用高速确定性 Web 界面。',
            '跨系统汇总、异常排查与高管简报直接在 Claude / ChatGPT 中通过 MCP 执行。',
            '所有金额计算和规则校验仍在受审计的服务端代码中确定性运行。',
          ],
        },
      ],
    },
    {
      slug: 'data-sovereignty-tiers',
      kind: 'brief',
      kindLabel: '高管简报',
      readTime: '3 分钟',
      tag: 'GDPR 与隐私',
      title: '企业数据隐私与 AI：如何选择您的数据主权级别',
      metaTitle: '企业 AI 数据主权三级架构 | Akemis 实战指南',
      metaDesc: '在不向外部大模型暴露定价、财务或人事数据的前提下享受 AI 工程加速。',
      summary:
        '最大误区在于认为 AI 加速开发就必须把生产数据发给大模型。80% 的自有业务系统在运行时零字节接触外部 LLM。',
      keyTakeaways: [
        '清晰区分“用 AI 构建”与“运行时调用 AI”。',
        '项目启动前明确三级数据主权架构，打消财务与法务顾虑。',
        '收拢分散 SaaS 到自有平台，显著减少 GDPR 子处理者数量。',
      ],
      sections: [
        {
          heading: '三级主权模型',
          bullets: [
            '级别 1（默认）：运行期零 LLM，100% 确定性代码与专属数据库。',
            '级别 2（受控提取）：仅对 PDF/消息解析使用签约零留存企业 API + 人工确认。',
            '级别 3（私有隔离）：开源模型完全部署在客户私有 VPC 或本地硬件。',
          ],
        },
      ],
    },
    {
      slug: 'build-vs-keep-saas',
      kind: 'brief',
      kindLabel: '高管简报',
      readTime: '4 分钟',
      tag: '决策框架',
      title: '留用还是自建：如何用 1 页决策卡高效界定需求',
      metaTitle: '留用 vs 自建与 1 页功能决策卡 | Akemis 实战指南',
      metaDesc: '何时不应定制开发，以及如何用 1 页决策卡替代冗长文档并避免脆弱原型。',
      summary:
        'AI 将编码时间压缩了 5–10 倍，真正的瓶颈在于理清业务边界，并诚实判断何时该留用标准 SaaS。',
      keyTakeaways: [
        '通用且低成本的标准工具直接留用，不必重复造轮子。',
        '每个成功项目背后都需要 1 位愿意测试真实界面的核心业务推动者。',
        '严格 1 页功能决策卡 + 48–72 小时沙盒验证，兼顾严谨与敏捷。',
      ],
      sections: [
        {
          heading: '何时不应定制开发',
          bullets: [
            '邮箱、标准法定薪酬或通用总账等高度商品化工具。',
            '订阅成本低且几乎无需表格绕行的小型团队。',
            '缺乏内部业务接口人每周花 30 分钟体验真实屏幕的项目。',
          ],
        },
      ],
      showDecisionCard: true,
    },
    {
      slug: 'unified-internal-platforms',
      kind: 'case',
      kindLabel: '架构范式',
      readTime: '3 分钟',
      tag: 'SaaS 替代',
      title: '将知识库、绩效管理与 ISO 27001 合规统一至自有平台',
      metaTitle: '架构范式：自有知识库、HR 与合规中心 | Akemis 实战指南',
      metaDesc: '整合分散的按席位知识库、绩效、招聘与合规工具至统一 SSO 与 MCP 架构。',
      summary:
        '跨区域服务企业常同时为知识库、目标考核、招聘与 ISO 27001 支付 4 套席位费，导致账号与权限割裂。',
      keyTakeaways: [
        '统一默认拒绝型 SSO 与人员主目录，杜绝重复建号。',
        '私有文件存储按记录鉴权，防止公开链接泄密。',
        '原生 MCP 打通制度文档与审计证据核查。',
      ],
      sections: [
        {
          heading: '核心模块化交付内容',
          bullets: [
            '自有知识库：多级空间、协同富文本、按页私有附件与 MCP。',
            '目标与 1:1 平台：多角色治理、区域办公室边界、独立 HR 审批与不可篡改记录。',
            '招聘与派驻 ATS：旧数据只读归档无缝切换 + 附件病毒扫描。',
            'ISO 27001 & GDPR 合规中心：控制项、证据库、风险台账与外部审计无密码 SSO。',
          ],
        },
      ],
    },
    {
      slug: 'multi-currency-finance-ledger',
      kind: 'case',
      kindLabel: '架构范式',
      readTime: '3 分钟',
      tag: '从零自研',
      title: '用自有代码运营多币种财务、银行对账与顾问结算',
      metaTitle: '架构范式：多币种自有账务与 MCP | Akemis 实战指南',
      metaDesc: 'Akemis 自身日常运行的多币种开票、自动银行对账、顾问门户与 MCP 系统实践。',
      summary:
        '我们没有拼凑多套财务订阅与表格，而是从零构建了自己的多币种账务系统，并每天用来运营公司真实财务。',
      keyTakeaways: [
        '多银行自动流水核对大幅缩短月末结账时间。',
        '855+ 自动化测试与隔离 CI 门禁守护每次发布。',
        'Web 界面与 Streamable HTTP MCP 双端同步操控。',
      ],
      sections: [
        {
          heading: '欧亚跨境运营的核心特性',
          bullets: [
            '多币种发票、锁定红字贷项单、汇差追踪与一键年度审计包。',
            '多银行流水自动导入与人工例外复核。',
            '顾问自助门户（免密链接登录、银行账号脱敏、变更审核）。',
          ],
        },
      ],
    },
    {
      slug: 'erp-companion-without-rip-and-replace',
      kind: 'case',
      kindLabel: '架构范式',
      readTime: '3 分钟',
      tag: 'ERP 伴生',
      title: '保留稳定法定 ERP，仅替换每日高频摩擦环节',
      metaTitle: '架构范式：传统 ERP 伴生与自动接单 | Akemis 实战指南',
      metaDesc: '在不推倒重做财务 ERP 的前提下，现代化改造消息接单、排产与库存预警。',
      summary:
        '许多中小企业因担心破坏现有税务 ERP 而迟迟无法升级。更稳妥的做法是保持核心不动，在外围叠加轻量现代运营层。',
      keyTakeaways: [
        '对现有法定会计与税务开票零冲击。',
        '精准解决高频痛点：非结构化消息接单、生产批次排程与库存预警。',
        '先在欧盟云端合成数据环境中完成验证，再对接真实渠道。',
      ],
      sections: [
        {
          heading: '低风险伴生架构',
          bullets: [
            '官方消息云 API 自动将非结构化客户订单解析为结构化草稿。',
            '简洁网页端管理日常排产批次、库存告警与人工确认。',
            '未经操作员显式确认，绝不写入原有 ERP。',
          ],
        },
      ],
    },
  ],
}

export const ZH_HANT_PLAYBOOKS_BUNDLE: PlaybooksBundle = {
  navMcp: 'AI 原生操控 (MCP)',
  navPlaybooks: '實戰指南',

  patternsKicker: '一線實戰沉澱 · 匿名架構範式',
  patternsH2: '真實落地的企業內部平台 — 告別按席位付費',
  patternsSub:
    '專為跨境與成長型團隊打造：當通用 SaaS 受限於權限隔離、席位費攀升或試算表拼湊時，我們交付 100% 原始碼歸屬的自有平台。不點名第三方廠商，僅呈現真實架構。',
  patternsCta: '瀏覽全部實戰指南 →',
  patterns: [
    {
      category: '知識庫與合規',
      badge: '正式運行 · MCP',
      title: '自有企業知識庫與 ISO 27001 合規中心',
      line: '依頁面鑑權的私有檔案儲存、外部稽核無密碼 SSO 與可溯源 AI 寫作。',
      slug: 'unified-internal-platforms',
    },
    {
      category: '人事與招募',
      badge: '正式運行 · MCP',
      title: '績效目標、1:1 溝通與自有招募 ATS',
      line: '跨區辦公室權限隔離、獨立 HR 簽核流與預設拒絕型 SSO。',
      slug: 'unified-internal-platforms',
    },
    {
      category: '財務營運',
      badge: '真實自用系統',
      title: '多幣別帳務與自動化銀行對帳系統',
      line: '多銀行自動對帳、顧問自助入口、855+ 自動化測試與線上 MCP。',
      slug: 'multi-currency-finance-ledger',
    },
    {
      category: 'ERP 伴生升級',
      badge: '歐盟試點中',
      title: '傳統 ERP 伴生應用與訊息接單自動化',
      line: '保留原有法定稅務 ERP 不動，在外圍疊加現代網頁與官方訊息接單流程。',
      slug: 'erp-companion-without-rip-and-replace',
    },
  ],

  mcpKicker: '後 SaaS 時代核心優勢 · 原生 MCP',
  mcpH2: '不只是替代 SaaS — 讓您的業務系統原生支援 AI 操控',
  mcpSub:
    'Akemis 交付的每套自有應用，皆將同一套經稽核的業務邏輯同時提供給簡潔 Web 介面與 OAuth 認證的 MCP 伺服器，讓授權成員可於 Claude 或 ChatGPT 以完全一致的權限執行跨模組作業。',
  uiPaneLabel: '自有 Web 介面 · 結構化與確定性規則',
  chatPaneLabel: '同一系統接入 Claude / ChatGPT · 認證 MCP',
  toolsLabel: '已執行的授權 MCP 工具呼叫',
  guardrailNote:
    '對話操控與網頁端共用同一套使用者 OAuth 身份、部門／角色權限、確定性計算與稽核日誌。',
  scenarios: [
    {
      id: 'finance',
      tab: '財務與帳務',
      uiTitle: '多幣別對帳與發票管理',
      uiRows: [
        { label: 'INV-2026-0148 · EUR', value: '已匹配 · 銀行 A', status: '自動對帳' },
        { label: 'INV-2026-0151 · USD', value: '匯差核驗 · 9天', status: '待對帳' },
        { label: '顧問結算批次 · 11月', value: '18 筆付款', status: '待財務簽核' },
      ],
      chatPrompt:
        '「將本週各銀行流水與未付 EUR/USD 發票交叉核對，標出逾期超過 7 天的項目，並產生禮貌跟進草稿（先不寄出）。」',
      mcpTools: ['invoices_list(UNPAID)', 'reconciliation_unmatched()', 'email_drafts_create()'],
      chatOutcome:
        '6 秒內交叉核驗 2 家銀行與 47 張發票，分離匯率差異，並儲存 1 份待人工確認的草稿。',
    },
    {
      id: 'compliance',
      tab: '知識庫與 ISO 27001',
      uiTitle: '自有知識庫 + 合規管理中心',
      uiRows: [
        { label: '存取控制政策 v3.2', value: 'ISO A.5.15', status: '已複核 · Q4' },
        { label: '雲端供應商安全評估', value: '低風險', status: '12 天後到期' },
        { label: '歐亞入職標準流程', value: '知識庫', status: '已發布' },
      ],
      chatPrompt:
        '「找出證據超過 90 天未更新的 ISO 27001 控制項，提取知識庫中對應制度頁面，並起草稽核準備摘要。」',
      mcpTools: ['isms_controls_due()', 'wiki_search(iso27001)', 'isms_report_draft()'],
      chatOutcome:
        '在單一對話中打通合規台帳與內部知識庫，產出附引用的差距清單——傳統孤島 SaaS 無法做到。',
    },
    {
      id: 'hr',
      tab: '人事與目標',
      uiTitle: '目標管理、1:1 面談與招募流程',
      uiRows: [
        { label: 'Q4 目標簽核 · 歐洲區', value: '42 / 48', status: '6 項待簽' },
        { label: '1:1 覆蓋率 · 營運部', value: '91%', status: '正常' },
        { label: '在招職缺 · 系統負責人', value: '3 位終面', status: '角色 SSO' },
      ],
      chatPrompt:
        '「彙整我負責區域辦公室的 Q4 目標進度，列出超過 30 天未進行 1:1 面談的成員，並準備會談提綱。」',
      mcpTools: ['goals_office_summary()', 'one_on_ones_coverage(30d)'],
      chatOutcome:
        '嚴格限定於管理者本人 SSO 區域權限內，零跨部門資料外洩，即刻產出管理簡報。',
    },
  ],
  sovereigntyHeading: '擔心企業資料暴露給外部大模型？三種資料主權層級任您選擇：',
  sovereigntyLinkLabel: '檢視安全與隱私架構說明 →',
  tiers: [
    {
      badge: '層級 1 · 預設方案',
      title: '執行期零 LLM 接觸',
      llmTouch: '正式環境 0 位元組送往外部大模型',
      summary: 'AI 僅用於加速工程開發；上線後為 100% 確定性程式碼與 Postgres，部署於您的專屬雲端。',
    },
    {
      badge: '層級 2 · 受控擷取',
      title: '零留存企業級 API',
      llmTouch: '僅限受限文件擷取 · 絕不用於訓練',
      summary: '透過簽約零留存 EU/US 企業 API 解析 PDF 或訂單，搭配確定性計算與人工確認。',
    },
    {
      badge: '層級 3 · 私有隔離',
      title: '本地優先 / 私有 VPC',
      llmTouch: '完全執行於您掌控的硬體或 VPC',
      summary: '開源本地模型與本地檢索確保工業圖紙、錄音或機密檔案絕不離開您的網路邊界。',
    },
  ],

  featuredKicker: '實戰指南 · 常青簡報與架構範式',
  featuredH2: '寫給創辦人、財務與營運負責人的精煉參考',
  featuredAllBtn: '開啟完整實戰指南庫 →',
  readPlaybookLabel: '閱讀指南 →',

  hubKicker: 'AKEMIS 實戰指南 · 常青文庫',
  hubTitle: '實戰指南與架構範式庫',
  hubSub:
    '來自一線交付的短篇常青指南——涵蓋 AI 可操控軟體（MCP）、資料主權分級、自建與留用決策框架及匿名實戰架構。',
  confidentialNote:
    '所有案例範式均在嚴格 NDA 下匿名呈現，不涉及任何第三方 SaaS 商標。',
  filterAll: '全部指南 (6)',
  filterBriefs: '高階簡報 (3)',
  filterCases: '架構範式 (3)',
  backHome: '← 返回 Akemis',
  backHub: '← 全部實戰指南',
  printBtn: '列印 / 儲存 PDF',
  takeawaysLabel: '核心要點',
  nextPlaybooksLabel: '繼續閱讀',
  ctaBannerTitle: '其中某個情境是否正是您團隊目前的瓶頸？',
  ctaBannerSub:
    '從一次簡短交流開始——我們會坦誠建議您保留現有 SaaS、外掛伴生應用 + MCP，或建置自有系統。',
  ctaBannerContact: '評估我的專案 →',
  rdBadge: '前沿研發試點',
  rdText:
    '探索方向：基於工程圖紙（CAD/PDF）並結合歷史工廠工時的輔助報價估算，嚴格於 NDA 與隔離合成資料下推進。',

  diagnostic: {
    kicker: '60 秒快速自測',
    title: '現有 SaaS 應該留用、外掛增強，還是全面替換？',
    subtitle: '勾選符合您團隊現況的選項：',
    questions: [
      { id: 'seats', text: '每新增員工或偶發使用者，按席位訂閱費用就明顯攀升', weight: 2 },
      { id: 'excel', text: '團隊每週仍需匯出至試算表才能套用真實業務或毛利規則', weight: 2 },
      { id: 'champion', text: '內部有 1 位積極的核心業務使用者願意共同打磨更好用的工具', weight: 2 },
      { id: 'erp', text: '現有財務／稅務 ERP 運作穩定，不希望輕易替換', weight: 1 },
      { id: 'mcp', text: '管理層希望能在 Claude 或 ChatGPT 中安全查詢並操作業務流程', weight: 1 },
    ],
    yesLabel: '是',
    noLabel: '否',
    resultKeep: {
      badge: '建議：繼續使用標準 SaaS',
      title: '現階段無需客製開發',
      advice: '若訂閱成本溫和且試算表繞行不多，標準軟體最具性價比，待規模或痛點擴大後再評估。',
    },
    resultWrap: {
      badge: '建議：自有伴生應用 + 原生 MCP',
      title: '保留穩定核心，僅替換高頻摩擦層',
      advice: '保持現有會計／ERP 不動，於 2–4 週內針對核心瓶頸疊加輕量自有模組與 MCP 伺服器。',
    },
    resultSwap: {
      badge: '建議：建置自有軟體替代 SaaS',
      title: '36 個月投資報酬顯著（自有平台 + MCP）',
      advice: '高昂席位費、試算表繞行與內部推動者齊備，最適合先以 10 天沙盒原型驗證再正式上線。',
    },
    ctaBtn: '與 Akemis 討論評估結果 →',
  },

  decisionCard: {
    badge: '實戰樣本 · 嚴格 1 頁',
    title: '功能決策卡 #04 — 折讓單與銀行對帳鎖定',
    meta: '閱讀時間：90 秒 · 精煉、可驗證、零 AI 冗長敘述',
    triggerLabel: '1. 業務觸發與目標',
    triggerText:
      '財務針對已收款 EUR 發票開立部分折讓單時，系統自動扣減應收淨額，且絕不改動已鎖定的原始法定發票 PDF。',
    rulesLabel: '2. 精確業務規則與邊界條件',
    rules: [
      '折讓單總額絕不可超過原發票尚未沖減的餘額。',
      '採用嚴格連續稅務編號（CN-YYYY-NNNN），開立後禁止刪除。',
      '多幣別銀行對帳以發票幣別為準，匯兌損益獨立入帳。',
      '僅 ADMIN 角色可簽發；MCP 工具僅建立草稿，需於網頁端明確確認。',
    ],
    outOfScopeLabel: '3. 本週期明確不包含',
    outOfScope: '自動發起銀行付款與批次稅務匯出（排入下一週期）。',
    checksLabel: '4. 業務負責人的 3 分鐘沙盒驗收',
    checks: [
      '嘗試開立超額折讓單 → 系統攔截並提示精確可用餘額。',
      '簽發合法部分折讓單 → 淨額自動更新並寫入不可竄改稽核日誌。',
      '透過 Claude MCP 觸發 → 僅產生草稿，顯示於簽核收件匣。',
    ],
  },

  entries: [
    {
      slug: 'ai-operable-apps-mcp',
      kind: 'brief',
      kindLabel: '高階簡報',
      readTime: '4 分鐘',
      tag: '原生 MCP',
      title: '讓企業內部應用原生支援 AI 操控（CEO 的 MCP 實用指南）',
      metaTitle: '讓業務應用支援 AI 操控 (MCP) | Akemis 實戰指南',
      metaDesc:
        '透過 Model Context Protocol (MCP) 讓管理層在 Claude 或 ChatGPT 中以同等 RBAC 權限安全操作財務、人事與合規系統。',
      summary:
        '替換按席位付費軟體可節省成本；讓自有應用原生支援從 Claude 或 ChatGPT 操控，則會徹底革新企業運作效率。',
      keyTakeaways: [
        '同一套經稽核的服務層同時驅動結構化 Web 介面與認證 MCP 工具。',
        '對話式操作可跨模組聯動（財務 + 合規 + 知識庫），打破 SaaS 孤島。',
        '權限絕不降級：每次 MCP 呼叫均受使用者 OAuth、RBAC 與草稿簽核約束。',
      ],
      sections: [
        {
          heading: '雙介面架構：Web 介面 + OAuth 認證 MCP',
          bullets: [
            '日常結構化輸入與簽核使用高速確定性 Web 介面。',
            '跨系統彙整、異常排查與高階簡報直接於 Claude / ChatGPT 透過 MCP 執行。',
            '所有金額計算與規則校驗仍在經稽核的後端程式碼中確定性運行。',
          ],
        },
      ],
    },
    {
      slug: 'data-sovereignty-tiers',
      kind: 'brief',
      kindLabel: '高階簡報',
      readTime: '3 分鐘',
      tag: 'GDPR 與隱私',
      title: '企業資料隱私與 AI：如何選擇您的資料主權層級',
      metaTitle: '企業 AI 資料主權三級架構 | Akemis 實戰指南',
      metaDesc: '在不向外部大模型暴露定價、財務或人事資料的前提下享有 AI 工程加速。',
      summary:
        '最大迷思在於以為 AI 加速開發就必須把正式資料傳給大模型。80% 的自有業務系統於執行期零位元組接觸外部 LLM。',
      keyTakeaways: [
        '清楚區分「用 AI 建置」與「執行期呼叫 AI」。',
        '專案啟動前確認三級資料主權架構，消除財務與法務疑慮。',
        '整併零散 SaaS 至自有平台，大幅縮減 GDPR 次處理者清單。',
      ],
      sections: [
        {
          heading: '三級主權模型',
          bullets: [
            '層級 1（預設）：執行期零 LLM，100% 確定性程式碼與專屬資料庫。',
            '層級 2（受控擷取）：僅針對 PDF／訊息解析採用簽約零留存企業 API + 人工確認。',
            '層級 3（私有隔離）：開源模型完全部署於客戶私有 VPC 或本地硬體。',
          ],
        },
      ],
    },
    {
      slug: 'build-vs-keep-saas',
      kind: 'brief',
      kindLabel: '高階簡報',
      readTime: '4 分鐘',
      tag: '決策框架',
      title: '留用還是自建：如何以 1 頁決策卡高效界定需求',
      metaTitle: '留用 vs 自建與 1 頁功能決策卡 | Akemis 實戰指南',
      metaDesc: '何時不應客製開發，以及如何用 1 頁決策卡取代冗長文件並避免脆弱原型。',
      summary:
        'AI 將編碼時間壓縮了 5–10 倍，真正的瓶頸在於釐清業務邊界，並誠實判斷何時該留用標準 SaaS。',
      keyTakeaways: [
        '通用且低成本的標準工具直接留用，無需重複造輪子。',
        '每個成功專案背後皆需 1 位願意實測畫面的核心業務推動者。',
        '嚴格 1 頁功能決策卡 + 48–72 小時沙盒驗證，兼顧嚴謹與敏捷。',
      ],
      sections: [
        {
          heading: '何時不應客製開發',
          bullets: [
            '郵件、標準法定薪酬或通用總帳等高度商品化工具。',
            '訂閱成本低且幾乎無需試算表繞行的小型團隊。',
            '缺乏內部業務窗口每週花 30 分鐘體驗真實畫面的專案。',
          ],
        },
      ],
      showDecisionCard: true,
    },
    {
      slug: 'unified-internal-platforms',
      kind: 'case',
      kindLabel: '架構範式',
      readTime: '3 分鐘',
      tag: 'SaaS 替代',
      title: '將知識庫、績效管理與 ISO 27001 合規統一至自有平台',
      metaTitle: '架構範式：自有知識庫、HR 與合規中心 | Akemis 實戰指南',
      metaDesc: '整合分散的按席位知識庫、績效、招募與合規工具至統一 SSO 與 MCP 架構。',
      summary:
        '跨區服務企業常同時為知識庫、目標考核、招募與 ISO 27001 支付 4 套席位費，導致帳號與權限割裂。',
      keyTakeaways: [
        '統一預設拒絕型 SSO 與人員主目錄，杜絕重複建帳。',
        '私有檔案儲存按紀錄鑑權，避免公開連結外洩。',
        '原生 MCP 打通制度文件與稽核證據核查。',
      ],
      sections: [
        {
          heading: '核心模組化交付內容',
          bullets: [
            '自有知識庫：多層空間、協作富文本、依頁私有附件與 MCP。',
            '目標與 1:1 平台：多角色治理、區域辦公室邊界、獨立 HR 簽核與不可竄改紀錄。',
            '招募與派駐 ATS：舊資料唯讀歸檔無縫切換 + 附件防毒掃描。',
            'ISO 27001 & GDPR 合規中心：控制項、證據庫、風險台帳與外部稽核無密碼 SSO。',
          ],
        },
      ],
    },
    {
      slug: 'multi-currency-finance-ledger',
      kind: 'case',
      kindLabel: '架構範式',
      readTime: '3 分鐘',
      tag: '從零自研',
      title: '以自有程式碼營運多幣別財務、銀行對帳與顧問結算',
      metaTitle: '架構範式：多幣別自有帳務與 MCP | Akemis 實戰指南',
      metaDesc: 'Akemis 自身日常運作的多幣別開票、自動銀行對帳、顧問入口與 MCP 系統實踐。',
      summary:
        '我們並未拼湊多套財務訂閱與試算表，而是從零打造了自己的多幣別帳務系統，並每日用以營運公司真實財務。',
      keyTakeaways: [
        '多銀行自動流水核對大幅縮短月底結帳時間。',
        '855+ 自動化測試與隔離 CI 門禁守護每次發布。',
        'Web 介面與 Streamable HTTP MCP 雙端同步操控。',
      ],
      sections: [
        {
          heading: '歐亞跨境營運核心特性',
          bullets: [
            '多幣別發票、鎖定折讓單、匯差追蹤與一鍵年度稽核包。',
            '多銀行流水自動匯入與人工例外複核。',
            '顧問自助入口（免密連結登入、銀行帳號遮罩、變更審核）。',
          ],
        },
      ],
    },
    {
      slug: 'erp-companion-without-rip-and-replace',
      kind: 'case',
      kindLabel: '架構範式',
      readTime: '3 分鐘',
      tag: 'ERP 伴生',
      title: '保留穩定法定 ERP，僅替換每日高頻摩擦環節',
      metaTitle: '架構範式：傳統 ERP 伴生與自動接單 | Akemis 實戰指南',
      metaDesc: '在不推倒重做財務 ERP 的前提下，現代化改造訊息接單、排程與庫存預警。',
      summary:
        '許多中小企業因擔心影響現有稅務 ERP 而遲遲無法升級。更穩妥的做法是保持核心不動，在外圍疊加輕量現代營運層。',
      keyTakeaways: [
        '對現有法定會計與稅務開票零衝擊。',
        '精準解決高頻痛點：非結構化訊息接單、生產批次排程與庫存預警。',
        '先於歐盟雲端合成資料環境完成驗證，再串接真實管道。',
      ],
      sections: [
        {
          heading: '低風險伴生架構',
          bullets: [
            '官方訊息雲端 API 自動將非結構化客戶訂單解析為結構化草稿。',
            '簡潔網頁端管理日常排產批次、庫存告警與人工確認。',
            '未經操作員明確確認，絕不寫入原有 ERP。',
          ],
        },
      ],
    },
  ],
}
