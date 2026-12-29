// https://nuxt.com/docs/api/configuration/nuxt-config
import { perfil } from './app/content/perfil'
import { personalProjects } from './app/content/projects'
import tailwindcss from "@tailwindcss/vite";

// Dos sitios desde el mismo repo (ver docs/despliegue.md):
//   SITE_TARGET=personal  (por defecto) → www.joangarfias.me        páginas en app/pages
//   SITE_TARGET=proyectos               → proyectos.joangarfias.me   páginas en app/pages-proyectos
// Comparten componentes, estilos, contenido y /api/contacto. Cada uno tiene su canonical, sitemap, robots y metadatos.
const SITE_TARGET = process.env.SITE_TARGET === 'proyectos' ? 'proyectos' : 'personal'
const isProyectos = SITE_TARGET === 'proyectos'

const SITES = {
  personal: {
    url: 'https://www.joangarfias.me',
    name: 'Joan Garfias',
    // Salen de app/content/perfil.ts
    title: `${perfil.nombre} | ${perfil.titular}`,
    description: `${perfil.identidad} ${perfil.disponibilidad.egreso}.`,
    // 1200×630, generadas con scripts/og-images.mjs
    ogImage: '/og-personal.png',
    ogImageAlt: `${perfil.nombre}, ${perfil.titular}`
  },
  proyectos: {
    url: process.env.PROYECTOS_URL || 'https://proyectos.joangarfias.me',
    name: 'Joan Garfias — Proyectos',
    title: 'Joan Garfias — Proyectos | Soluciones para tu negocio',
    description: 'Tu negocio no debería depender de libretas, mensajes perdidos y horas de trabajo manual. Te ayudo a resolverlo, desde Oaxaca y a distancia.',
    ogImage: '/og-proyectos.png',
    ogImageAlt: 'Tu negocio no debería depender de libretas, mensajes perdidos y horas de trabajo manual.'
  }
} as const

const SITE = SITES[SITE_TARGET]
const SITE_URL = SITE.url
const SITE_TITLE = SITE.title
const SITE_DESCRIPTION = SITE.description

// Cada caso de estudio publicado se prerenderiza como HTML estático (los comentados en projects.ts no)
const projectRoutes = personalProjects.map(p => p.links.caseStudy)

// Editor visual en /_studio (login con GitHub), solo en el sitio personal.
// Cada publicación es un commit en main y Cloudflare redespliega los dos sitios.
// Secretos: NUXT_STUDIO_AUTH_GITHUB_CLIENT_ID y NUXT_STUDIO_AUTH_GITHUB_CLIENT_SECRET (ver .env.example)
const studio = {
  // Cloudflare Pages no está entre las plataformas que Studio detecta solas
  repository: {
    provider: 'github',
    owner: 'JoanGarfias',
    repo: 'personal-website',
    branch: 'main',
    // El repo es público: el login pide public_repo en vez de acceso a todos los repos privados
    private: false
  },
  i18n: { defaultLocale: 'es' },
  git: { commit: { messagePrefix: 'content:' } }
}

