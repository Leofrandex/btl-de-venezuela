/**
 * Contenido del brief que BTL de Venezuela envió el 2026-08-26.
 *
 * Este archivo es DISTINTO de contenido.ts a propósito. contenido.ts sale de información
 * pública scrapeada y alimenta las cuatro líneas anteriores (Taller, Sistema, Inmersión,
 * Recorrido). Este trae el copy que el cliente escribió, y alimenta solo a Directriz.
 * Mezclarlos rompería las cuatro líneas que ya están en pie.
 *
 * REGLA QUE BLOQUEA: nada de aquí se inventa. Todo el texto visible sale del documento
 * del cliente. Lo que el brief no entregó va como ranura declarada, nunca rellenado.
 * Ver ../../../CLAUDE.md.
 *
 * Sin rayas largas en texto visible: el verificador bloquea por eso.
 */

export const marca = {
  nombre: 'BTL de Venezuela',
  desde: 'EST. 2006',
  micro: '20 AÑOS DE IMPACTO Y CONEXIÓN DE MARCA',
  titular: 'Haciendo que las cosas pasen.',
  bajada:
    '20 años transformando espacios en experiencias que conectan marcas líderes con grandes audiencias.',
  direccion: 'Definimos la dirección.',
  /* EL PIE REPITE EL HERO, EN GERUNDIO.

     El documento del cliente lo conjugaba distinto aquí -"Hacemos"- y durante un tiempo se
     respetó esa diferencia. Sebastián la cerró el 2026-09-09: la firma de la marca es una
     sola y se dice igual en los dos sitios. */
  pie: 'Haciendo que las cosas pasen.',
};

/**
 * Menú principal. Son las secciones finales de la página, las que pidió el equipo el
 * 2026-09-01: las que quedan después de eliminar "Nuestro trabajo" y de que "Nuestra
 * historia" pase a llamarse "Filosofía de agencia".
 */
export const navegacion = [
  { nombre: 'Trayectoria', ancla: '#trayectoria' },
  { nombre: 'Filosofía de agencia', ancla: '#manifiesto' },
  { nombre: 'Próximos hitos', ancla: '#hitos' },
  { nombre: 'Áreas de trabajo', ancla: '#areas' },
  { nombre: 'Marcas aliadas', ancla: '#marcas' },
  { nombre: 'Contacto', ancla: '#contacto' },
];

/**
 * Navegación del pie, sección 11.
 *
 * Hasta el 2026-09-01 repetía los nombres del brief, incluidos "Proyectos" y "Novedades",
 * que nunca tuvieron destino y salían apagados. El equipo pidió actualizarla a las
 * secciones finales, así que es el mismo juego que el menú de arriba más Inicio. Ya no
 * hay ninguna entrada sin destino.
 */
export const navegacionPie = [
  { nombre: 'Inicio', ancla: '#principal' },
  ...navegacion,
];

/**
 * Las seis cifras de la sección 3.
 *
 * `valor` es el número para el conteo animado y `prefijo` el signo, separados porque
 * CountUp anima el número, no la cadena. `sufijo` solo lo lleva la primera.
 */
export const cifras = [
  {
    valor: 20,
    prefijo: '+',
    sufijo: ' AÑOS',
    que: 'Liderazgo ininterrumpido en el marketing de experiencias y BTL.',
  },
  {
    valor: 500,
    prefijo: '+',
    sufijo: '',
    que: 'Producciones y activaciones convertidas en realidades memorables.',
  },
  {
    valor: 250,
    prefijo: '+',
    sufijo: '',
    que: 'Experiencias de alto impacto conectando audiencias en todo el país.',
  },
  {
    valor: 200,
    prefijo: '+',
    sufijo: '',
    que: 'Despliegues masivos y activaciones de gran escala ejecutadas con éxito.',
  },
  {
    valor: 200,
    prefijo: '+',
    sufijo: '',
    que: 'Marcas nacionales e internacionales que confían en nuestro criterio.',
  },
  {
    valor: 100,
    prefijo: '+',
    sufijo: '',
    que: 'Grandes espectáculos y conciertos producidos en múltiples formatos.',
  },
];

