<script setup lang="ts">
// Hero con cortina metálica: empieza cerrada; al elegir una opción sube y muestra ese caso.
// Al cambiar de opción baja, cambia el contenido y vuelve a subir. Si tocan rápido, gana la última.
import { casoDeServicio, casos, letreroInicial, type CasoId } from '~/content/negocios'
import { enlaceWhatsApp } from '~/content/perfil'

const DURACION = 580 // un poco más que la transición de .cortina (0.55 s)

const sel = ref<CasoId | null>(null) // la opción marcada
const ver = ref<CasoId>('ventas') // el caso que está detrás de la cortina
const abierta = ref(false)
let t: ReturnType<typeof setTimeout> | undefined

const abrir = (id: CasoId) => {
  if (sel.value === id) return
  clearTimeout(t)
  const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!sel.value || quieto) {
    sel.value = id
    ver.value = id
    abierta.value = true
    return
  }
  sel.value = id
  abierta.value = false
  t = setTimeout(() => {
    ver.value = id
    abierta.value = true
  }, DURACION)
}

onBeforeUnmount(() => clearTimeout(t))

// Enlaces viejos ?servicio=<id> preseleccionan la opción equivalente.
// En la página prerenderizada Nuxt hidrata en "/" sin query y la restaura después de montar: por eso un watch.
const route = useRoute()
onMounted(() => {
  watch(() => route.query.servicio, (servicio) => {
    const id = casoDeServicio[String(servicio ?? '')]
    if (id) abrir(id)
  }, { immediate: true })
})

const caso = computed(() => casos.find(c => c.id === ver.value)!)
const letrero = computed(() => casos.find(c => c.id === sel.value)?.letrero ?? letreroInicial)
const hrefCaso = computed(() => enlaceWhatsApp(`Hola, Joan. Vi tu página y me interesa: ${caso.value.label.toLowerCase()}. ¿Podemos platicar?`))
const barras = [45, 60, 38, 72, 88, 100]
</script>

<template>
  <section id="inicio" class="n-azul hero" aria-labelledby="hero-titulo">
    <div class="n-contenedor hero__dentro">
      <div class="hero__texto">
        <div class="titular">
          <h1 id="hero-titulo" class="titular__h1">
            <span class="linea linea--1">Abre cada</span>{{ ' ' }}<span class="linea linea--2">día con todo</span>{{ ' ' }}<span class="linea linea--3">en orden</span>
          </h1>
        </div>
        <p class="hero__intro">Construyo herramientas para solucionar problemas de tu negocio. Primero entiendo cómo trabajas y luego hago lo que hace falta.</p>
        <p id="elige" class="hero__pregunta">¿Qué quieres arreglar primero?</p>
        <div role="group" aria-labelledby="elige" class="opciones">
          <button
            v-for="o in casos"
            :key="o.id"
            type="button"
            class="opcion"
            :class="{ 'opcion--on': sel === o.id }"
            :aria-pressed="sel === o.id"
            :data-evento="`hero-${o.id}`"
            @click="abrir(o.id)"
          >
            {{ o.label }}
          </button>
        </div>
      </div>

      <div class="hero__local">
        <div class="letrero">{{ letrero }}</div>
        <div class="local n-blanco">
          <!-- Detrás de la cortina: invisible sin opción e inerte mientras la cortina no esté arriba -->
          <div class="local__dentro" :class="{ 'local__dentro--oculto': !sel }" :inert="!abierta" aria-live="polite">
            <p class="caso__titulo">{{ caso.titulo }}</p>
            <p class="caso__texto">{{ caso.texto }}</p>
            <div class="caso__datos">
              <div v-if="ver === 'control'" aria-hidden="true" class="barras">
                <div v-for="(h, i) in barras" :key="i" class="barra" :style="{ height: `${h}%`, background: i === 5 ? '#C8144F' : '#1D3FBB' }"></div>
              </div>
              <div v-for="f in caso.filas" :key="f.a" class="fila">
                <span class="fila__a">{{ f.a }}</span><span class="fila__b">{{ f.b }}</span>
              </div>
              <p class="caso__nota">Ejemplo ilustrativo</p>
            </div>
            <a :href="hrefCaso" target="_blank" rel="noopener" class="caso__cta" :data-evento="`hero-whatsapp-${ver}`">Cuéntame tu caso por WhatsApp</a>
          </div>
          <div class="cortina" :class="{ 'cortina--arriba': abierta }" aria-hidden="true">
            <span class="cortina__joan">Joan</span>
            <span class="cortina__garfias">Garfias</span>
            <span class="cortina__aviso">Elige una opción y se abre</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  background: #1D3FBB;
  color: #FFFFFF;
}

