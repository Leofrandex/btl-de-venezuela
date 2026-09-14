/**
 * Fuente unica de contenido de BTL de Venezuela.
 *
 * Todo lo de aqui sale de la demo existente, que a su vez salio de informacion publica.
 * Ver ../../../CONTENT.md.
 *
 * REGLA QUE BLOQUEA: nada de esto se inventa. No agregar clientes, cifras, casos ni
 * testimonios que BTL no haya entregado. Ver ../../../CLAUDE.md.
 */

export const agencia = {
  nombre: 'BTL de Venezuela',
  tesis: 'Comunicacion 360. Alto impacto.',
  promesa: 'Sabemos vender lo que creamos.',
  servicio: 'Trabajando siempre al servicio de nuestros clientes.',
  invitacion: 'Tienes una idea? Contactanos ahora mismo.',
};

/** Las tres unidades. Las lineas salen de las paginas que CONTENT.md manda absorber. */
export const unidades = [
  {
    id: 'negocios',
    nombre: 'Unidad de Negocios',
    linea: 'Te acercamos a lo que piensa, siente y vive tu consumidor.',
    areas: ['Estrategias', 'Medios', 'Booking'],
  },
  {
    id: 'creativa',
    nombre: 'Unidad Creativa',
    linea: 'Nos apasiona crear y demostrar nuestras ideas.',
    areas: ['Concepto', 'POP', 'Eventos', 'Conferencias'],
  },
  {
    id: 'social',
    nombre: 'Social Marketing',
    linea: 'Creamos canales de comunicacion con contenido de interes y calidad.',
    areas: ['Marketing On Line', 'EndoMarketing', 'Green Marketing'],
  },
] as const;

/** Las diez areas, en el orden de la demo. */
export const areas = [
  'EndoMarketing',
  'Green Marketing',
  'Estrategias',
  'POP',
  'Marketing On Line',
  'Medios',
  'Booking',
  'Conferencias',
  'Eventos',
  'Concepto',
] as const;

/**
 * Los cinco pasos. Aqui la numeracion SI lleva informacion: es una secuencia real,
 * y saber que Legal va antes que Produccion es justo lo que distingue a BTL de una
 * agencia que solo conceptualiza.
 */
export const pasos = [
  { nombre: 'Concepto Creativo', que: 'La idea y su territorio.' },
  { nombre: 'Espacios', que: 'Donde ocurre, y si puede ocurrir ahi.' },
  { nombre: 'Legal', que: 'Permisos y cumplimiento antes de montar.' },
  { nombre: 'Produccion', que: 'El montaje y la ejecucion en sitio.' },
  { nombre: 'Resultados', que: 'Lo que la marca se lleva de vuelta.' },
] as const;

/** Dos oficinas. `zona` alimenta los relojes en vivo. */
export const oficinas = [
  { ciudad: 'Caracas', zona: 'America/Caracas', pais: 'Venezuela' },
  { ciudad: 'Miami', zona: 'America/New_York', pais: 'Estados Unidos' },
] as const;

export const contacto = {
  whatsapp: 'https://wa.me/584143241521',
  telefono: '+1 786 992 2746',
  redes: [
    { nombre: 'Instagram', url: 'https://instagram.com/btldevenezuela/' },
    { nombre: 'Facebook', url: 'https://www.facebook.com/btldevenezuela' },
    { nombre: 'Twitter', url: 'https://twitter.com/btldevenezuela' },
  ],
};

/**
 * Ranuras de portafolio. Deliberadamente SIN marca y SIN imagen.
 *
 * `tipo` describe la clase de trabajo, no al cliente. Cuando BTL entregue las fotos y
 * confirme que puede nombrar marcas, se llenan `marca` e `imagen`. Hasta entonces la
 * ranura se muestra vacia y se dice que esta vacia: insinuar una marca que no confirmaron
 * es exactamente lo que CLAUDE.md prohibe.
 */