/** Manifiesto de marca, sección 4. Texto íntegro del cliente, partido en párrafos. */
export const manifiesto = {
  /* El brief del cliente titula esta sección "MANIFIESTO DE MARCA" y oito la había puesto
     como "NUESTRA HISTORIA", que era una decisión editorial nuestra. El 2026-09-01 el
     equipo de BTL zanjó el punto: es "FILOSOFÍA DE AGENCIA". Ya no hay nada que
     preguntar. El cuerpo del texto no se toca, que sí es del cliente. */
  kicker: 'FILOSOFÍA DE AGENCIA',
  titular: 'Definimos la dirección.',
  parrafos: [
    'En 20 años hemos aprendido que las mejores ideas no valen nada si no se saben ejecutar.',
    'Combinamos estrategia de marca, creatividad audaz, producción en terreno e inteligencia artificial para crear momentos que la gente recuerda. Desde campañas comerciales para aerolíneas, bancos, seguros, casas de apuestas y productos de consumo masivo hasta hitos urbanos que reúnen a miles de personas, convertimos la visión de tu marca en experiencias vivas.',
    'Porque no se trata solo de imaginar el impacto. Se trata de saber cómo hacerlo pasar.',
  ],
};

/**
 * Próximos hitos, sección 5.
 *
 * Hasta el 2026-12-09 vendía el patrocinio de la gira de Karina. El evento pasó y BTL la
 * cambió por una sección genérica con un formulario que sirve para cualquier evento.
 * Título, copy, botón y campos los mandó BTL ese día. El kicker no vino en el envío:
 * se dejó "PRÓXIMOS HITOS", la parte que no hablaba de Karina.
 */
export const hito = {
  kicker: 'PRÓXIMOS HITOS',
  titularSeccion: 'Lo próximo lo creamos juntos.',
  titular: 'Las grandes experiencias comienzan con una conversación.',
  parrafos: [
    'Creamos oportunidades para que las marcas conecten con sus audiencias a través del entretenimiento, la cultura, el deporte, la innovación y las experiencias en vivo.',
    'Conceptualizamos proyectos, desarrollamos plataformas de patrocinio y diseñamos experiencias a la medida de los objetivos de cada marca.',
    '20 años haciendo que las cosas pasen. Ahora, hagamos que pase lo próximo.',
  ],
  cta: 'HAGAMOS QUE PASE →',
  formulario: {
    titulo: 'Construyamos algo juntos.',
    entrada:
      'Toda gran experiencia comienza con una idea. Cuéntanos qué tienes en mente y nosotros nos encargamos de hacer que las cosas pasen.',
    asunto: 'Próximos hitos: nueva idea',
    boton: 'Enviar',
    campos: [
      { id: 'nombre', etiqueta: 'Nombre y apellido', tipo: 'text', autocomplete: 'name' },
      { id: 'empresa', etiqueta: 'Empresa o marca', tipo: 'text', autocomplete: 'organization' },
      { id: 'telefono', etiqueta: 'Teléfono / WhatsApp', tipo: 'tel', autocomplete: 'tel' },
      {
        id: 'correo',
        etiqueta: 'Correo electrónico (opcional)',
        tipo: 'email',
        autocomplete: 'email',
        requerido: false,
      },
      {
        id: 'idea',
        etiqueta: '¿Qué tienes en mente? (opcional)',
        tipo: 'text',
        area: true,
        requerido: false,
      },
    ],
  },
};

/**
 * Formulario de "Impulsa tu marca", el que abre el botón de la cabecera.
 *
 * Los campos los dictó el equipo el 2026-09-01, en su orden: nombre y apellido, empresa o
 * marca, correo, teléfono y el brief del proyecto. Es distinto del de patrocinio, que
 * vende la gira de Karina: este es el contacto comercial general.
 *
 * `area` marca el campo largo, que se dibuja como <textarea> en vez de <input>.
 */
export const impulsa = {
  titulo: 'Impulsa tu marca',
  entrada: 'Cuéntanos qué necesitas y te respondemos por correo.',
  asunto: 'Impulsa tu marca: nuevo proyecto',
  boton: 'Enviar',
  campos: [
    {
      id: 'nombre',
      etiqueta: 'Nombre y apellido',
      tipo: 'text',
      autocomplete: 'name',
      area: false,
    },
    {
      id: 'empresa',
      etiqueta: 'Empresa o marca',
      tipo: 'text',
      autocomplete: 'organization',
      area: false,
    },
    { id: 'correo', etiqueta: 'Correo', tipo: 'email', autocomplete: 'email', area: false },
    { id: 'telefono', etiqueta: 'Teléfono', tipo: 'tel', autocomplete: 'tel', area: false },
    {
      id: 'brief',
      etiqueta: 'Detalles del proyecto',
      tipo: 'text',
      autocomplete: 'off',
      area: true,
    },
  ],
};

