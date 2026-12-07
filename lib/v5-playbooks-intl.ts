import type { PlaybooksBundle } from './v5-playbooks'

export const ES_PLAYBOOKS_BUNDLE: PlaybooksBundle = {
  navMcp: 'Ejemplos',
  navPlaybooks: 'Dosieres técnicos',

  patternsKicker: 'EJEMPLOS REALES · PARA EMPRESAS EN CRECIMIENTO',
  patternsH2: 'Herramientas reales del día a día, propiedad de la empresa',
  patternsSub:
    'Creadas para equipos internacionales cansados de pagar cuotas mensuales por empleado cada vez más altas o de parchear programas rígidos con Excel. Estas son cuatro herramientas reales que entregamos.',
  patternsCta: 'Leer los casos completos y dosieres técnicos →',
  patterns: [
    {
      category: 'Manual interno y auditorías',
      badge: 'En uso diario',
      title: 'Manual de la empresa y centro de auditorías',
      line: 'Todos los procedimientos en un solo lugar, carpetas privadas por equipo y acceso de solo lectura en 1 clic para auditores externos.',
      slug: 'unified-internal-platforms',
    },
    {
      category: 'Personal y selección',
      badge: 'En uso diario',
      title: 'Evaluaciones, reuniones 1:1 y seguimiento de selección',
      line: 'Cada oficina regional ve solo a su propio personal, con aprobaciones claras de los responsables y sin cuotas por empleado.',
      slug: 'unified-internal-platforms',
    },
    {
      category: 'Finanzas y facturación',
      badge: 'En uso · Nuestra propia herramienta',
      title: 'Facturación multidivisa y conciliación bancaria',
      line: 'Cruza automáticamente los cobros del banco con las facturas y permite a los colaboradores enviar sus facturas desde su propio portal.',
      slug: 'multi-currency-finance-ledger',
    },
    {
      category: 'Conserve su contabilidad',
      badge: 'Piloto activo · UE',
      title: 'Herramienta moderna de pedidos sobre su contabilidad actual',
      line: 'Deja intacto su programa de contabilidad de confianza y convierte pedidos desordenados por correo y WhatsApp en borradores limpios.',
      slug: 'erp-companion-without-rip-and-replace',
    },
  ],

  mcpKicker: 'FÁCIL DE USAR PARA TODOS',
  mcpH2: 'Use un panel claro, o simplemente pregunte con sus palabras',
  mcpSub:
    'Su equipo dispone de una aplicación web clara para el día a día, con botones y tablas. Y cuando un responsable quiere una respuesta o un resumen rápido, también puede preguntarlo con sus propias palabras, con los mismos permisos y las mismas reglas de seguridad.',
  uiPaneLabel: 'Su panel web de cada día',
  chatPaneLabel: 'O simplemente haga una pregunta (ChatGPT / Claude)',
  toolsLabel: 'Lo que ocurre automáticamente entre bastidores',
  guardrailNote:
    'Cada persona ve solo su área autorizada, las cifras se calculan de forma fiable y nunca se envía ni se paga nada sin aprobación humana.',
  scenarios: [
    {
      id: 'finance',
      tab: 'Facturas y cobros',
      uiTitle: 'Facturas pendientes y conciliación bancaria',
      uiRows: [
        { label: 'Factura n.º 0148 · EUR', value: 'Cobrada · Banco A', status: 'Conciliada automáticamente' },
        { label: 'Factura n.º 0151 · USD', value: '9 días de retraso', status: 'Requiere seguimiento' },
        { label: 'Pagos a colaboradores de noviembre', value: '18 facturas', status: 'Pendiente del responsable' },
      ],
      chatPrompt:
        '«Comprueba qué facturas en EUR y USD siguen sin cobrar frente a los extractos bancarios de esta semana, marca las que lleven más de 7 días de retraso y redacta recordatorios amables sin enviarlos.»',
      mcpTools: ['Revisa las facturas pendientes', 'Compara los extractos bancarios', 'Guarda borradores de correo para su revisión'],
      chatOutcome:
        'Revisa 2 cuentas bancarias y 47 facturas en 6 segundos, detecta 1 factura vencida y guarda un borrador de recordatorio a la espera de su aprobación.',
    },
    {
      id: 'compliance',
      tab: 'Manual y auditorías',
      uiTitle: 'Procedimientos de la empresa y lista de auditoría',
      uiRows: [
        { label: 'Política de accesos v3.2', value: 'Punto de auditoría A.5', status: 'Al día' },
        { label: 'Revisión de seguridad de proveedor', value: 'Riesgo bajo', status: 'Vence en 12 días' },
        { label: 'Guía de incorporación', value: 'Manual', status: 'Publicada' },
      ],
      chatPrompt:
        '«Enumera los documentos de auditoría con más de 90 días, busca las páginas correspondientes de nuestro manual interno y redacta un breve resumen para la próxima auditoría.»',
      mcpTools: ['Revisa los puntos de auditoría vencidos', 'Consulta el manual de la empresa', 'Prepara el resumen de auditoría'],
      chatOutcome:
        'Reúne en segundos las listas de auditoría y las políticas internas, y crea una lista de acciones clara con enlaces exactos a cada página de origen.',
    },
    {
      id: 'hr',
      tab: 'Equipo y personal',
      uiTitle: 'Objetivos trimestrales, reuniones 1:1 y selección',
      uiRows: [
        { label: 'Revisiones de objetivos T4 · Europa', value: '42 / 48', status: '6 pendientes' },
        { label: 'Reuniones 1:1 mensuales', value: '91 %', status: 'En plazo' },
        { label: 'Puesto abierto · Responsable de operaciones', value: '3 finalistas', status: 'Solo visible para el responsable' },
      ],
      chatPrompt:
        '«Resume el avance de los objetivos del T4 de mi oficina, muéstrame quién no ha tenido una reunión 1:1 en 30 días y propón temas para tratar.»',
      mcpTools: ['Revisa los objetivos de su oficina', 'Detecta reuniones 1:1 pendientes', 'Propone un orden del día'],
      chatOutcome:
        'Muestra solo el equipo de su propia oficina, sin acceso a otros departamentos, listo en segundos para la reunión de dirección del lunes.',
    },
  ],
  sovereigntyHeading: '¿Le preocupa que la IA vea datos confidenciales? Usted elige su nivel de privacidad:',
  sovereigntyLinkLabel: 'Para equipos de TI: detalles de seguridad y privacidad →',
  tiers: [
    {
      badge: 'Opción 1 · La más elegida',
      title: 'Software clásico (sin IA sobre datos reales)',
      llmTouch: 'Ningún dato de la empresa se envía nunca a la IA',
      summary: 'Usamos herramientas modernas solo para crear su software más rápido. Una vez en marcha, funciona al 100 % como un software de gestión tradicional y sólido.',
    },
    {
      badge: 'Opción 2 · IA privada',
      title: 'Modo privado de documentos y asistente',
      llmTouch: 'Nunca se usa para entrenar una IA pública',
      summary: 'Conexiones privadas leen por usted los PDF, facturas o correos de proveedores, y su equipo conserva siempre la aprobación final.',
    },
    {
      badge: 'Opción 3 · Control máximo',
      title: 'Instalado en sus propios servidores',
      llmTouch: 'Los datos nunca salen de la red de su empresa',
      summary: 'Para planos, expedientes jurídicos o registros financieros muy sensibles, todo funciona exclusivamente en infraestructura que usted posee y controla.',
    },
  ],

  featuredKicker: 'PARA SU EQUIPO TÉCNICO O DE TI',
  featuredH2: '¿Quiere revisar nuestra arquitectura, seguridad, ISO 27001 y detalles MCP?',
  featuredAllBtn: 'Leer los dosieres técnicos →',
  readPlaybookLabel: 'Ver detalles →',
  securityLinkLabel: 'Seguridad y privacidad →',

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
  navMcp: 'Beispiele',
  navPlaybooks: 'Technische Dossiers',

  patternsKicker: 'ECHTE BEISPIELE · FÜR WACHSENDE UNTERNEHMEN',
  patternsH2: 'Echte Werkzeuge für den Alltag – im Besitz des Unternehmens',
  patternsSub:
    'Gebaut für internationale Teams, die genug davon haben, steigende Monatsgebühren pro Mitarbeiter zu zahlen oder starre Programme mit Excel zu flicken. Hier sind vier echte Werkzeuge, die wir liefern.',
  patternsCta: 'Alle Fallbeispiele & technischen Dossiers lesen →',
  patterns: [
    {
      category: 'Handbuch & Audits',
      badge: 'Im täglichen Einsatz',
      title: 'Firmenhandbuch & Audit-Zentrale',
      line: 'Alle Abläufe an einem Ort, private Ordner pro Team und Lesezugriff per Klick für externe Prüfer.',
      slug: 'unified-internal-platforms',
    },
    {
      category: 'Personal & Recruiting',
      badge: 'Im täglichen Einsatz',
      title: 'Mitarbeitergespräche, 1:1s & Bewerber-Übersicht',
      line: 'Jedes Regionalbüro sieht nur seine eigenen Leute, mit klaren Freigaben durch Führungskräfte und ohne Gebühren pro Mitarbeiter.',
      slug: 'unified-internal-platforms',
    },
    {
      category: 'Finanzen & Rechnungen',
      badge: 'Live · Unser eigenes Werkzeug',
      title: 'Rechnungen in mehreren Währungen & Bankabgleich',
      line: 'Ordnet Zahlungseingänge automatisch den Rechnungen zu und lässt Freelancer ihre Rechnungen im eigenen Portal einreichen.',
      slug: 'multi-currency-finance-ledger',
    },
    {
      category: 'Buchhaltung bleibt',
      badge: 'Aktives Pilotprojekt · EU',
      title: 'Modernes Bestellwerkzeug neben Ihrer Buchhaltung',
      line: 'Lässt Ihre bewährte Buchhaltungssoftware unangetastet und macht aus unübersichtlichen E-Mail- und WhatsApp-Bestellungen saubere Entwürfe.',
      slug: 'erp-companion-without-rip-and-replace',
    },
  ],

  mcpKicker: 'EINFACH FÜR ALLE',
  mcpH2: 'Ein übersichtliches Dashboard – oder einfach in eigenen Worten fragen',
  mcpSub:
    'Ihr Team bekommt eine klare Web-Anwendung für den Alltag, mit Schaltflächen und Tabellen. Und wenn eine Führungskraft schnell eine Antwort oder Zusammenfassung braucht, kann sie auch einfach in eigenen Worten fragen – mit genau denselben Berechtigungen und Sicherheitsregeln.',
  uiPaneLabel: 'Ihr tägliches Web-Dashboard',
  chatPaneLabel: 'Oder einfach eine Frage stellen (ChatGPT / Claude)',
  toolsLabel: 'Was automatisch im Hintergrund passiert',
  guardrailNote:
    'Jede Person sieht nur ihren freigegebenen Bereich, Zahlen werden zuverlässig berechnet, und nichts wird ohne menschliche Freigabe versendet oder bezahlt.',
  scenarios: [
    {
      id: 'finance',
      tab: 'Rechnungen & Zahlungen',
      uiTitle: 'Offene Rechnungen & Bankabgleich',
      uiRows: [
        { label: 'Rechnung Nr. 0148 · EUR', value: 'Bezahlt · Bank A', status: 'Automatisch zugeordnet' },
        { label: 'Rechnung Nr. 0151 · USD', value: '9 Tage überfällig', status: 'Nachfassen nötig' },
        { label: 'Freelancer-Zahlungen November', value: '18 Rechnungen', status: 'Wartet auf Freigabe' },
      ],
      chatPrompt:
        '„Prüfe, welche EUR- und USD-Rechnungen laut den Kontoauszügen dieser Woche noch offen sind, markiere alles, was mehr als 7 Tage überfällig ist, und entwirf freundliche Erinnerungen, ohne sie zu versenden.“',
      mcpTools: ['Prüft offene Rechnungen', 'Gleicht Kontoauszüge ab', 'Speichert E-Mail-Entwürfe zur Prüfung'],
      chatOutcome:
        'Prüft 2 Bankkonten und 47 Rechnungen in 6 Sekunden, findet 1 überfällige Rechnung und speichert einen freundlichen Erinnerungsentwurf, der auf Ihre Freigabe wartet.',
    },
    {
      id: 'compliance',
      tab: 'Handbuch & Audits',
      uiTitle: 'Firmenabläufe & Audit-Checkliste',
      uiRows: [
        { label: 'Zugriffsrichtlinie v3.2', value: 'Audit-Punkt A.5', status: 'Aktuell' },
        { label: 'Sicherheitsprüfung Lieferant', value: 'Geringes Risiko', status: 'Fällig in 12 Tagen' },
        { label: 'Einarbeitungsleitfaden', value: 'Handbuch', status: 'Veröffentlicht' },
      ],
      chatPrompt:
        '„Liste alle Audit-Unterlagen auf, die älter als 90 Tage sind, suche die passenden Seiten in unserem Firmenhandbuch und schreibe eine kurze Zusammenfassung für das nächste Audit.“',
      mcpTools: ['Prüft überfällige Audit-Punkte', 'Liest das Firmenhandbuch', 'Erstellt die Audit-Zusammenfassung'],
      chatOutcome:
        'Führt Audit-Checklisten und interne Richtlinien in Sekunden zusammen – mit einer klaren Aufgabenliste und genauen Links zu jeder Quellseite.',
    },
    {
      id: 'hr',
      tab: 'Team & Personal',
      uiTitle: 'Quartalsziele, 1:1s & Recruiting',
      uiRows: [
        { label: 'Zielgespräche Q4 · Europa', value: '42 / 48', status: '6 noch offen' },
        { label: 'Monatliche 1:1-Gespräche', value: '91 %', status: 'Im Plan' },
        { label: 'Offene Stelle · Leitung Operations', value: '3 Finalisten', status: 'Nur für Führungskraft sichtbar' },
      ],
      chatPrompt:
        '„Fasse den Fortschritt der Q4-Ziele in meinem Büro zusammen, zeige mir, wer seit 30 Tagen kein 1:1-Gespräch hatte, und schlage Gesprächspunkte vor.“',
      mcpTools: ['Prüft die Ziele Ihres Büros', 'Findet überfällige 1:1-Gespräche', 'Schlägt eine Tagesordnung vor'],
      chatOutcome:
        'Zeigt ausschließlich das Team Ihres eigenen Büros – kein Zugriff auf andere Abteilungen, in Sekunden bereit für die Montagsrunde.',
    },
  ],
  sovereigntyHeading: 'Bedenken, dass KI vertrauliche Firmendaten sieht? Sie wählen Ihre Datenschutzstufe:',
  sovereigntyLinkLabel: 'Für IT-Teams: Details zu Sicherheit & Datenschutz →',
  tiers: [
    {
      badge: 'Option 1 · Am beliebtesten',
      title: 'Klassische Software (keine KI auf Live-Daten)',
      llmTouch: 'Keinerlei Firmendaten gehen je an eine KI',
      summary: 'Moderne Werkzeuge nutzen wir nur, um Ihre Software schneller zu bauen. Im Betrieb läuft sie zu 100 % wie klassische, grundsolide Business-Software.',
    },
    {
      badge: 'Option 2 · Private KI',
      title: 'Privater Dokumenten- & Assistenzmodus',
      llmTouch: 'Nie zum Training öffentlicher KI verwendet',
      summary: 'Private Verbindungen lesen Lieferanten-PDFs, Rechnungen oder E-Mails für Sie – die endgültige Freigabe bleibt immer bei Ihrem Team.',
    },
    {
      badge: 'Option 3 · Maximale Kontrolle',
      title: 'Auf Ihren eigenen Servern installiert',
      llmTouch: 'Daten verlassen nie Ihr Firmennetz',
      summary: 'Für hochsensible Konstruktionszeichnungen, Rechtsakten oder Finanzunterlagen läuft alles ausschließlich auf Infrastruktur, die Ihnen gehört und die Sie kontrollieren.',
    },
  ],

  featuredKicker: 'FÜR IHR TECHNIK- ODER IT-TEAM',
  featuredH2: 'Möchten Sie Architektur, Sicherheit, ISO 27001 & MCP-Details prüfen?',
  featuredAllBtn: 'Technische Dossiers lesen →',
  readPlaybookLabel: 'Details ansehen →',
  securityLinkLabel: 'Sicherheit & Datenschutz →',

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
  navMcp: '案例',
  navPlaybooks: '技术资料',

  patternsKicker: '真实案例 · 为成长型企业打造',
  patternsH2: '真正的日常业务工具，归企业自己所有',
  patternsSub:
    '专为厌倦了按员工不断上涨的月费、或用 Excel 修补僵化软件的国际化团队打造。以下是我们交付的四个真实工具。',
  patternsCta: '阅读完整案例与技术资料 →',
  patterns: [
    {
      category: '内部手册与审计',
      badge: '日常使用中',
      title: '公司手册与审计中心',
      line: '所有流程集中一处，每个团队拥有私密文件夹，外部审计师一键获得只读访问。',
      slug: 'unified-internal-platforms',
    },
    {
      category: '人事与招聘',
      badge: '日常使用中',
      title: '绩效评估、一对一面谈与招聘跟踪',
      line: '每个区域办公室只看到自己的员工，主管审批清晰，且不按员工收费。',
      slug: 'unified-internal-platforms',
    },
    {
      category: '财务与开票',
      badge: '运行中 · 我们自己的工具',
      title: '多币种开票与银行对账',
      line: '自动将银行到账与发票匹配，并让外包人员在自己的门户中提交账单。',
      slug: 'multi-currency-finance-ledger',
    },
    {
      category: '保留现有会计系统',
      badge: '试点进行中 · 欧盟',
      title: '叠加在现有会计系统上的现代下单工具',
      line: '完全不动您信赖的会计软件，同时把杂乱的邮件和 WhatsApp 订单整理成清晰的草稿。',
      slug: 'erp-companion-without-rip-and-replace',
    },
  ],

  mcpKicker: '人人都能轻松上手',
  mcpH2: '使用清晰的管理界面，或者直接用日常语言提问',
  mcpSub:
    '您的团队获得一个清晰的日常网页应用，有按钮、有表格。当主管想快速得到答案或摘要时，也可以直接用日常语言提问，而且遵循完全相同的权限和安全规则。',
  uiPaneLabel: '您的日常网页管理界面',
  chatPaneLabel: '或者直接提问（ChatGPT / Claude）',
  toolsLabel: '后台自动完成的工作',
  guardrailNote:
    '每个人只能看到自己被授权的范围，数字计算可靠，未经人工批准绝不会发送或付款。',
  scenarios: [
    {
      id: 'finance',
      tab: '发票与收付款',
      uiTitle: '未付发票与银行对账',
      uiRows: [
        { label: '发票 #0148 · EUR', value: '已付款 · 银行 A', status: '已自动匹配' },
        { label: '发票 #0151 · USD', value: '逾期 9 天', status: '需要跟进' },
        { label: '11 月外包人员付款', value: '18 张账单', status: '等待主管审批' },
      ],
      chatPrompt:
        '“对照本周的银行流水，查一下哪些欧元和美元发票还没收到款，标出逾期超过 7 天的，并起草礼貌的催款提醒，先不要发送。”',
      mcpTools: ['检查未付发票', '核对银行流水', '保存邮件草稿供您审阅'],
      chatOutcome:
        '6 秒内核对 2 个银行账户和 47 张发票，找出 1 张逾期账单，并保存一封礼貌的提醒草稿，等待您批准。',
    },
    {
      id: 'compliance',
      tab: '手册与审计',
      uiTitle: '公司流程与审计清单',
      uiRows: [
        { label: '访问权限政策 v3.2', value: '审计项 A.5', status: '已更新' },
        { label: '供应商安全审查', value: '低风险', status: '12 天后到期' },
        { label: '新员工入职指南', value: '手册', status: '已发布' },
      ],
      chatPrompt:
        '“列出超过 90 天的审计文件，在公司手册里找到对应页面，并为即将到来的审计写一份简短摘要。”',
      mcpTools: ['检查逾期审计项', '查阅公司手册', '准备审计摘要'],
      chatOutcome:
        '几秒内汇总审计清单和内部政策，生成清晰的行动清单，并附上每个来源页面的准确链接。',
    },
    {
      id: 'hr',
      tab: '团队与人事',
      uiTitle: '季度目标、一对一面谈与招聘',
      uiRows: [
        { label: 'Q4 目标评估 · 欧洲', value: '42 / 48', status: '还有 6 个未完成' },
        { label: '每月一对一面谈', value: '91%', status: '进度正常' },
        { label: '空缺职位 · 运营主管', value: '3 位候选人', status: '仅主管可见' },
      ],
      chatPrompt:
        '“总结我所在办公室 Q4 目标的进展，告诉我谁已经 30 天没有一对一面谈，并建议谈话要点。”',
      mcpTools: ['查看本办公室的目标', '找出逾期的一对一面谈', '建议会议议程'],
      chatOutcome:
        '只显示您自己办公室的团队，无法访问其他部门，几秒内为周一的管理层会议准备就绪。',
    },
  ],
  sovereigntyHeading: '担心 AI 看到公司机密数据？隐私级别由您选择：',
  sovereigntyLinkLabel: '面向 IT 团队：查看安全与隐私详情 →',
  tiers: [
    {
      badge: '方案 1 · 最常选择',
      title: '传统软件（实时数据不使用 AI）',
      llmTouch: '公司数据绝不发送给 AI',
      summary: '我们只用现代工具来更快地开发您的软件。上线后，它完全像传统、稳固的业务软件一样运行。',
    },
    {
      badge: '方案 2 · 私有 AI',
      title: '私有文档与助手模式',
      llmTouch: '绝不用于训练公共 AI',
      summary: '私有连接为您读取供应商 PDF、发票或邮件，最终批准始终由您的团队掌握。',
    },
    {
      badge: '方案 3 · 最高控制',
      title: '安装在您自己的服务器上',
      llmTouch: '数据绝不离开公司网络',
      summary: '对于高度敏感的图纸、法律文件或财务记录，一切都只在您自己拥有并掌控的基础设施上运行。',
    },
  ],

  featuredKicker: '面向您的技术或 IT 团队',
  featuredH2: '想了解我们的架构、安全、ISO 27001 和 MCP 细节？',
  featuredAllBtn: '阅读技术资料 →',
  readPlaybookLabel: '查看详情 →',
  securityLinkLabel: '安全与隐私 →',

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
  navMcp: '案例',
  navPlaybooks: '技術資料',

  patternsKicker: '真實案例 · 為成長型企業打造',
  patternsH2: '真正的日常業務工具，歸企業自己所有',
  patternsSub:
    '專為厭倦了按員工不斷上漲的月費、或用 Excel 修補僵化軟體的國際化團隊打造。以下是我們交付的四個真實工具。',
  patternsCta: '閱讀完整案例與技術資料 →',
  patterns: [
    {
      category: '內部手冊與審計',
      badge: '日常使用中',
      title: '公司手冊與審計中心',
      line: '所有流程集中一處，每個團隊擁有私密資料夾，外部審計師一鍵獲得唯讀存取。',
      slug: 'unified-internal-platforms',
    },
    {
      category: '人事與招聘',
      badge: '日常使用中',
      title: '績效評估、一對一面談與招聘跟蹤',
      line: '每個區域辦公室只看到自己的員工，主管審批清晰，且不按員工收費。',
      slug: 'unified-internal-platforms',
    },
    {
      category: '財務與開票',
      badge: '運作中 · 我們自己的工具',
      title: '多幣種開票與銀行對帳',
      line: '自動將銀行到帳與發票匹配，並讓外包人員在自己的入口網站中提交帳單。',
      slug: 'multi-currency-finance-ledger',
    },
    {
      category: '保留現有會計系統',
      badge: '試點進行中 · 歐盟',
      title: '疊加在現有會計系統上的現代下單工具',
      line: '完全不動您信賴的會計軟體，同時把雜亂的郵件和 WhatsApp 訂單整理成清晰的草稿。',
      slug: 'erp-companion-without-rip-and-replace',
    },
  ],

  mcpKicker: '人人都能輕鬆上手',
  mcpH2: '使用清晰的管理介面，或者直接用日常語言提問',
  mcpSub:
    '您的團隊獲得一個清晰的日常網頁應用，有按鈕、有表格。當主管想快速得到答案或摘要時，也可以直接用日常語言提問，而且遵循完全相同的權限和安全規則。',
  uiPaneLabel: '您的日常網頁管理介面',
  chatPaneLabel: '或者直接提問（ChatGPT / Claude）',
  toolsLabel: '後臺自動完成的工作',
  guardrailNote:
    '每個人只能看到自己被授權的範圍，數字計算可靠，未經人工批准絕不會發送或付款。',
  scenarios: [
    {
      id: 'finance',
      tab: '發票與收付款',
      uiTitle: '未付發票與銀行對帳',
      uiRows: [
        { label: '發票 #0148 · EUR', value: '已付款 · 銀行 A', status: '已自動匹配' },
        { label: '發票 #0151 · USD', value: '逾期 9 天', status: '需要跟進' },
        { label: '11 月外包人員付款', value: '18 張帳單', status: '等待主管審批' },
      ],
      chatPrompt:
        '「對照本週的銀行流水，查一下哪些歐元和美元發票還沒收到款，標出逾期超過 7 天的，並起草禮貌的催款提醒，先不要發送。」',
      mcpTools: ['檢查未付發票', '核對銀行流水', '儲存郵件草稿供您審閱'],
      chatOutcome:
        '6 秒內核對 2 個銀行帳戶和 47 張發票，找出 1 張逾期帳單，並儲存一封禮貌的提醒草稿，等待您批准。',
    },
    {
      id: 'compliance',
      tab: '手冊與審計',
      uiTitle: '公司流程與審計清單',
      uiRows: [
        { label: '存取權限政策 v3.2', value: '審計項 A.5', status: '已更新' },
        { label: '供應商安全審查', value: '低風險', status: '12 天後到期' },
        { label: '新員工入職指南', value: '手冊', status: '已發布' },
      ],
      chatPrompt:
        '「列出超過 90 天的審計檔案，在公司手冊裡找到對應頁面，並為即將到來的審計寫一份簡短摘要。」',
      mcpTools: ['檢查逾期審計項', '查閱公司手冊', '準備審計摘要'],
      chatOutcome:
        '幾秒內彙總審計清單和內部政策，生成清晰的行動清單，並附上每個來源頁面的準確連結。',
    },
    {
      id: 'hr',
      tab: '團隊與人事',
      uiTitle: '季度目標、一對一面談與招聘',
      uiRows: [
        { label: 'Q4 目標評估 · 歐洲', value: '42 / 48', status: '還有 6 個未完成' },
        { label: '每月一對一面談', value: '91%', status: '進度正常' },
        { label: '空缺職位 · 營運主管', value: '3 位候選人', status: '僅主管可見' },
      ],
      chatPrompt:
        '「總結我所在辦公室 Q4 目標的進展，告訴我誰已經 30 天沒有一對一面談，並建議談話要點。」',
      mcpTools: ['檢視本辦公室的目標', '找出逾期的一對一面談', '建議會議議程'],
      chatOutcome:
        '只顯示您自己辦公室的團隊，無法存取其他部門，幾秒內為週一的管理層會議準備就緒。',
    },
  ],
  sovereigntyHeading: '擔心 AI 看到公司機密資料？隱私級別由您選擇：',
  sovereigntyLinkLabel: '面向 IT 團隊：檢視安全與隱私詳情 →',
  tiers: [
    {
      badge: '方案 1 · 最常選擇',
      title: '傳統軟體（即時資料不使用 AI）',
      llmTouch: '公司資料絕不傳送給 AI',
      summary: '我們只用現代工具來更快地開發您的軟體。上線後，它完全像傳統、穩固的業務軟體一樣運作。',
    },
    {
      badge: '方案 2 · 私有 AI',
      title: '私有文件與助手模式',
      llmTouch: '絕不用於訓練公共 AI',
      summary: '私有連接為您讀取供應商 PDF、發票或郵件，最終批准始終由您的團隊掌握。',
    },
    {
      badge: '方案 3 · 最高控制',
      title: '安裝在您自己的伺服器上',
      llmTouch: '資料絕不離開公司網路',
      summary: '對於高度敏感的圖紙、法律檔案或財務記錄，一切都只在您自己擁有並掌控的基礎設施上運作。',
    },
  ],

  featuredKicker: '面向您的技術或 IT 團隊',
  featuredH2: '想了解我們的架構、安全、ISO 27001 和 MCP 細節？',
  featuredAllBtn: '閱讀技術資料 →',
  readPlaybookLabel: '檢視詳情 →',
  securityLinkLabel: '安全與隱私 →',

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
