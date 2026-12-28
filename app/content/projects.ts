// Datos estructurados de los proyectos. El cuerpo del caso de estudio vive en content/proyectos/{slug}.md.
// Cada proyecto tiene dos vistas: `tecnico` (sitio personal) y `negocio` (sitio de proyectos, sin tecnologías).
// visibleEn decide en qué sitio aparece. Tiven queda solo en el personal hasta confirmar si puede ser caso freelance.
// draft: true → marca problem/decision/result/metric como "[BORRADOR – VALIDAR]" (hoy todos están validados).
// tecnico.arch / video: solo se muestran en el caso de estudio si existen.

export interface ProjectImage {
  src: string
  width: number
  height: number
  alt: string
}

// Dónde se muestra cada proyecto: personal (joangarfias.me) y/o proyectos (sitio para negocios)
export type Sitio = 'personal' | 'proyectos'

// Vista técnica (sitio personal): problema, decisión, resultado, rol y stack
export interface VistaTecnica {
  role: string
  problem: string | null
  decision: string | null
  result: string | null
  metric?: string | null
  arch?: string | null
  stack: string[]
}

// Vista de negocio (sitio de proyectos): SIN tecnologías ni jerga técnica (lo revisa check:sin-tecnologia)
export interface VistaNegocio {
  cliente: string
  situacion: string
  dolor: string
  cambio: string
  resultado: string
}

export interface Project {
  slug: string
  number: string
  name: string
  summary: string
  year: string
  featured: boolean
  draft: boolean
  visibleEn: Sitio[]
  tecnico: VistaTecnica
  negocio: VistaNegocio | null
  cover: ProjectImage | null
  images: ProjectImage[]
  video?: string | null
  links: { live?: string; repo?: string; caseStudy: string }
}