/** Campos del formulario de patrocinio. Salen tal cual del brief. */
export const camposPatrocinio = [
  { id: 'nombre', etiqueta: 'Nombre', tipo: 'text', autocomplete: 'name' },
  { id: 'empresa', etiqueta: 'Empresa', tipo: 'text', autocomplete: 'organization' },
  { id: 'cargo', etiqueta: 'Cargo', tipo: 'text', autocomplete: 'organization-title' },
  { id: 'telefono', etiqueta: 'Teléfono', tipo: 'tel', autocomplete: 'tel' },
  { id: 'correo', etiqueta: 'Correo', tipo: 'email', autocomplete: 'email' },
];

/**
 * Las ocho áreas de trabajo actualizadas.
 *
 * Cada área contiene su título, puntos de servicio, pregunta persuasiva, botón CTA,
 * asunto de correo/formulario y campos específicos de solicitud.
 *
 * Las fotos existentes se reasignan a las áreas consolidadas; las tres nuevas áreas
 * que aún no traen material fotográfico se declaran con ranuras vacías (regla CLAUDE.md).
 */
export const areas = [
  {
    id: 'estrategia',
    titulo: 'Estrategia & Marketing 360',
    puntos: [
      'Planes integrales de marketing 360°.',
      'Estrategia y planificación de marca.',
      'Conceptualización creativa de campañas.',
      'Diseño de experiencias de marca.',
      'Campañas BTL y ATL.',
      'Estrategias digitales.',
      'Planificación de medios y puntos de contacto.',
      'Dirección estratégica de campañas.',
    ],
    pregunta: '¿Listo para llevar tu marca más lejos?',
    boton: 'HABLEMOS DE ESTRATEGIA →',
    asunto: 'Proyecto de Estrategia & Marketing 360',
    camposFormulario: [
      { id: 'nombre', etiqueta: 'Nombre', tipo: 'text', autocomplete: 'name' },
      { id: 'empresa', etiqueta: 'Empresa', tipo: 'text', autocomplete: 'organization' },
      { id: 'correo', etiqueta: 'Correo', tipo: 'email', autocomplete: 'email' },
      { id: 'necesidad', etiqueta: '¿Qué necesita tu marca?', tipo: 'text' },
      { id: 'mensaje', etiqueta: 'Mensaje', tipo: 'text', area: true },
    ],
    hero: {
      src: '/obra/hero-estrategia.jpg',
      alt:
        'Escenario de la activación de Morena Lager, con el backing de la marca y la ruleta de dinámica, producido por BTL de Venezuela.',
    },
    galeria: [
      {
        src: '/obra/area-estrategia.jpg',
        alt: 'Concepto estratégico y de marca desarrollado por BTL de Venezuela.',
      },
    ],
  },
  {
    id: 'experiencias',
    titulo: 'Experiencias & Producción',
    puntos: [
      'Activaciones y experiencias de marca.',
      'Eventos corporativos.',
      'Eventos masivos.',
      'Producción de conciertos y espectáculos.',
      'Producción técnica y logística.',
      'Montajes y ejecución en terreno.',
    ],
    pregunta: '¿Tienes una experiencia en mente?',
    boton: 'HAGÁMOSLA REALIDAD →',
    asunto: 'Proyecto de Experiencias & Producción',
    camposFormulario: [
      { id: 'nombre', etiqueta: 'Nombre', tipo: 'text', autocomplete: 'name' },
      { id: 'empresa', etiqueta: 'Empresa', tipo: 'text', autocomplete: 'organization' },
      { id: 'tipo', etiqueta: 'Tipo de evento o experiencia', tipo: 'text' },
      { id: 'fecha', etiqueta: 'Fecha estimada', tipo: 'text' },
      { id: 'ciudad', etiqueta: 'Ciudad', tipo: 'text' },
      { id: 'mensaje', etiqueta: 'Mensaje', tipo: 'text', area: true },
    ],
    hero: {
      src: '/obra/hero-experiencias.jpg',
      alt:
        'Público lleno en la Concha Acústica durante un concierto de Desorden Público, producido por BTL de Venezuela.',
    },
    galeria: [
      {
        src: '/obra/area-experiencias-01.jpg',
        alt: 'Activación de marca de KitKat producida por BTL de Venezuela.',
      },
      {
        src: '/obra/area-experiencias-02.jpg',
        alt: 'Activación de marca de Mykonos producida por BTL de Venezuela.',
      },
    ],
  },
  {
    id: 'espacios-visualizacion',
    titulo: 'Diseño de Espacios & Visualización',
    puntos: [
      'Diseño y producción de stands.',
      'Arquitectura efímera.',
      'Espacios y exhibiciones de marca.',
      'Escenografías y ambientaciones.',
      'Renders y previsualizaciones 3D.',
      'Simulación visual de experiencias y montajes.',
    ],
    pregunta: '¿Quieres ver tu idea antes de hacerla realidad?',
    boton: 'VISUALICEMOS TU PROYECTO →',
    asunto: 'Proyecto de Diseño de Espacios & Visualización',
    camposFormulario: [
      { id: 'nombre', etiqueta: 'Nombre', tipo: 'text', autocomplete: 'name' },
      { id: 'empresa', etiqueta: 'Empresa', tipo: 'text', autocomplete: 'organization' },
      { id: 'tipo', etiqueta: 'Tipo de proyecto', tipo: 'text' },
      { id: 'mensaje', etiqueta: 'Mensaje', tipo: 'text', area: true },
      { id: 'archivo', etiqueta: 'Brief, plano o referencia (opcional)', tipo: 'file', requerido: false },
    ],
    hero: {
      src: '/obra/hero-espacios-visualizacion.jpg',
      alt:
        'Render del espacio de marca de Cerveza Zulia montado sobre contenedores, visualizado por BTL de Venezuela.',
    },
    galeria: [
      {
        src: '/obra/area-espacios-01.jpg',
        alt: 'Stand de exhibición diseñado y producido por BTL de Venezuela.',
      },
      {
        src: '/obra/area-espacios-02.jpg',
        alt: 'Espacio de marca y arquitectura efímera de BTL de Venezuela.',
      },
      {
        src: '/obra/area-visualizacion.jpg',
        alt: 'Render de previsualización de un montaje de marca, hecho por BTL de Venezuela.',
        entera: true,
      },
    ],
  },
  {
    id: 'comunicacion',
    titulo: 'Comunicación, Contenido & Visibilidad',
    puntos: [
      'Publicidad exterior.',
      'Branding e integración de marca.',
      'Intervenciones urbanas.',
      'Producción audiovisual.',
      'Piezas gráficas y audiovisuales.',
      'Cobertura de eventos y experiencias.',
    ],
    pregunta: '¿Quieres que tu marca sea imposible de ignorar?',
    boton: 'HAGAMOS QUE SE VEA →',
    asunto: 'Proyecto de Comunicación, Contenido & Visibilidad',
    camposFormulario: [
      { id: 'nombre', etiqueta: 'Nombre', tipo: 'text', autocomplete: 'name' },
      { id: 'marca', etiqueta: 'Marca', tipo: 'text', autocomplete: 'organization' },
      { id: 'necesidad', etiqueta: 'Tipo de necesidad', tipo: 'text' },
      { id: 'correo', etiqueta: 'Correo', tipo: 'email', autocomplete: 'email' },
      { id: 'mensaje', etiqueta: 'Mensaje', tipo: 'text', area: true },
    ],
    hero: {
      src: '/obra/hero-comunicacion.jpg',
      alt:
        'Valla de la campaña del Rockalandia Fest instalada en una avenida de Caracas por BTL de Venezuela.',
    },
    galeria: [
      {
        src: '/obra/area-comunicacion-01.jpg',
        alt: 'Integración de marca en una estación de servicio, comunicación y visibilidad de BTL de Venezuela.',
      },
      {
        src: '/obra/area-comunicacion-02.jpg',
        alt: 'Valla de publicidad exterior producida por BTL de Venezuela.',
      },
      {
        src: '/obra/area-comunicacion-03.jpg',
        alt: 'Pendones de campaña en la vía pública de Caracas, producidos por BTL de Venezuela.',
      },
    ],
  },
  {
    id: 'ia-interactiva',
    titulo: 'IA & Experiencias Interactivas',
    puntos: [
      'IA aplicada al marketing.',
      'Conceptualización creativa asistida por IA.',
      'Generación de imágenes y contenido.',
      'Videos conceptuales y storyboards con IA.',
      'Previsualizaciones con IA.',
      'Instalaciones interactivas.',
      'Integración de IA en experiencias de marca.',
      'Innovación tecnológica para eventos y activaciones.',
    ],
    pregunta: '¿Y si hacemos algo que tu audiencia no haya visto antes?',
    boton: 'EXPLOREMOS LA IDEA →',
    asunto: 'Proyecto de IA & Experiencias Interactivas',
    camposFormulario: [
      { id: 'nombre', etiqueta: 'Nombre', tipo: 'text', autocomplete: 'name' },
      { id: 'empresa', etiqueta: 'Empresa', tipo: 'text', autocomplete: 'organization' },
      { id: 'crear', etiqueta: '¿Qué quieres crear?', tipo: 'text' },
      { id: 'correo', etiqueta: 'Correo', tipo: 'email', autocomplete: 'email' },
      { id: 'mensaje', etiqueta: 'Cuéntanos tu idea', tipo: 'text', area: true },
    ],
    hero: {
      src: '/obra/hero-ia-interactiva.jpg',
      alt:
        'Túnel de pantallas LED de Laser Airlines con el paisaje de Caracas proyectado, producido por BTL de Venezuela.',
    },
    galeria: [
      {
        src: '/obra/area-ia-marketing.jpg',
        alt: 'Visual de stand de marca generado con inteligencia artificial por BTL de Venezuela.',
      },
      {
        src: '/obra/area-ia-experiencias.jpg',
        alt: 'Intervención de marca en un hito urbano, experiencia interactiva de BTL de Venezuela.',
      },
    ],
  },
  {
    id: 'booking-talent',
    titulo: 'Booking & Talent',
    puntos: [
      'Booking de artistas.',
      'Talento nacional e internacional.',
      'DJs y entretenimiento.',
      'Animadores y hosts.',
      'Influencers y personalidades.',
      'Negociación y contratación artística.',
      'Coordinación y logística de talento.',
    ],
    pregunta: '¿Buscas el talento ideal para tu próximo proyecto?',
    boton: 'HABLEMOS DE TALENTO →',
    asunto: 'Solicitud Booking & Talent',
    destinoTipo: 'mailto' as const,
    cuerpoMailto: 'Hola, quiero consultar disponibilidad de talento para...',
    hero: {
      src: '/obra/hero-booking-talent.jpg',
      alt:
        'Collage de doce fotografías de artistas en concierto, del archivo de booking de BTL de Venezuela.',
    },
    galeria: [
      {
        src: '/obra/karina-hito.jpg',
        alt: 'Booking y producción artística para conciertos por BTL de Venezuela.',
      },
    ],
  },
  {
    id: 'desarrollo-web',
    titulo: 'Desarrollo Web & Experiencias Digitales',
    puntos: [
      'Diseño y desarrollo de páginas web.',
      'Sitios web corporativos.',
      'Landing pages para campañas y eventos.',
      'UX/UI.',
      'Integraciones y funcionalidades web.',
      'Optimización y actualización.',
      'Mantenimiento y soporte.',
      'Desarrollo de experiencias digitales para marcas.',
    ],
    pregunta: '¿Tu próxima gran experiencia empieza en una pantalla?',
    boton: 'CONSTRUYÁMOSLA →',
    asunto: 'Proyecto de Desarrollo Web & Experiencias Digitales',
    camposFormulario: [
      { id: 'nombre', etiqueta: 'Nombre', tipo: 'text', autocomplete: 'name' },
      { id: 'empresa', etiqueta: 'Empresa', tipo: 'text', autocomplete: 'organization' },
      {
        id: 'tipo',
        etiqueta: 'Tipo de proyecto',
        tipo: 'select',
        opciones: ['Web corporativa', 'Landing page', 'Rediseño web', 'Mantenimiento', 'Otro'],
      },
      { id: 'correo', etiqueta: 'Correo', tipo: 'email', autocomplete: 'email' },
      { id: 'mensaje', etiqueta: 'Mensaje', tipo: 'text', area: true },
    ],
    hero: {
      src: '/obra/hero-desarrollo-web.jpg',
      alt:
        'Maqueta del sitio de BTL de Venezuela vista en monitor de escritorio, portátil y teléfono.',
    },
    galeria: [
      {
        src: '/obra/area-ia-produccion.jpg',
        alt: 'Desarrollo de experiencias digitales y contenido interactivo por BTL de Venezuela.',
      },
    ],
  },
  {
    id: 'trade-marketing',
    titulo: 'Trade Marketing & Activación Comercial',
    puntos: [
      'Activaciones en punto de venta.',
      'Promociones y experiencias comerciales.',
      'Sampling y degustaciones.',
      'Lanzamientos de producto.',
      'Material POP.',
      'Promotoría y personal de marca.',
      'Ejecución en retail.',
      'Despliegues comerciales.',
    ],
    pregunta: '¿Listo para llevar tu marca al punto de decisión?',
    boton: 'ACTIVEMOS TU MARCA →',
    asunto: 'Proyecto de Trade Marketing & Activación Comercial',
    camposFormulario: [
      { id: 'nombre', etiqueta: 'Nombre', tipo: 'text', autocomplete: 'name' },
      { id: 'empresa', etiqueta: 'Empresa', tipo: 'text', autocomplete: 'organization' },
      { id: 'tipo', etiqueta: 'Tipo de activación', tipo: 'text' },
      { id: 'ciudad', etiqueta: 'Ciudad o cobertura', tipo: 'text' },
      { id: 'correo', etiqueta: 'Correo', tipo: 'email', autocomplete: 'email' },
      { id: 'mensaje', etiqueta: 'Mensaje', tipo: 'text', area: true },
    ],
    hero: {
      src: '/obra/hero-trade-marketing-promotoras.jpg',
      alt:
        'Dos promotoras uniformadas de Farmatodo entregan material en un stand de activación dentro de un centro comercial.',
    },
    galeria: [
      {
        src: '/obra/area-experiencias-01.jpg',
        alt: 'Activación de marca KitKat en punto de venta producida por BTL de Venezuela.',
      },
    ],
  },
];