export default defineNuxtConfig({
  ssr: true,
  compatibilityDate: '2026-04-03',
  devtools: { enabled: true },
  modules: ['@nuxt/content', '@nuxt/image', ...(isProyectos ? [] : ['nuxt-studio'])],
  ...(isProyectos ? {} : { studio }),
  // El sitio de proyectos usa su propia carpeta de páginas (sin navegación del sitio personal)
  dir: { pages: isProyectos ? 'pages-proyectos' : 'pages' },
  content: {
    // node:sqlite (Node ≥ 22.5) evita compilar better-sqlite3, que pnpm bloquea (allowBuilds)
    experimental: { sqliteConnector: 'native' },
    build: {
      markdown: {
        // Bloques de código con los dos temas; main.css elige según data-theme
        highlight: {
          theme: { default: 'github-light', dark: 'github-dark' },
          langs: ['ts', 'js', 'vue', 'bash', 'json', 'php', 'python', 'sql', 'yaml', 'diff']
        },
        toc: { depth: 3, searchDepth: 3 }
      }
    }
  },
  hooks: {
    // El layout "negocios" (y con él la fuente Archivo y su CSS) solo existe en el build de proyectos:
    // así el sitio personal genera exactamente lo mismo que antes del rediseño
    'app:resolve'(app) {
      if (!isProyectos) delete app.layouts.negocios
    },
    // El editor de Studio solo lo usa quien inicia sesión: sin prefetch de su bundle (~930 KB) en cada página
    'build:manifest'(manifest) {
      const skipPrefetch = (key: string) => {
        const chunk = manifest[key]
        if (!chunk || chunk.prefetch === false) return
        chunk.prefetch = false
        chunk.imports?.forEach(skipPrefetch)
      }
      Object.keys(manifest).filter(key => key.includes('/nuxt-studio/')).forEach(skipPrefetch)
    },
    // Minutos de lectura de cada post (~200 palabras por minuto, sin contar el frontmatter)
    // y ancho/alto de las imágenes locales del Markdown para reservar su espacio (sin saltos de layout)
    async 'content:file:afterParse'({ file, content, collection }) {
      if (collection.name !== 'blog' || typeof file.body !== 'string') return
      const words = file.body.replace(/^---[\s\S]*?---/, '').split(/\s+/).filter(Boolean).length
      content.readingTime = Math.max(1, Math.round(words / 200))

      const { default: sharp } = await import('sharp')
      // Nodos minimark: [tag, props, ...hijos]
      const visit = async (node: unknown): Promise<void> => {
        if (!Array.isArray(node)) return
        const [tag, props] = node as [string, Record<string, unknown>]
        if (tag === 'img' && typeof props?.src === 'string' && props.src.startsWith('/') && !props.width) {
          const meta = await sharp(`public${props.src}`).metadata().catch(() => null)
          if (meta?.width && meta.height) Object.assign(props, { width: meta.width, height: meta.height })
        }
        for (const child of node.slice(2)) await visit(child)
      }
      const body = content.body as { value?: unknown[] } | undefined
      for (const node of body?.value ?? []) await visit(node)
    }
  },
  image: {
    // En cloudflare-pages Nuxt Image elegiría 'none': ipxStatic optimiza durante el prerender
    // y escribe /_ipx/* como archivos estáticos (sin sharp en el worker)
    provider: 'ipxStatic',
    format: ['avif', 'webp'],
    quality: 75
  },
  // ipxStatic no sirve /_ipx en dev: ahí se usa ipx (sharp al vuelo)
  $development: {
    image: { provider: 'ipx' }
  },
  routeRules: isProyectos ? {
    // El diagnóstico paso a paso se volvió la sección "¿Cuánto te cuesta dejarlo así?" de la home
    '/diagnostico': { redirect: { to: '/#cuentas', statusCode: 301 } },
    '/**': { prerender: true }
  } : {
    // URLs anteriores a la reestructuración por audiencia (las anclas /#… las redirige pages/index.vue)
    '/proyectos': { redirect: { to: '/contratame#proyectos', statusCode: 301 } },
    '/habilidades': { redirect: { to: '/contratame#stack', statusCode: 301 } },
    '/sobre-mi': { redirect: { to: '/#sobre-mi', statusCode: 301 } },
    // Studio: login y API corren en el worker, nunca como HTML estático
    '/_studio': { prerender: false },
    '/__nuxt_studio/**': { prerender: false },
    '/**': { prerender: true }
  },
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    // Solo servidor (formulario de contacto): NUXT_RESEND_API_KEY y NUXT_CONTACT_EMAIL
    resendApiKey: '',
    contactEmail: '',
    // Turnstile (opcional): con secreto, /api/contacto exige un token válido. NUXT_TURNSTILE_SECRET y
    // NUXT_TURNSTILE_HOSTNAMES (hostnames del frontend separados por coma, sin localhost en producción)
    turnstileSecret: '',
    turnstileHostnames: '',
    public: {
      siteUrl: SITE_URL,
      siteTarget: SITE_TARGET,
      siteName: SITE.name,
      // URL del sitio personal: el de proyectos enlaza a él ("Conoce a Joan")
      personalUrl: SITES.personal.url,
      // NUXT_PUBLIC_SHOW_PENDING=false oculta los placeholders de contenido pendiente
      showPending: true,
      // Turnstile (opcional): NUXT_PUBLIC_TURNSTILE_SITE_KEY. Vacío → el formulario no muestra el widget
      turnstileSiteKey: '',
      // Analítica de eventos con Umami (opcional): NUXT_PUBLIC_UMAMI_ID. Vacío → no se carga ningún script
      umamiId: '',
      umamiHost: 'https://cloud.umami.is'
    }
  },
  app: {
    baseURL: '/',
    buildAssetsDir: 'assets',
    head: {
      htmlAttrs: {
        lang: 'es-MX'
      },
      title: SITE_TITLE,
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: SITE_DESCRIPTION },
        { name: 'author', content: 'Joan Garfias' },
        { name: 'theme-color', content: '#f3f4f1' },
        // Open Graph / Facebook
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: SITE.name },
        { property: 'og:locale', content: 'es_MX' },
        { property: 'og:title', content: SITE_TITLE },
        { property: 'og:description', content: SITE_DESCRIPTION },
        { property: 'og:image', content: `${SITE_URL}${SITE.ogImage}` },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: SITE.ogImageAlt },
        // Twitter
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: SITE_TITLE },
        { name: 'twitter:description', content: SITE_DESCRIPTION },
        { name: 'twitter:image', content: `${SITE_URL}${SITE.ogImage}` },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }
      ],
      script: [
        // Marca que JS cargó: solo entonces se ocultan los elementos con reveal
        // También aplica el tema guardado antes del primer pintado (claro por defecto)
        { innerHTML: "(function(d){d.classList.add('js');var t='light';try{t=localStorage.getItem('theme')==='dark'?'dark':'light'}catch(e){}d.dataset.theme=t})(document.documentElement)", tagPosition: 'head' }
      ],
      noscript: [
        { innerHTML: '<style>.scroll-reveal{opacity:1!important;transform:none!important;filter:none!important}</style>' }
      ]
    }
  },
  nitro: {
    // Cloudflare Pages: las páginas se prerenderizan como HTML estático y solo /api/* corre como Pages Function
    preset: 'cloudflare-pages',
    prerender: {
      // /blog.html en vez de /blog/index.html: con index.html Cloudflare Pages redirige /blog → /blog/ (308)
      // y el canonical/sitemap (sin barra final) apuntarían a una redirección. Así /blog responde 200 y /blog/ → /blog.
      autoSubfolderIndex: false,
      crawlLinks: true,
      // ?motivo= / ?servicio= son la misma página: no se generan aparte (en la raíz además rompen la caché de Nitro)
      ignore: [(route: string) => route.includes('?')],
      // Los posts entran por crawlLinks desde /blog (los draft no se enlazan, así que no se generan)
      routes: isProyectos
        ? ['/', '/diagnostico']
        : ['/', '/contratame', '/comunidad', '/contacto', '/blog', '/blog/rss.xml', '/proyectos', '/habilidades', '/sobre-mi', ...projectRoutes]
    },
    // El sitio de proyectos no tiene blog ni Studio: fuera el RSS y el middleware de Studio
    ignore: isProyectos ? ['**/routes/blog/**', '**/middleware/studio-session-secret.ts'] : []
  },
  experimental: {
    payloadExtraction: true
  },
  features: {
    // CSS de componentes dentro del HTML: evita hojas de estilo que bloquean el primer render
    inlineStyles: true
  },
  vite: {
    plugins: [
      tailwindcss()
    ],
    build: {
      // Un solo CSS (que inlineStyles mete en el HTML) en lugar de varias hojas por componente
      cssCodeSplit: false
    }
  },
})
