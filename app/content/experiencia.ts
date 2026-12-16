// Experiencia laboral (fuente: CV). Del más reciente al más antiguo.
// caso: ruta del caso de estudio relacionado, si existe.

export interface Puesto {
  id: string
  puesto: string
  organizacion: string
  descripcion?: string
  periodo: string
  // ISO "AAAA-MM" para ordenar y para datos estructurados; fin null = actual
  inicio: string
  fin: string | null
  logros: string[]
  url?: string
  caso?: string
}

export const experiencia: Puesto[] = [
  {
    id: 'tiven',
    puesto: 'Backend Developer',
    organizacion: 'Tiven',
    descripcion: 'SaaS para salones de belleza',
    periodo: 'Dic 2025 – actualidad',
    inicio: '2025-12',
    fin: null,
    logros: [
      'Desarrollo módulos de negocio y colaboro en el modelado de datos y el despliegue (Docker, AWS) de un SaaS en producción.',
      'Diseñé la API que protege la integridad de ventas, inventario y puntos; la plataforma redujo 30% el tiempo administrativo de los salones.',
      'Implementé colas de trabajo y caché para mantener la disponibilidad, e integré servicios externos.'
    ],
    url: 'https://tiven.app',
    caso: '/proyectos/tiven'
  },
  {
    id: 'unistmo',
    puesto: 'Desarrollador Web Full-Stack',
    organizacion: 'Universidad del Istmo',
    descripcion: 'Sitio institucional',
    periodo: 'Feb 2026 – actualidad',
    inicio: '2026-02',
    fin: null,
    logros: [
      'Desarrollé el nuevo sitio institucional bajo una arquitectura desacoplada (Astro SSG, Strapi headless CMS, TypeScript y PostgreSQL) para que el personal edite contenido sin depender del equipo técnico.',
      'Implementé el pipeline de integración y despliegue continuo (CI/CD) con GitHub Actions, Docker y Nginx.',
      'Reorganicé la arquitectura de navegación a partir de un estudio de card sorting con usuarios.'
    ],
    url: 'https://web-unistmo.pages.dev',
    caso: '/proyectos/unistmo-web'
  },
  {
    id: 'gstudio',
    puesto: 'Backend Developer',
    organizacion: 'GStudio',
    descripcion: 'Contrato de formación · Cuernavaca, Morelos (remoto)',
    periodo: 'Jul 2026 – Sep 2026',
    inicio: '2026-07',
    fin: '2026-09',
    logros: [
      'Automaticé procesos de respaldo de información, eliminando 30 minutos de intervención manual por cada ejecución.',
      'Desarrollé módulos backend en PHP (Laravel) para sistemas en los sectores de salud y construcción, orientados a optimizar procesos operativos.'
    ],
    url: 'https://softwarealamedida.com'
  },
  {
    id: 'blueservices',
    puesto: 'Desarrollador Web',
    organizacion: 'BlueServices SC',
    periodo: 'Jul 2025 – Sep 2025',
    inicio: '2025-07',
    fin: '2025-09',
    logros: [
      'Desarrollé APIs REST en PHP 8 para clientes de 4 sectores: hotelería, automotriz, transporte y salud.',
      'Refactoricé código existente y mejoré las prácticas de desarrollo del equipo.'
    ]
  }
]