/**
 * El orden de las ocho tarjetas en la portada y navegación.
 */
const ordenTarjetas = [
  'estrategia',
  'experiencias',
  'espacios-visualizacion',
  'comunicacion',
  'ia-interactiva',
  'booking-talent',
  'desarrollo-web',
  'trade-marketing',
];

export const areasEnOrden = ordenTarjetas.map((id) => {
  const area = areas.find((a) => a.id === id);
  if (!area) throw new Error(`ordenTarjetas nombra un area que no existe: ${id}`);
  return area;
});

/**
 * Archivo de obra para la galería arrastrable de la línea Corriente.
 *
 * Solo entran las fotos cuyo asunto el cliente nombró. Desde que el documento clasifica
 * cada archivo bajo su área de trabajo, eso cubre las doce fotos de área. Las de hero y
 * manifiesto siguen fuera: llegaron como P1178160, P1402750, IMG_8299 e IMG_4894, sin
 * nombre de marca ni de evento, y rotularlas sería inventar de qué son.
 *
 * Este archivo crece solo. Cada foto de activación que BTL mande con el nombre del
 * cliente y una línea de qué se hizo entra aquí y la galería la muestra.
 */
export const obra = [
  { src: '/obra/area-experiencias-01.jpg', texto: 'Activación KitKat' },
  { src: '/obra/area-experiencias-02.jpg', texto: 'Activación Mykonos' },
  { src: '/obra/area-espacios-01.jpg', texto: 'Diseño de espacios y exhibición' },
  { src: '/obra/area-espacios-02.jpg', texto: 'Arquitectura efímera' },
  { src: '/obra/area-estrategia.jpg', texto: 'Estrategia y conceptualización' },
  { src: '/obra/area-comunicacion-01.jpg', texto: 'Comunicación y visibilidad' },
  { src: '/obra/area-comunicacion-02.jpg', texto: 'Publicidad exterior' },
  { src: '/obra/area-comunicacion-03.jpg', texto: 'Comunicación en vía pública' },
  { src: '/obra/area-visualizacion.jpg', texto: 'Visualización creativa' },
  { src: '/obra/area-ia-marketing.jpg', texto: 'IA aplicada al marketing' },
  { src: '/obra/area-ia-produccion.jpg', texto: 'Producción creativa con IA' },
  { src: '/obra/area-ia-experiencias.jpg', texto: 'Experiencias interactivas con IA' },
];