export const projects: Project[] = [
  {
    slug: 'tiven',
    number: '01',
    name: 'Tiven',
    summary: 'Plataforma SaaS para salones de belleza: reservas en línea, inventario, programa de puntos y marketing en un solo sistema.',
    year: '2025 – hoy',
    tecnico: {
      role: 'Backend Developer',
      problem: 'Los salones llevaban citas, inventario y clientes frecuentes en papel o en varios Excel: se perdían citas, no había control del stock ni seguimiento al cliente después de su visita.',
      decision: 'Desarrollé la API en Laravel sobre PostgreSQL, una base de datos que protege la integridad de ventas, inventario y puntos. Participé en el modelado de datos, los módulos de negocio y el despliegue.',
      result: 'Una plataforma estable en producción que redujo 30% el tiempo administrativo de los salones que la usan.',
      metric: '−30% tiempo administrativo',
      stack: ['Laravel', 'PHP', 'PostgreSQL', 'Docker', 'AWS', 'Vue.js', 'Astro']
    },
    featured: true,
    draft: false,
    visibleEn: ['personal'],
    negocio: null,
    cover: null,
    images: [
      { src: '/projects/tiven/1.png', width: 1270, height: 936, alt: 'Portada de Tiven: “No pierdas citas por no poder contestar”, con el flujo de reserva en un celular' },
      { src: '/projects/tiven/2.png', width: 1113, height: 682, alt: 'Enlace de reservas de Tiven para compartir en WhatsApp, Instagram, Facebook, Google o con un código QR' },
      { src: '/projects/tiven/3.png', width: 1498, height: 830, alt: 'Módulo de finanzas en móvil: movimientos, histórico de cortes y resultado financiero con comisiones por empleado' }
    ],
    links: { live: 'https://tiven.app', caseStudy: '/proyectos/tiven' }
  },
  {
    slug: 'civitas',
    number: '02',
    name: 'Civitas',
    summary: 'Sistema web para condominios que conecta a residentes, administración y seguridad: accesos con código QR, reportes de incidentes, cobranza y áreas comunes.',
    year: '2026',
    tecnico: {
      role: 'Fullstack Developer',
      problem: 'La seguridad reaccionaba después de los incidentes, y los reportes, la comunicación y las finanzas eran lentos y poco transparentes para los residentes.',
      decision: 'Proyecto ágil de 23 personas. Participé en el diseño de la base de datos y de la arquitectura (modelo C4), monté los entornos de prueba con Docker y la integración continua con GitHub Actions, y programé el módulo de empleados domésticos.',
      result: 'Entregamos por sprints los módulos de seguridad, incidentes y control de accesos, con un entorno de pruebas estable y la deuda técnica bajo control.',
      metric: null,
      arch: '/projects/civitas/arquitectura.png',
      stack: ['NestJS', 'PostgreSQL', 'Docker', 'GitHub Actions', 'Cloudflare R2', 'Stripe', 'Next.js', 'React', 'Tailwind CSS']
    },
    featured: true,
    draft: false,
    visibleEn: ['personal'],
    negocio: null,
    cover: null,
    images: [
      { src: '/projects/civitas/1.jpeg', width: 1280, height: 665, alt: 'Pantalla de inicio de sesión de Civitas con la marca UDEV' },
      { src: '/projects/civitas/2.jpeg', width: 1280, height: 665, alt: 'Módulo de empleados domésticos de Civitas: lista con tipo, estado, destino y horario autorizado' },
      { src: '/projects/civitas/3.jpeg', width: 1280, height: 665, alt: 'Civitas generando el código QR de acceso para un visitante registrado' },
      { src: '/projects/civitas/4.jpeg', width: 1280, height: 639, alt: 'Videollamada con el equipo de desarrollo de Civitas' }
    ],
    links: { repo: 'https://github.com/UDEVIXT/civitas-', caseStudy: '/proyectos/civitas' }
  },
  {
    slug: 'compufest-26',
    number: '03',
    name: 'CompuFest 26 · Sitio y check-in',
    summary: 'Sitio oficial del foro CompuFest 26 con registro por QR de punta a punta: gafetes generados en PDF, alta y check-in por escaneo, panel de administración en vivo y pantallas que mostraban qué pasaba en cada zona.',
    year: '2026',
    tecnico: {
      role: 'Fullstack Developer (único desarrollador)',
      problem: 'El foro necesitaba en pocos días un sitio con agenda, sede, talleres y proyectos, una forma de registrar a cientos de asistentes sin listas en papel y una manera de orientar a la gente entre actividades simultáneas.',
      decision: 'Lo construí en 2 días con apoyo de agentes de IA: Nuxt y Cloudflare Functions para el sitio y el registro, Supabase (PostgreSQL) para guardar los registros y un script en Node.js que generaba los gafetes en PDF con su QR. Las pantallas funcionaban offline con datos precargados.',
      result: 'Se usó durante los tres días del evento: 450 asistentes registrados de 520 gafetes generados y 699 escaneos en 5 puntos de check-in.',
      metric: 'Construido en 2 días',
      stack: ['NuxtJS', 'Cloudflare Functions', 'Supabase', 'PostgreSQL', 'Node.js', 'Cloudflare R2']
    },
    featured: true,
    draft: false,
    visibleEn: ['personal', 'proyectos'],
    negocio: {
      cliente: 'CompuFest 26, foro regional de Computación',
      situacion: 'Un foro universitario de tres días con cientos de asistentes y charlas, talleres y actividades al mismo tiempo.',
      dolor: 'Registrar a tanta gente con listas en papel significaba filas largas en la entrada, errores al anotar y no saber cuánta gente había en cada actividad.',
      cambio: 'Cada asistente recibió un gafete con código; en la entrada bastaba con escanearlo desde un celular, y unas pantallas mostraban qué estaba pasando en cada zona.',
      resultado: 'Funcionó los 3 días del evento: 450 asistentes registrados y 699 entradas controladas en 5 accesos. Estuvo listo en 2 días.'
    },
    cover: null,
    images: [
      { src: '/projects/compufest/1.png', width: 1884, height: 932, alt: 'Portada del sitio oficial del CompuFest 26: “Tecnología que nos conecta.”, con fechas y sede del foro' },
      { src: '/projects/compufest/2.png', width: 1910, height: 933, alt: 'Acceso del staff con PIN: el PIN define el rol y el punto donde se escanea' },
      { src: '/projects/compufest/3.png', width: 1910, height: 933, alt: 'Punto de check-in con las opciones de escanear gafetes o dar de alta un gafete' },
      { src: '/projects/compufest/4.png', width: 1884, height: 932, alt: 'Escaneo del código QR de un gafete con la cámara durante el check-in' },
      { src: '/projects/compufest/5.png', width: 1884, height: 932, alt: 'Confirmación de un gafete leído y ya registrado en el check-in' },
      { src: '/projects/compufest/6.png', width: 1388, height: 778, alt: 'Panel de administración en vivo: 450 asistentes, 450 de 520 gafetes registrados y 699 escaneos en 5 puntos' },
      { src: '/projects/compufest/7.jpeg', width: 1280, height: 1076, alt: 'Pantalla en vivo en el Espacio Industrial: qué ocurre y qué sigue en cada zona (auditorio, talleres, zona gamer), con QR al programa' },
      { src: '/projects/compufest/8.jpeg', width: 2048, height: 1152, alt: 'Pantalla del auditorio anunciando la charla que comienza, sincronizada con la agenda del evento' },
      { src: '/projects/compufest/9.JPG', width: 2048, height: 1152, alt: 'Pantalla del auditorio anunciando la charla que comienza, sincronizada con la agenda del evento' },
      { src: '/projects/compufest/10.JPG', width: 2048, height: 1152, alt: 'Pantalla del auditorio anunciando la charla que comienza, sincronizada con la agenda del evento' },
      { src: '/projects/compufest/11.JPG', width: 2048, height: 1152, alt: 'Pantalla del auditorio anunciando la charla que comienza, sincronizada con la agenda del evento' },
      { src: '/projects/compufest/12.JPG', width: 2048, height: 1152, alt: 'Personal del Compufest haciendo uso de la plataforma' }
    ],
    links: { live: 'https://compufest.pages.dev', caseStudy: '/proyectos/compufest-26' }
  },
  {
    slug: 'nexis-oaxaca',
    number: '04',
    name: 'Nexis Oaxaca · Plataforma de eventos',
    summary: 'Una versión propia y acotada de Meetup para la comunidad Nexis Oaxaca: cuentas, registro a eventos con gafete QR, check-in en la puerta, eventos en línea y panel de administración.',
    year: '2026',
    tecnico: {
      role: 'Fullstack Developer (único desarrollador)',
      problem: 'Gestionábamos los eventos en Meetup, pero pagar la suscripción salía caro para una comunidad sin fines de lucro, no controlábamos el flujo de registro ni los datos de los asistentes, y había cosas de la plataforma que no nos gustaban.',
      decision: 'Definí un PRD con las funciones indispensables y lo construí con agentes de código en paralelo: Nuxt 4 en Cloudflare Workers, Supabase para autenticación (correo y Google) y PostgreSQL con Row Level Security para los roles, R2 para archivos y Resend para correos.',
      result: 'Una plataforma de eventos propia con costo de operación de $0, con los datos y el flujo bajo control de la comunidad y los 30 encuentros anteriores migrados desde el CMS.',
      metric: '$0 de costo de operación',
      stack: ['NuxtJS', 'Vue.js', 'TypeScript', 'Cloudflare Workers', 'Supabase', 'PostgreSQL', 'Cloudflare R2', 'Tailwind CSS']
    },
    featured: true,
    draft: false,
    visibleEn: ['personal'],
    negocio: null,
    cover: null,
    images: [
      { src: '/projects/nexis/1.png', width: 1885, height: 923, alt: 'Portada de Nexis Oaxaca: “Descubre hasta dónde puedes llegar en tecnología.”, con la iguana de circuitos y el acceso a Mi cuenta' },
      { src: '/projects/nexis/2.png', width: 1885, height: 923, alt: 'Inicio de sesión con Google o con correo y contraseña' },
      { src: '/projects/nexis/3.png', width: 1885, height: 923, alt: 'Página de encuentros con el próximo evento destacado: modalidad, fecha, sede y ponente' },
      { src: '/projects/nexis/4.png', width: 1885, height: 923, alt: 'Formulario de registro a un evento sin sesión: nombre y correo, con aviso de que el registro cierra 15 minutos después del inicio' },
      { src: '/projects/nexis/5.png', width: 1885, height: 923, alt: 'Confirmación del registro: el gafete con código QR se envía por correo junto con el enlace para liberar el lugar' },
      { src: '/projects/nexis/6.png', width: 1885, height: 923, alt: 'Gafete de acceso con código QR y código único visible en la página del evento para una persona con sesión' },
      { src: '/projects/nexis/7.png', width: 1854, height: 927, alt: 'Correo con el gafete de acceso, la fecha, la sede y el enlace para liberar el lugar' },
      { src: '/projects/nexis/8.png', width: 758, height: 597, alt: 'Aviso de lugar liberado, con la opción de volver a registrarse mientras haya cupo' },
      { src: '/projects/nexis/9.png', width: 1466, height: 930, alt: 'Perfil de un miembro: profesión, cómo conoció la comunidad, avisos por correo y temas de interés' },
      { src: '/projects/nexis/10.png', width: 1466, height: 930, alt: 'Perfil de un administrador con accesos al panel y al check-in' },
      { src: '/projects/nexis/20.png', width: 1548, height: 928, alt: 'Sección “Mis eventos” del perfil con el historial de encuentros a los que asistió la persona' },
      { src: '/projects/nexis/11.png', width: 1548, height: 928, alt: 'Resumen del panel: usuarios registrados, perfiles completos, temas de interés y profesiones' },
      { src: '/projects/nexis/12.png', width: 1548, height: 928, alt: 'Gestión de eventos en el panel: filtros por próximos, pasados y borradores, con modalidad, acceso y estado' },
      { src: '/projects/nexis/13.png', width: 1548, height: 928, alt: 'Catálogo de ponentes en el panel, con búsqueda por nombre o cargo' },
      { src: '/projects/nexis/14.png', width: 1548, height: 928, alt: 'Gestión de aliados por tipo: comunidades, eventos, instituciones educativas, gobierno y empresas' },
      { src: '/projects/nexis/15.png', width: 1548, height: 928, alt: 'Gestión del equipo: core team y voluntariado, en el mismo orden en que aparecen en el sitio' },
      { src: '/projects/nexis/16.png', width: 1548, height: 928, alt: 'Bitácora inalterable con los registros, cambios de rol y asistencias, con fecha y autor' },
      { src: '/projects/nexis/18.jpeg', width: 720, height: 1600, alt: 'Check-in desde el celular: lectura del código QR del gafete con la cámara' },
      { src: '/projects/nexis/17.jpeg', width: 720, height: 1600, alt: 'Check-in exitoso con el contador de asistentes y el aviso de que es su primer encuentro' },
      { src: '/projects/nexis/19.jpeg', width: 720, height: 1600, alt: 'Check-in rechazado: el gafete pertenece a alguien que liberó su lugar' }
    ],
    links: { live: 'https://nexisoaxaca.tech', caseStudy: '/proyectos/nexis-oaxaca' }
  },
  // Euphoria: oculto por ahora. Para volver a mostrarlo, descomenta el bloque, renumera y agrupa
  // role/problem/decision/result/metric/stack en `tecnico` (y agrega visibleEn y negocio).
  // {
  //   slug: 'euphoria',
  //   number: '03',
  //   name: 'Salón de Belleza Euphoria',
  //   summary: 'Sitio con catálogo, agenda en línea y monedero de puntos para un salón de belleza, conectado a la API de Tiven.',
  //   year: '2026 – hoy',
  //   role: 'Fullstack (desarrollador único)',
  //   featured: true,
  //   draft: false,
  //   problem: 'El salón no tenía presencia en línea: para conocer servicios o agendar había que llamar, y no existía un programa de lealtad.',
  //   decision: 'Frontend en Nuxt con TypeScript que consume la API de Tiven para las citas y el monedero de puntos.',
  //   result: null,
  //   metric: null,
  //   stack: ['NuxtJS', 'Vue.js', 'TypeScript', 'Node.js', 'Tailwind CSS'],
  //   cover: null,
  //   images: [
  //     { src: '/projects/euphoria/1.png', width: 1343, height: 963, alt: 'Portada del sitio de Euphoria con el botón para agendar una cita' },
  //     { src: '/projects/euphoria/2.png', width: 1343, height: 963, alt: 'Sección de servicios y equipo del salón Euphoria' },
  //     { src: '/projects/euphoria/3.png', width: 1343, height: 963, alt: 'Carrusel de testimonios de clientes en el sitio de Euphoria' },
  //     { src: '/projects/euphoria/4.png', width: 1151, height: 970, alt: 'Catálogo de servicios de Euphoria filtrado por categoría, con duración y precio' },
  //     { src: '/projects/euphoria/5.png', width: 1140, height: 970, alt: 'Flujo para personalizar una cita en Euphoria: calendario y hora' }
  //   ],
  //   links: { live: 'https://euphoria-web.pages.dev', caseStudy: '/proyectos/euphoria' }
  // },
  {
    slug: 'unistmo-web',
    number: '05',
    name: 'Universidad del Istmo · Sitio web',
    summary: 'Nuevo sitio oficial de la Universidad del Istmo: rápido, adaptado a celular y con contenido que el personal publica sin depender del equipo técnico.',
    year: '2026',
    tecnico: {
      role: 'Fullstack Developer',
      problem: 'El sitio anterior era difícil de navegar, no se adaptaba a celulares y cada cambio pasaba por el equipo técnico, así que la información para aspirantes y estudiantes quedaba desactualizada.',
      decision: 'Arquitectura desacoplada con Astro (SSG), Strapi como headless CMS, TypeScript y PostgreSQL para que el personal edite el contenido sin depender del equipo técnico; CI/CD con GitHub Actions, Docker y Nginx, y una navegación reorganizada a partir de un estudio de card sorting con usuarios.',
      result: 'Una versión de demostración que carga más rápido y funciona mejor en celular que el sitio anterior; sigue en desarrollo para publicarse como sitio oficial.',
      metric: null,
      stack: ['Astro', 'Strapi', 'TypeScript', 'PostgreSQL', 'Docker']
    },
    featured: false,
    draft: false,
    visibleEn: ['personal'],
    negocio: null,
    cover: null,
    images: [
      { src: '/projects/unistmo/1.png', width: 1600, height: 900, alt: 'Portada del nuevo sitio de la Universidad del Istmo con el menú principal y el carrusel de sus campus' },
      { src: '/projects/unistmo/2.png', width: 1600, height: 900, alt: 'Sección de la portada con los tres campus de la universidad: Juchitán, Ixtepec y Tehuantepec' },
      { src: '/projects/unistmo/3.png', width: 1600, height: 900, alt: 'Buscador de licenciaturas con filtros por campus y tarjetas de cada programa' },
      { src: '/projects/unistmo/4.png', width: 1600, height: 900, alt: 'Página del campus Tehuantepec con su descripción, cifras y galería del recorrido' },
      { src: '/projects/unistmo/5.png', width: 1600, height: 900, alt: 'Sala de prensa con el total de noticias publicadas y la noticia más reciente' },
      { src: '/projects/unistmo/6.png', width: 1600, height: 900, alt: 'Calendario escolar del ciclo 2026-2027 en la sección de servicios escolares' }
    ],
    links: { live: 'https://web-unistmo.pages.dev', caseStudy: '/proyectos/unistmo-web' }
  },
  {
    slug: 'rescatitas',
    number: '06',
    name: 'Rescatitas',
    summary: 'Aplicación Android para reportar mascotas perdidas, ubicarlas en un mapa y contactar a su dueño, con su propia API.',
    year: '2026',
    tecnico: {
      role: 'Fullstack Developer (único desarrollador)',
      problem: 'Las mascotas perdidas se publican en grupos de Facebook o WhatsApp: el alcance se limita a sus miembros y suelen faltar datos como la raza, las señas o el último lugar donde se les vio.',
      decision: 'Desarrollé la app en Kotlin con Jetpack Compose y arquitectura MVVM, y una API REST en Laravel con PostgreSQL, tokens de Sanctum y fotos en Cloudflare R2. Google Maps ubica cada reporte.',
      result: 'Una app publicada como APK que cubre el flujo principal: reportar una mascota, encontrarla en la lista o el mapa y contactar a su dueño por llamada o SMS.',
      metric: null,
      arch: '/projects/rescatitas/arquitectura.png',
      stack: ['Kotlin', 'Jetpack Compose', 'Laravel', 'PHP', 'PostgreSQL', 'Docker', 'Cloudflare R2', 'Google Maps']
    },
    featured: false,
    draft: false,
    visibleEn: ['personal'],
    negocio: null,
    cover: null,
    images: [
      { src: '/projects/rescatitas/1.jpeg', width: 1920, height: 1080, alt: 'Arte promocional de Rescatitas: “Oaxaca unida por sus mascotas”, con un diseño ilustrativo de la app en un celular' },
      { src: '/projects/rescatitas/2.png', width: 456, height: 1018, alt: 'Inicio de la app con las mascotas perdidas recientes y los accesos “¡Perdí mi mascota!” y “Quiero ayudar”' },
      { src: '/projects/rescatitas/3.png', width: 456, height: 1018, alt: 'Formulario para crear un reporte con foto, nombre, raza y fecha de extravío' },
      { src: '/projects/rescatitas/4.png', width: 456, height: 1018, alt: 'Selector de ubicación: con el GPS del teléfono o tocando el punto exacto en el mapa' },
      { src: '/projects/rescatitas/5.png', width: 456, height: 1018, alt: 'Detalle de una mascota perdida con sus señas y estado, el botón de favoritos y el de eliminar, visible solo para el autor' },
      { src: '/projects/rescatitas/6.png', width: 456, height: 1018, alt: 'Última ubicación conocida y tarjeta del dueño con botones para llamar o enviar un SMS (teléfono oculto por privacidad)' },
      { src: '/projects/rescatitas/7.png', width: 456, height: 1018, alt: 'Mapa con el marcador de un reporte y el botón para centrarlo en la ubicación del usuario' },
      { src: '/projects/rescatitas/8.png', width: 456, height: 1018, alt: 'Guía “¿Cómo puedo ayudar?” con los pasos para quien vio o encontró a una mascota' },
      { src: '/projects/rescatitas/9.png', width: 456, height: 1018, alt: 'Inicio de sesión de Rescatitas con correo y contraseña' }
    ],
    video: 'zWtLw99NP5o',
    links: { repo: 'https://github.com/JoanGarfias/rescatitas', caseStudy: '/proyectos/rescatitas' }
  },
  {
    slug: 'curvex',
    number: '07',
    name: 'Curvex',
    summary: 'Herramienta web de estadística: pruebas de hipótesis, regresiones y distribuciones de probabilidad con resultados y gráficas al instante.',
    year: '2025 – 2026',
    tecnico: {
      role: 'Fullstack Developer',
      problem: 'Las opciones disponibles son demasiado complejas para un curso (SPSS, R) o son calculadoras que no muestran visualmente qué pasa con los datos.',
      decision: 'Cálculos en un backend Laravel y una interfaz reactiva en Vue 3 con Inertia que actualiza el modelo, sus métricas y sus gráficas al cambiar los datos; desplegada en Heroku.',
      result: 'Compañeros del curso de Estadística la usaron para comprobar sus ejercicios y entender los resultados de forma visual.',
      metric: null,
      stack: ['Laravel', 'PHP', 'Vue.js', 'Tailwind CSS']
    },
    featured: false,
    draft: false,
    visibleEn: ['personal'],
    negocio: null,
    cover: null,
    images: [
      { src: '/projects/curvex/1.jpeg', width: 1055, height: 792, alt: 'Prueba de proporción Z en Curvex con el resultado de la hipótesis' },
      { src: '/projects/curvex/2.jpeg', width: 1600, height: 693, alt: 'Regresión cuadrática en Curvex con el modelo resultante y el coeficiente de determinación' },
      { src: '/projects/curvex/3.jpeg', width: 883, height: 935, alt: 'Regresión exponencial en Curvex en modo oscuro' },
      { src: '/projects/curvex/4.jpeg', width: 1430, height: 980, alt: 'Curvex comparado con una hoja de cálculo para validar una regresión múltiple' }
    ],
    links: { repo: 'https://github.com/JoanGarfias/curvex', caseStudy: '/proyectos/curvex' }
  },
  {
    slug: 'hecho-en-casa',
    number: '08',
    name: 'Hecho en Casa',
    summary: 'Plataforma de pedidos en línea para una pastelería local: catálogo, calendario de disponibilidad, pedidos personalizados e historial del cliente.',
    year: '2024 – 2025',
    tecnico: {
      role: 'Fullstack Developer · líder de equipo',
      problem: 'Los pedidos llegaban a mano por WhatsApp o teléfono, con errores frecuentes y sin seguimiento después de la venta.',
      decision: 'Lideré a un equipo de 10 personas. Elegimos una sola aplicación en Laravel y Blade con MySQL para avanzar rápido con un equipo grande, coordinado con Kanban y GitFlow, y con avisos automáticos por correo al cliente.',
      result: 'La pastelería pasó a recibir y dar seguimiento a sus pedidos en línea; el proyecto fue evaluado satisfactoriamente.',
      metric: null,
      stack: ['Laravel', 'PHP', 'MySQL', 'Docker', 'Blade', 'JavaScript']
    },
    featured: false,
    draft: false,
    visibleEn: ['personal', 'proyectos'],
    negocio: {
      cliente: 'Una pastelería local (proyecto hecho en equipo durante la universidad)',
      situacion: 'Una pastelería que vende pasteles por encargo y postres de temporada.',
      dolor: 'Los pedidos llegaban por WhatsApp o por teléfono y se anotaban a mano: había errores frecuentes y ningún seguimiento después de la venta.',
      cambio: 'Sus clientes eligen del catálogo, ven qué fechas hay disponibles y hacen su pedido en línea; reciben un aviso por correo y pueden consultar sus pedidos anteriores.',
      resultado: 'La pastelería pasó a recibir sus pedidos en línea y a darles seguimiento desde un solo lugar.'
    },
    cover: null,
    images: [
      { src: '/projects/hc/1.png', width: 655, height: 593, alt: 'Portada de Hecho en Casa con diseños personalizados y postres del día' },
      { src: '/projects/hc/2.png', width: 935, height: 878, alt: 'Historial de pedidos de un cliente en Hecho en Casa' },
      { src: '/projects/hc/3.png', width: 661, height: 620, alt: 'Secciones de temporada y pasteles en Hecho en Casa' },
      { src: '/projects/hc/4.png', width: 862, height: 752, alt: 'Calendario de disponibilidad de fechas para pedidos en Hecho en Casa' },
      { src: '/projects/hc/5.png', width: 727, height: 719, alt: 'Catálogo de postres por categoría en Hecho en Casa' },
      { src: '/projects/hc/6.png', width: 908, height: 605, alt: 'Formulario de pedido de temporada con cantidad, entrega y precio estimado' },
      { src: '/projects/hc/7.png', width: 760, height: 783, alt: 'Resumen del pedido con folio, contacto y detalles de entrega' }
    ],
    links: { caseStudy: '/proyectos/hecho-en-casa' }
  }
]

// La portada es la primera captura mientras no haya una imagen de portada dedicada
for (const project of projects) project.cover ??= project.images[0] ?? null

export const personalProjects = projects.filter(p => p.visibleEn.includes('personal'))
export const businessProjects = projects.filter(p => p.visibleEn.includes('proyectos') && p.negocio)
export const featuredProjects = personalProjects.filter(p => p.featured)
export const otherProjects = personalProjects.filter(p => !p.featured)
export const getProject = (slug: string) => projects.find(p => p.slug === slug) ?? null
export const projectsUsing = (tech: string) => personalProjects.filter(p => p.tecnico.stack.includes(tech))

// "Lo más reciente" del Inicio: cambia este slug cuando publiques un proyecto nuevo
export const recentProject = getProject('nexis-oaxaca')