export const ranurasPortafolio = [
  { tipo: 'Activacion de marca', formato: 'Retrato' },
  { tipo: 'Evento corporativo', formato: 'Panoramico' },
  { tipo: 'Material POP', formato: 'Cuadrado' },
  { tipo: 'Lanzamiento de producto', formato: 'Panoramico' },
  { tipo: 'Conferencia', formato: 'Retrato' },
  { tipo: 'Endomarketing', formato: 'Cuadrado' },
] as const;

/**
 * Las lineas de diseno. Cada una es una landing completa y terminada, con su propia
 * paleta, su propia tipografia y su propio comportamiento de scroll.
 *
 * Las cuatro primeras se construyeron el 2026-08-21, antes de que el cliente entregara
 * nada: cubren el mismo contenido scrapeado y se diferencian solo en el mundo visual,
 * porque en ese momento el contenido no estaba en discusion.
 *
 * Directriz es distinta y por eso va primero: se construyo el 2026-08-27 sobre el brief
 * que BTL envio, con su copy, su estructura de once secciones y su naranja de marca.
 * Lee de data/brief.ts, no de este archivo.
 */
export const variantes = [
  {
    ruta: '/directriz/',
    nombre: 'Directriz',
    referencia: 'Brief de BTL, 2026-08-26',
    paleta: 'Negro puro, hueso, naranja de marca #ED7620',
    voz: 'Anybody + Schibsted Grotesk',
    logica: 'No propone una direccion: ejecuta la que BTL escribio, seccion por seccion.',
    firma: 'El ancho variable de la letra como jerarquia y la flecha ascendente del logo.',
  },
  {
    ruta: '/corriente/',
    nombre: 'Corriente',
    referencia: 'Recorrido + Inmersion sobre el brief de BTL',
    paleta: 'Negro puro, hueso, naranja de marca #ED7620',
    voz: 'Anybody + Schibsted Grotesk',
    logica: 'El mismo brief que Directriz, pero recorrido en vez de leido.',
    firma: 'Titular que se deforma bajo el puntero y galeria curva con obra real.',
  },
  {
    ruta: '/taller/',
    nombre: 'Taller',
    referencia: 'NVE Experience Agency',
    paleta: 'Carton kraft, tinta negra, naranja de seguridad',
    voz: 'Archivo expandida + Martian Mono',
    logica: 'BTL es un oficio fisico. Se monta, se imprime, se pega, se desmonta.',
    firma: 'Pliego de calcomanias despegables y linea de produccion horizontal fijada.',
  },
  {
    ruta: '/sistema/',
    nombre: 'Sistema',
    referencia: 'R/GA',
    paleta: 'Papel frio, tinta, ultramar',
    voz: 'Instrument Serif + Schibsted Grotesk',
    logica: 'BTL no improvisa: tiene una taxonomia y un metodo con orden fijo.',
    firma: 'Portafolio que se apila al bajar y taxonomia desplegable de tres frentes.',
  },
  {
    ruta: '/inmersion/',
    nombre: 'Inmersion',
    referencia: 'Antfood',
    paleta: 'Negro, luz liquida, papel',
    voz: 'Bricolage Grotesque + Manrope',
    logica: 'Una activacion se siente antes de entenderse. La pagina tambien.',
    firma: 'Hero de fluido en WebGL, titular sensible al puntero y galeria en 3D.',
  },
  {
    ruta: '/recorrido/',
    nombre: 'Recorrido',
    referencia: 'NVE Experience Agency',
    paleta: 'Negro puro, hueso, verde acido',
    voz: 'Big Shoulders Display + Chivo Mono',
    logica: 'La imagen manda y el texto solo rotula. La pagina es el viaje de un montaje.',
    firma: 'Menu desplegable a pantalla completa y seis capitulos narrados al bajar.',
  },
] as const;

/**
 * Los seis capitulos del recorrido, para la linea 4.
 *
 * El espinazo son los cinco pasos reales de BTL, en su orden real. `La noche` es el
 * unico capitulo que no sale de la demo: es texto de oito que describe el oficio, no un
 * caso, ni un cliente, ni una cifra. La regla de CLAUDE.md sigue intacta.
 *
 * `ranuras` describe la MEDIA que va en cada capitulo. Van vacias y declaradas: esta es
 * la linea que mas depende de fotografia, y sin fotos hay que decirlo, no disimularlo.
 */