/**
 * Marcas aliadas, sección 8. Los nombres salen del brief.
 *
 * Se mantiene como lista de cadenas porque Corriente la consume así. Los archivos de
 * logo, que llegaron el 2026-08-30, viven en `logosAliados` justo debajo.
 */
export const marcasAliadas = [
  'Cervecería Regional',
  'Zulia',
  'Morena',
  'Cardenal',
  'Cardenal Ultra',
  'Malta Morena',
  'Coca-Cola',
  'BNC',
  'Seguros Venezuela',
  'Banco Plaza',
  'Avior',
  'Laser',
  'Rutaca',
  'Mykonos',
  'Venezolana de Aviación',
  'Salty Snacks',
  'PepsiCo (Doritos)',
  'Alimentos Mary',
  'Diablitos',
  'Galletas Caledonia',
  'Digitel',
  'Movistar',
  'Nestlé',
  'KitKat',
  'Toronto',
  'Farmatodo',
  'Munchy',
];

/**
 * Los archivos de logo de las marcas aliadas.
 *
 * Llegaron el 2026-08-30 en la carpeta ALIADOS del Drive del cliente: 27 archivos, uno
 * por cada nombre de `marcasAliadas`. La clave es el nombre tal cual aparece arriba, así
 * que si se agrega una marca sin su archivo, el hueco se ve en el código y no en la
 * página: la plantilla comprueba con `hayMedia` y la que no tenga archivo cae a texto.
 *
 * Los formatos son los que entregó el cliente. Tres llegaron en SVG y el resto en mapa
 * de bits ya recortado al contenido. Cuatro no tienen fondo transparente: Coca-Cola,
 * Galletas Caledonia y Malta Morena traen su bloque de color de marca, y Farmatodo un
 * fondo blanco. Cómo se muestra cada uno lo decide `logosEnColor`.
 *
 * REVISADO CONTRA EL DRIVE EL 2026-09-09. La carpeta DIAPO BLANCO trae hoy 26 archivos y
 * los 26 corresponden uno a uno con los de aquí. Dos habían cambiado y se reemplazaron:
 * Laser Airlines y Banco Plaza perdieron su eslogan ("La vida es un buen viaje" y "Tú
 * cuentas"), así que ahora son solo el logotipo. Los otros 24 son los mismos.
 *
 * Avior sigue siendo la excepción: no tiene versión blanca en esa carpeta -falta el
 * archivo 16 de la serie- y por eso es el único que va en SVG del lote del 2026-08-30.
 */
