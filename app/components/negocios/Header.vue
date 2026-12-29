<script setup lang="ts">
// Header del sitio de negocios. Bajo 820 px (donde la navegación completa ya no cabe en una línea) la navegación va en un menú de pantalla completa:
// un <dialog> modal, así el foco queda dentro, Esc lo cierra y el resto de la página no se puede tocar.
// Sin JS (html sin .js) se muestra la navegación normal.
import { perfil } from '~/content/perfil'

const { siteName, personalUrl } = useRuntimeConfig().public

const enlaces = [
  { href: '/#cuentas', label: 'Haz tus cuentas' },
  { href: '/#sectores', label: 'Sectores' },
  { href: '/#pasos', label: 'Cómo trabajo' },
  { href: '/#preguntas', label: 'Preguntas' }
]

const menu = ref<HTMLDialogElement | null>(null)
const abierto = ref(false)

const abrir = () => {
  menu.value?.showModal()
  abierto.value = true
}

const cerrar = () => menu.value?.close()

// Al elegir una sección: cierra, suelta el foco del botón (lo devuelve el <dialog>) y va al ancla,
// para que el siguiente Tab siga desde esa sección y no desde el header.
const irA = (e: MouseEvent, href: string) => {
  e.preventDefault()
  cerrar()
  ;(document.activeElement as HTMLElement | null)?.blur()
  const hash = href.slice(href.indexOf('#'))
  if (location.hash === hash) document.querySelector(hash)?.scrollIntoView()
  else location.hash = hash
}

// Sección que se está leyendo: la que cruza la mitad de la pantalla
const actual = ref('')
let secciones: IntersectionObserver | undefined
onMounted(() => {
  secciones = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) actual.value = `/#${e.target.id}`
      else if (actual.value === `/#${e.target.id}`) actual.value = ''
    }
  }, { rootMargin: '-50% 0px -49% 0px' })
  for (const { href } of enlaces) {
    const s = document.querySelector(href.slice(1))
    if (s) secciones.observe(s)
  }
})
onBeforeUnmount(() => secciones?.disconnect())

// Si la pantalla crece con el menú abierto (girar el celular), se cierra
let mq: MediaQueryList | undefined
const alCrecer = (e: MediaQueryListEvent) => { if (e.matches) cerrar() }
onMounted(() => {
  mq = window.matchMedia('(min-width: 820px)')
  mq.addEventListener('change', alCrecer)
})
onBeforeUnmount(() => mq?.removeEventListener('change', alCrecer))
</script>

<template>
  <div class="n-azul header-fondo">
    <header class="n-contenedor header">
      <a href="/#inicio" class="marca" :aria-label="`${siteName}, inicio`">
        <img src="/logo.svg" alt="" width="1340" height="1012" class="logo" />
        <span>Joan Garfias</span>
      </a>
      <nav aria-label="Principal" class="nav">
        <a v-for="e in enlaces.slice(0, 3)" :key="e.href" :href="e.href" class="enlace" :aria-current="actual === e.href ? 'true' : undefined">{{ e.label }}</a>
        <a href="/#contacto" class="escribeme" data-evento="header-contacto">Escríbeme</a>
      </nav>
      <button
        type="button"
        class="boton-menu"
        aria-haspopup="dialog"
        :aria-expanded="abierto"
        aria-controls="menu-negocios"
        data-evento="menu-abrir"
        @click="abrir"
      >
        <span class="boton-menu__texto">Menú</span>
        <span class="barras" aria-hidden="true"><span></span><span></span><span></span></span>
      </button>
    </header>

    <dialog id="menu-negocios" ref="menu" class="menu n-azul n-menu" aria-label="Menú" @close="abierto = false">
      <div class="menu__dentro">
        <div class="menu__barra">
          <a href="/#inicio" class="marca" :aria-label="`${siteName}, inicio`" @click="irA($event, '/#inicio')">
            <img src="/logo.svg" alt="" width="1340" height="1012" class="logo" />
            <span>Joan Garfias</span>
          </a>
          <button type="button" class="boton-menu boton-menu--cerrar" aria-label="Cerrar menú" autofocus @click="cerrar">
            <span class="cruz" aria-hidden="true"><span></span><span></span></span>
          </button>
        </div>

        <nav aria-label="Principal" class="menu__nav">
          <ol class="menu__lista">
            <li v-for="(e, i) in enlaces" :key="e.href">
              <a :href="e.href" class="menu__enlace" @click="irA($event, e.href)">
                <span class="menu__num" aria-hidden="true">{{ i + 1 }}</span>
                <span>{{ e.label }}</span>
              </a>
            </li>
          </ol>
          <a href="/#contacto" class="menu__escribeme" data-evento="menu-contacto" @click="irA($event, '/#contacto')">Escríbeme</a>
        </nav>

        <div class="menu__pie">
          <span>{{ perfil.ubicacion.ciudad }}, {{ perfil.ubicacion.estado }}.</span>
          <a :href="personalUrl" target="_blank" rel="noopener" class="menu__personal" data-evento="conoce-a-joan">Conoce más de Joan</a>
        </div>
      </div>
      <!-- La cortina metálica del hero, como remate -->
      <div class="menu__cortina" aria-hidden="true"></div>
    </dialog>
  </div>
</template>

<style scoped>
.header-fondo {
  position: sticky;
  top: 0;
  z-index: 40;
  background: var(--azul);
  color: #FFFFFF;
}

.header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px 32px;
  min-height: 72px;
  padding: 8px 24px;
}