.hero__dentro {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 48px 56px;
  padding: 40px 24px 0;
}

.hero__texto {
  flex: 1 1 500px;
  min-width: 0;
  padding-bottom: 56px;
}

/* Tres líneas de distinto ancho de letra que llenan la columna (cqw = ancho de .titular) */
.titular { container-type: inline-size; }

.titular__h1 {
  margin: 0;
  color: #FFB81C;
  font-weight: 900;
  line-height: 0.86;
  text-transform: uppercase;
  white-space: nowrap;
}

.linea { display: block; }
.linea--1 { font-size: 12.9cqw; font-stretch: 125%; }
.linea--2 { margin-top: 2.5cqw; color: #FFFFFF; font-size: 14.1cqw; font-stretch: 88%; }
.linea--3 { margin-top: 2.5cqw; font-size: 14.4cqw; font-stretch: 125%; }

.hero__intro {
  max-width: 30em;
  margin: 28px 0 32px;
  font-size: 21px;
  line-height: 1.45;
}

.hero__pregunta {
  margin: 0 0 14px;
  font-size: 19px;
  font-weight: 700;
}

.opciones {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.opcion {
  min-height: 64px;
  padding: 10px 16px;
  border: 3px solid #FFFFFF;
  border-radius: 0;
  background: transparent;
  color: #FFFFFF;
  font-size: 18px;
  font-weight: 700;
  line-height: 1.2;
  text-align: left;
  cursor: pointer;
}

.opcion--on {
  background: #FFB81C;
  color: #101B4D;
}

.hero__local {
  flex: 1 1 460px;
  min-width: 0;
}

.letrero {
  padding: 14px 20px;
  background: #C8144F;
  font-size: 22px;
  font-stretch: 112%;
  font-weight: 800;
  line-height: 1.25;
  text-align: center;
}

.local {
  position: relative;
  height: 510px;
  overflow: hidden;
  box-sizing: border-box;
  border: 14px solid #101B4D;
  border-bottom: 0;
  background: #FFFFFF;
  color: #101B4D;
}

@media (max-width: 600px) {
  .local { height: 600px; }
}

.local__dentro {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
  box-sizing: border-box;
  padding: 26px 24px 22px;
}

.local__dentro--oculto { visibility: hidden; }

.caso__titulo {
  margin: 0;
  font-size: 27px;
  font-weight: 800;
  line-height: 1.1;
}

.caso__texto {
  margin: 0;
  font-size: 17px;
  line-height: 1.45;
}

.caso__datos {
  flex: 1;
  min-height: 0;
  border-top: 3px solid #101B4D;
}

.barras {
  display: flex;
  align-items: flex-end;
  gap: 8px;
  height: 84px;
  padding-top: 12px;
}

.barra { flex: 1; }

.fila {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  padding: 11px 0;
  border-bottom: 1px solid #A9B4D6;
  font-size: 17px;
  line-height: 1.3;
}

.fila__a { font-weight: 600; }
.fila__b { color: #1D3FBB; font-weight: 700; text-align: right; }

.caso__nota {
  margin: 8px 0 0;
  color: #4A5685;
  font-size: 14px;
}

.caso__cta {
  padding: 13px 18px;
  background: #1D3FBB;
  color: #FFFFFF;
  font-weight: 700;
  text-align: center;
  text-decoration: none;
}

.cortina {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  border-bottom: 16px solid #101B4D;
  background: repeating-linear-gradient(180deg, #DDE4F2 0 20px, #BAC6DF 20px 25px, #8E9CC0 25px 27px);
  font-weight: 900;
  line-height: 0.95;
  text-align: center;
  text-transform: uppercase;
  transform: translateY(0%);
  transition: transform 0.55s cubic-bezier(0.6, 0, 0.2, 1);
}

.cortina--arriba { transform: translateY(-97%); }

@media (prefers-reduced-motion: reduce) {
  .cortina { transition: none; }
}

.cortina__joan,
.cortina__garfias { font-size: clamp(54px, 6.4vw, 76px); }
.cortina__joan { color: #C8144F; font-stretch: 118%; }
.cortina__garfias { color: #1D3FBB; font-stretch: 84%; }

.cortina__aviso {
  margin-top: 22px;
  padding: 10px 18px;
  background: #FFB81C;
  color: #101B4D;
  font-size: 21px;
  font-weight: 800;
  line-height: 1.2;
  text-transform: none;
}
</style>