export const logosAliados: Record<string, string> = {
  'Cervecería Regional': '/marca/aliados/cerveceria-regional.png',
  Zulia: '/marca/aliados/zulia.png',
  Morena: '/marca/aliados/morena.png',
  Cardenal: '/marca/aliados/cardenal.png',
  'Cardenal Ultra': '/marca/aliados/cardenal-ultra.png',
  'Malta Morena': '/marca/aliados/malta-morena.png',
  'Coca-Cola': '/marca/aliados/coca-cola.png',
  BNC: '/marca/aliados/bnc.png',
  'Seguros Venezuela': '/marca/aliados/seguros-venezuela.png',
  'Banco Plaza': '/marca/aliados/banco-plaza.png',
  Avior: '/marca/aliados/avior.svg',
  Laser: '/marca/aliados/laser.png',
  Rutaca: '/marca/aliados/rutaca.png',
  Mykonos: '/marca/aliados/mykonos.png',
  'Venezolana de Aviación': '/marca/aliados/venezolana-de-aviacion.png',
  'Salty Snacks': '/marca/aliados/salty-snacks.png',
  'PepsiCo (Doritos)': '/marca/aliados/pepsico-doritos.png',
  'Alimentos Mary': '/marca/aliados/alimentos-mary.png',
  Diablitos: '/marca/aliados/diablitos.png',
  'Galletas Caledonia': '/marca/aliados/galletas-caledonia.png',
  Digitel: '/marca/aliados/digitel.png',
  Movistar: '/marca/aliados/movistar.png',
  'Nestlé': '/marca/aliados/nestle.png',
  KitKat: '/marca/aliados/kitkat.png',
  Toronto: '/marca/aliados/toronto.png',
  Farmatodo: '/marca/aliados/farmatodo.png',
  Munchy: '/marca/aliados/munchy.png',
};

