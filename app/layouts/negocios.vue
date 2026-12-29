<script setup lang="ts">
// Layout del sitio para negocios (solo SITE_TARGET=proyectos: nuxt.config.ts lo quita del build personal).
// Tema único: colores fijos dentro de .tema-negocios, sin tokens del sitio personal ni modo oscuro.
import '@fontsource-variable/archivo/wdth.css'
import archivoLatin from '@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2?url'

useHead({
  link: [{ rel: 'preload', as: 'font', type: 'font/woff2', href: archivoLatin, crossorigin: '' }],
  meta: [{ name: 'theme-color', content: '#1D3FBB' }]
})
</script>

<template>
  <div class="tema-negocios">
    <a href="#main-content" class="n-saltar">Saltar al contenido</a>
    <NegociosHeader />
    <main id="main-content" tabindex="-1">
      <slot />
    </main>
    <NegociosFooter />
    <NegociosFlotante />
  </div>
</template>

<style>
/* Sin scoped: base del tema. Todo cuelga de .tema-negocios y este CSS solo existe en el build de negocios. */

/* El fondo de la página (overscroll) y los controles nativos, siempre claros aunque haya un tema oscuro guardado */
html:root:has(.tema-negocios) {
  background: #FFFFFF;
  color-scheme: light;
  /* Alto del header fijo: las anclas y el foco no quedan debajo */
  scroll-padding-top: 72px;
}

/* Con el menú de celular abierto, la página de atrás no se desplaza */
html:root:has(.n-menu[open]) { overflow: hidden; }

.tema-negocios {
  /* Colores de rótulo */
  --azul: #1D3FBB;
  --tinta: #101B4D;
  --mango: #FFB81C;
  --rosa: #C8144F;
  --cielo: #E8EDFA;
  --linea: #A9B4D6;
  --suave: #4A5685;
  --lamina: repeating-linear-gradient(180deg, #DDE4F2 0 20px, #BAC6DF 20px 25px, #8E9CC0 25px 27px);
  /* Esquinas y movimiento: los mismos en toda la página */
  --radio: 12px;
  --radio-panel: 20px;
  --sale: cubic-bezier(0.22, 1, 0.36, 1);
  --persiana: cubic-bezier(0.5, 0, 0.15, 1);

  min-height: 100dvh;
  /* clip y no hidden: hidden rompería el header fijo */
  overflow-x: clip;
  background: #FFFFFF;
  color: var(--tinta);
  font-family: "Archivo Variable", Archivo, Arial, sans-serif;
  font-size: 18px;
  letter-spacing: normal;
  line-height: 1.5;
  -webkit-font-smoothing: auto;
  text-rendering: auto;
  color-scheme: light;
}

.tema-negocios main:focus { outline: none; }
.tema-negocios section[id] { scroll-margin-top: 0; }

/* Botones principales: mismo gesto en toda la página */
.tema-negocios .n-boton {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 54px;
  box-sizing: border-box;
  padding: 12px 20px;
  border-radius: var(--radio);
  background: var(--azul);
  color: #FFFFFF;
  font-weight: 700;
  line-height: 1.2;
  text-align: center;
  text-decoration: none;
  transition: background-color 0.2s, transform 0.2s var(--sale);
}
.tema-negocios .n-boton > svg { flex: none; }
.tema-negocios .n-boton:hover { background: var(--tinta); }
.tema-negocios .n-boton:active { transform: scale(0.97); }

/* Lo que main.css pone a todo el sitio y aquí no aplica */
.tema-negocios :is(h1, h2, h3) { color: inherit; text-wrap: wrap; }
.tema-negocios p { text-wrap: wrap; }
.tema-negocios ::selection { background: Highlight; color: HighlightText; }

.tema-negocios :focus-visible,
.tema-negocios :is(input, textarea):focus-visible {
  outline: 4px solid #101B4D;
  outline-offset: 3px;
}
.tema-negocios :is(.n-azul, .n-rosa) :focus-visible { outline-color: #FFFFFF; }
/* Superficies blancas dentro de bloques de color: el foco vuelve a tinta */
.tema-negocios :is(.n-azul, .n-rosa) .n-blanco :focus-visible { outline-color: #101B4D; }

.tema-negocios .n-contenedor {
  max-width: 1200px;
  margin: 0 auto;
  box-sizing: border-box;
}

.tema-negocios .n-h2 {
  font-size: clamp(38px, 5vw, 60px);
  font-stretch: 88%;
  font-weight: 900;
  line-height: 1;
}

.n-saltar {
  position: absolute;
  top: -100px;
  left: 16px;
  z-index: 50;
  padding: 12px 18px;
  background: #FFB81C;
  color: #101B4D;
  font-weight: 700;
  text-decoration: none;
}

.n-saltar:focus { top: 16px; }
</style>