export const capitulos = [
  {
    clave: 'concepto',
    titulo: 'Concepto',
    epigrafe: 'La idea y su territorio.',
    linea: 'Antes que el lugar, la razon para ocuparlo.',
    ranuras: [
      { tipo: 'Pizarra de concepto', formato: 'Panoramico' },
      { tipo: 'Referencias de territorio', formato: 'Retrato' },
    ],
  },
  {
    clave: 'espacios',
    titulo: 'Espacios',
    epigrafe: 'Donde ocurre, y si puede ocurrir ahi.',
    linea: 'Un espacio se mide antes de imaginarlo lleno.',
    ranuras: [
      { tipo: 'Levantamiento del sitio', formato: 'Panoramico' },
      { tipo: 'Plano de montaje', formato: 'Cuadrado' },
    ],
  },
  {
    clave: 'legal',
    titulo: 'Legal',
    epigrafe: 'Permisos y cumplimiento antes de montar.',
    linea: 'El paso que nadie fotografia y sin el cual no hay evento.',
    ranuras: [{ tipo: 'Documentacion en sitio', formato: 'Retrato' }],
  },
  {
    clave: 'produccion',
    titulo: 'Produccion',
    epigrafe: 'El montaje y la ejecucion en sitio.',
    linea: 'Doce horas antes de que llegue nadie.',
    ranuras: [
      { tipo: 'Montaje de estructura', formato: 'Panoramico' },
      { tipo: 'Material POP en sitio', formato: 'Cuadrado' },
      { tipo: 'Equipo trabajando', formato: 'Retrato' },
    ],
  },
  {
    clave: 'noche',
    titulo: 'La noche',
    epigrafe: 'El unico momento que no se repite.',
    linea: 'Todo lo anterior existe para que esto dure unas horas.',
    ranuras: [
      { tipo: 'Activacion en marcha', formato: 'Panoramico' },
      { tipo: 'Publico en la experiencia', formato: 'Panoramico' },
    ],
  },
  {
    clave: 'resultados',
    titulo: 'Resultados',
    epigrafe: 'Lo que la marca se lleva de vuelta.',
    linea: 'A las tres de la manana el espacio vuelve a ser un espacio.',
    ranuras: [{ tipo: 'Registro de cierre', formato: 'Panoramico' }],
  },
] as const;

/**
 * Archivo horizontal de la linea 4. Mas ranuras vacias, en formatos distintos, para que
 * la galeria de arrastre tenga ritmo. Ninguna lleva marca: ver `ranurasPortafolio`.
 */
export const archivo = [
  { tipo: 'Activacion de marca', formato: 'Retrato' },
  { tipo: 'Lanzamiento de producto', formato: 'Panoramico' },
  { tipo: 'Material POP', formato: 'Cuadrado' },
  { tipo: 'Evento corporativo', formato: 'Panoramico' },
  { tipo: 'Conferencia', formato: 'Retrato' },
  { tipo: 'Endomarketing', formato: 'Cuadrado' },
  { tipo: 'Montaje de estructura', formato: 'Panoramico' },
  { tipo: 'Stand y punto de venta', formato: 'Retrato' },
] as const;

/**
 * Momentos de una activacion, para el bloque de proceso en tiempo real de Inmersion.
 * Describen el oficio, no un caso concreto: nada de esto nombra a un cliente.
 */
export const momentos = [
  { hora: '06:00', que: 'Llega el camion. Empieza el montaje.' },
  { hora: '11:30', que: 'Prueba de sonido y recorrido del equipo.' },
  { hora: '17:00', que: 'Puertas abiertas. La marca ya esta en pie.' },
  { hora: '23:45', que: 'Desmontaje. El espacio queda como estaba.' },
] as const;