/**
 * Tratamiento de la cinta de aliados.
 *
 * Los 27 logos se muestran en monocromo blanco sobre el fondo oscuro, usando los archivos
 * oficiales entregados en blanco plano calados sobre transparencia.
 */
export const tratamientoLogos: 'color' | 'tinta' = 'tinta';

/**
 * Las marcas que se libraban del teñido cuando la cinta era mixta.
 *
 * Ya no decide nada: `tratamientoLogos` manda sobre todas. Se conserva como registro histórico.
 */
export const logosEnColor: readonly string[] = [
  'Cervecería Regional',
  'Cardenal',
  'Cardenal Ultra',
  'Malta Morena',
  'Coca-Cola',
  'PepsiCo (Doritos)',
  'Diablitos',
  'Galletas Caledonia',
  'Toronto',
  'Munchy',
];

/**
 * Marcas que el brief nombra pero que hoy NO entran en la cinta.
 *
 * Vacía: Farmatodo ya cuenta con su archivo oficial en blanco transparente recortado.
 */
export const marcasSinArchivoUtil: readonly string[] = [];


/**
 * Contacto, secciones 9 y 10.
 *
 * El brief da el mismo teléfono para las dos bases. Se respeta hasta que el cliente
 * confirme si Caracas tiene número propio: inventar uno sería peor que repetirlo.
 */