.marca {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 8px 0;
  color: #FFFFFF;
  font-size: 22px;
  font-stretch: 112%;
  font-weight: 800;
  text-decoration: none;
}

.logo {
  width: auto;
  height: 26px;
}

.nav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 28px;
  font-size: 17px;
  font-weight: 600;
}

.enlace {
  padding: 10px 0;
  color: #FFFFFF;
  text-decoration: none;
}

/* Subrayado que crece desde la izquierda; se queda puesto en la sección actual */
.enlace {
  background: linear-gradient(var(--mango) 0 0) 0 calc(100% - 6px) / 0 3px no-repeat;
  transition: background-size 0.3s var(--sale);
}

.enlace:hover,
.enlace[aria-current] { background-size: 100% 3px; }

@media (prefers-reduced-motion: reduce) {
  .enlace { transition: none; }
}

.escribeme {
  padding: 10px 20px;
  border-radius: var(--radio);
  background: var(--mango);
  color: var(--tinta);
  font-weight: 700;
  text-decoration: none;
  transition: background-color 0.2s, transform 0.2s var(--sale);
}

.escribeme:hover { background: #FFFFFF; }
.escribeme:active { transform: scale(0.97); }

/* Botón hamburguesa: mismo trazo que las opciones del hero */
.boton-menu {
  display: none;
  align-items: center;
  gap: 10px;
  min-width: 48px;
  min-height: 48px;
  padding: 0 12px;
  border: 3px solid #FFFFFF;
  border-radius: var(--radio);
  background: transparent;
  color: #FFFFFF;
  font-size: 17px;
  font-weight: 700;
  cursor: pointer;
}

.boton-menu:hover { background: #FFFFFF; color: var(--azul); }

.barras,
.cruz {
  position: relative;
  display: block;
  width: 24px;
  height: 18px;
}

.barras > span,
.cruz > span {
  position: absolute;
  left: 0;
  width: 100%;
  height: 3px;
  background: currentColor;
}

.barras > span:nth-child(1) { top: 0; }
.barras > span:nth-child(2) { top: 7.5px; width: 70%; }
.barras > span:nth-child(3) { top: 15px; }

.cruz > span { top: 7.5px; }
.cruz > span:nth-child(1) { transform: rotate(45deg); }
.cruz > span:nth-child(2) { transform: rotate(-45deg); }

/* Celular con JS: hamburguesa en lugar de la navegación */
/* Pantallas angostas: solo el ícono; "Menú" queda para lectores de pantalla */
@media (max-width: 399px) {
  .boton-menu { padding: 0; justify-content: center; }
  .boton-menu__texto {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
}

@media (max-width: 819px) {
  :root.js .nav { display: none; }
  :root.js .boton-menu { display: inline-flex; }
}

/* Menú de pantalla completa */
.menu {
  width: 100%;
  max-width: none;
  height: 100%;
  max-height: none;
  margin: 0;
  padding: 0;
  border: 0;
  background: var(--azul);
  color: #FFFFFF;
  overflow-y: auto;
  overscroll-behavior: contain;
}

.menu[open] {
  display: flex;
  flex-direction: column;
}

.menu::backdrop { background: var(--azul); }

.menu__dentro {
  display: flex;
  flex: 1;
  flex-direction: column;
  box-sizing: border-box;
  padding: 12px 24px 28px;
}

.menu__barra {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.boton-menu--cerrar { display: inline-flex; padding: 0; justify-content: center; }

.menu__nav { margin-top: 36px; }

.menu__lista {
  margin: 0;
  padding: 0;
  border-top: 3px solid #FFFFFF;
  list-style: none;
}

.menu__lista > li { border-bottom: 1px solid #6B83D9; }

.menu__enlace {
  display: flex;
  align-items: baseline;
  gap: 16px;
  padding: 16px 0;
  color: #FFFFFF;
  font-size: clamp(32px, 9.5vw, 44px);
  font-stretch: 88%;
  font-weight: 900;
  line-height: 1;
  text-decoration: none;
}

.menu__enlace:hover span:last-child { text-decoration: underline; text-decoration-thickness: 3px; text-underline-offset: 6px; }

.menu__num {
  min-width: 0.7em;
  color: var(--mango);
  font-size: 0.6em;
  font-stretch: 100%;
}

.menu__escribeme {
  display: block;
  margin-top: 28px;
  padding: 18px;
  border-radius: var(--radio);
  background: var(--mango);
  color: var(--tinta);
  font-size: 22px;
  font-weight: 800;
  text-align: center;
  text-decoration: none;
}

.menu__pie {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 4px 16px;
  margin-top: auto;
  padding-top: 32px;
  font-size: 16px;
}

.menu__personal {
  padding: 12px 0;
  color: #FFFFFF;
  font-weight: 700;
}

.menu__cortina {
  flex: none;
  height: 56px;
  border-top: 10px solid var(--tinta);
  background: var(--lamina);
}

/* Entrada: baja como la cortina, salvo con movimiento reducido */
@media (prefers-reduced-motion: no-preference) {
  .menu[open] .menu__dentro { animation: menu-entra 0.35s cubic-bezier(0.6, 0, 0.2, 1); }
  .menu[open] .menu__cortina { animation: menu-cortina 0.45s cubic-bezier(0.6, 0, 0.2, 1); }
}

@keyframes menu-entra {
  from { opacity: 0; transform: translateY(-16px); }
}

@keyframes menu-cortina {
  from { transform: translateY(100%); }
}
</style>