/**
 * `pais` corona cada hub, en blanco y encima del nombre. Lo pidió Sebastián el 2026-09-09.
 *
 * No es contenido nuevo ni inventado: es el país de la ciudad que el propio brief da en
 * `lugar` -Caracas y Miami, Florida-, escrito aparte para que se lea de un vistazo que la
 * agencia opera en dos países. Si el cliente prefiere otra forma de nombrarlos, se cambia
 * aquí y no en la plantilla.
 */
export const bases = [
  {
    pais: 'VENEZUELA',
    nombre: 'HUB CARACAS',
    telefono: '+58 414 3241521',
    correo: 'contacto@btldevenezuela.com',
    lugar: 'Las Mercedes, Caracas.',
  },
  {
    pais: 'ESTADOS UNIDOS',
    nombre: 'HUB MIAMI',
    telefono: '+1 786 992 2746',
    correo: 'contacto@btldevenezuela.com',
    lugar: 'Miami, Florida',
  },
];

export const cierre = {
  kicker: 'CONTACTO DIRECTO',
  titular: '¿Tienes un reto para tu marca? Hablemos hoy.',
};

/**
 * Redes, secciones 1 y 11.
 *
 * ORDEN Y COMPOSICIÓN FIJADOS POR EL EQUIPO el 2026-09-01: WhatsApp, TikTok, Instagram,
 * Facebook, LinkedIn, YouTube. Twitter sale, que además nunca estuvo en el documento del
 * cliente: el doc pedía TikTok y la implementación había puesto Twitter. Ese desajuste
 * quedaba anotado en BRIEF-CLIENTE.md y esto lo cierra.
 *
 * `icono` es la clave del dibujo en components/IconoRed.astro. Se muestran solo los
 * iconos, sin el nombre y sin la palabra "Redes", que es lo que pidió el equipo.
 *
 * TIKTOK: Se agregó la dirección confirmada https://www.tiktok.com/@btldevenezuela.
 */
export const redes = [
  /* +1 de Miami, no el +58 de Caracas. Esta entrada alimenta TRES salidas -la barra
     lateral, el menu y el pie-, asi que era la que dejaba el +58 por todo el sitio.
     Corregido el 2026-09-14: todo lo que sea WhatsApp apunta al mismo numero. */
  { nombre: 'WhatsApp', icono: 'whatsapp', url: 'https://wa.me/17869922746' },
  { nombre: 'TikTok', icono: 'tiktok', url: 'https://www.tiktok.com/@btldevenezuela' },
  { nombre: 'Instagram', icono: 'instagram', url: 'https://www.instagram.com/btldevenezuela' },
  {
    nombre: 'Facebook',
    icono: 'facebook',
    url: 'https://www.facebook.com/btldevenezuela/?locale=es_LA',
  },
  {
    nombre: 'LinkedIn',
    icono: 'linkedin',
    url: 'https://www.linkedin.com/company/btl-solutions-de-venezuela-c.a./',
  },
  { nombre: 'YouTube', icono: 'youtube', url: 'https://www.youtube.com/@btldevenezuela' },
];

export const correoContacto = 'contacto@btldevenezuela.com';

/**
 * WhatsApp para el botón de reunión directa de la sección 10.
 *
 * `wa.me` lo quiere sin signos ni espacios; el rótulo se escribe aparte para poder
 * mostrarlo legible.
 */
export const whatsapp = {
  /* Miami, no Caracas: lo pidio Sebastian el 2026-09-11. Ese dia el cambio se aplico
     SOLO a este boton, y el +58 se quedo en `redes` y en la tarjeta del HUB CARACAS.
     El 2026-09-14 se corrigieron las dos: ya no queda ningun WhatsApp al +58. */
  enlace: 'https://wa.me/17869922746',
  rotulo: '+1 786 992 2746',
};

/**
 * Clave de Web3Forms para el formulario de patrocinio. Vacía a propósito: cuando
 * Sebastián la pegue, el formulario empieza a enviar sin tocar nada más. Mientras esté
 * vacía, el formulario se muestra pero avisa que todavía no envía.
 */
export const claveFormulario = '9aedaaad-dbfd-4dca-9d01-75c85cebab85';
