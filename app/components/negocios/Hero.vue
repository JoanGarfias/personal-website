<script setup lang="ts">
// Hero con cortina metálica: el local abre solo cuando se ve en pantalla. Al elegir una opción la cortina
// baja, cambia el contenido y vuelve a subir. Si tocan rápido, gana la última.
import { ChartColumn, Clock, MapPin, MessageCircle } from 'lucide-vue-next'
import { casoDeServicio, casos, letreroInicial, type CasoId } from '~/content/negocios'
import { enlaceWhatsApp } from '~/content/perfil'

const BAJA = 420 // un poco más que la bajada de .cortina (0.4 s)
const ESPERA = 900 // la cortina cerrada se alcanza a ver antes de abrir

const iconos = { clientes: MapPin, ventas: MessageCircle, tiempo: Clock, control: ChartColumn }

const sel = ref<CasoId | null>(null) // la opción marcada
const ver = ref<CasoId>('ventas') // el caso que está detrás de la cortina
const abierta = ref(false)
const tocado = ref(false) // solo se anuncian los cambios que pide la persona, no la apertura automática
const local = ref<HTMLElement | null>(null)
let t: ReturnType<typeof setTimeout> | undefined
let observer: IntersectionObserver | undefined

const quieto = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const abrir = (id: CasoId) => {
  observer?.disconnect()
  if (sel.value === id) return
  clearTimeout(t)
  if (!sel.value || quieto()) {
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
  }, BAJA)
}

const elegir = (id: CasoId) => {
  tocado.value = true
  abrir(id)
  // En celular el local queda debajo de las opciones: si casi no se ve, se acerca
  const r = local.value?.getBoundingClientRect()
  if (r && r.top > window.innerHeight * 0.6) {
    window.scrollBy({ top: r.top - window.innerHeight * 0.4, behavior: quieto() ? 'auto' : 'smooth' })
  }
}

// Enlaces viejos ?servicio=<id> preseleccionan la opción equivalente.
// En la página prerenderizada Nuxt hidrata en "/" sin query y la restaura después de montar: por eso un watch.
const route = useRoute()
onMounted(() => {
  watch(() => route.query.servicio, (servicio) => {
    const id = casoDeServicio[String(servicio ?? '')]
    if (id) abrir(id)
  }, { immediate: true })
  if (sel.value) return

  observer = new IntersectionObserver(([entry]) => {
    if (!entry?.isIntersecting) return
    observer?.disconnect()
    t = setTimeout(() => { if (!sel.value) abrir('ventas') }, quieto() ? 0 : ESPERA)
  }, { threshold: 0.3 })
  if (local.value) observer.observe(local.value)
})

onBeforeUnmount(() => {
  clearTimeout(t)
  observer?.disconnect()
})

const caso = computed(() => casos.find(c => c.id === ver.value)!)
const elegido = computed(() => casos.find(c => c.id === sel.value))
const letrero = computed(() => elegido.value?.letrero ?? letreroInicial)
const hrefCaso = computed(() => enlaceWhatsApp(`Hola, Joan. Vi tu página y me interesa: ${caso.value.label.toLowerCase()}. ¿Podemos platicar?`))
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
            @click="elegir(o.id)"
          >
            <component :is="iconos[o.id]" :size="24" :stroke-width="2.5" aria-hidden="true" class="opcion__icono" />
            <span>{{ o.label }}</span>
          </button>
        </div>
      </div>

      <div class="hero__local">
        <div class="letrero">
          <Transition name="letrero" mode="out-in"><span :key="letrero">{{ letrero }}</span></Transition>
        </div>
        <NegociosToldo class="hero__toldo" :mueve="abierta" />
        <div ref="local" class="local n-blanco">
          <!-- Detrás de la cortina: invisible sin opción e inerte mientras la cortina no esté arriba -->
          <div
            class="local__dentro"
            :class="{ 'local__dentro--oculto': !sel, 'local__dentro--vivo': abierta }"
            :inert="!abierta"
            :aria-live="tocado ? 'polite' : 'off'"
          >
            <p class="caso__titulo">{{ caso.titulo }}</p>
            <p class="caso__texto">{{ caso.texto }}</p>
            <NegociosCasoDibujo :id="ver" class="caso__dibujo" />
            <div class="caso__datos">
              <div v-for="(f, i) in caso.filas" :key="f.a" class="fila" :style="{ '--i': i }">
                <span class="fila__a">{{ f.a }}</span><span class="fila__b">{{ f.b }}</span>
              </div>
              <p class="caso__nota">Ejemplo ilustrativo</p>
            </div>
            <a :href="hrefCaso" target="_blank" rel="noopener" class="n-boton" :data-evento="`hero-whatsapp-${ver}`"><MessageCircle :size="20" :stroke-width="2.5" aria-hidden="true" />Cuéntame tu caso por WhatsApp</a>
          </div>
          <div class="cortina" :class="{ 'cortina--arriba': abierta }" aria-hidden="true">
            <span class="cortina__joan">Joan</span>
            <span class="cortina__garfias">Garfias</span>
            <span class="cortina__aviso">{{ elegido?.label ?? 'Ya casi abrimos' }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  background: var(--azul);
  color: #FFFFFF;
}

.hero__dentro {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 40px 64px;
  padding: 28px 24px 0;
}

.hero__texto {
  flex: 1 1 500px;
  min-width: 0;
  align-self: center;
  padding: 12px 0 40px;
}

/* Tres líneas de distinto ancho de letra que llenan la columna (cqw = ancho de .titular) */
.titular { container-type: inline-size; }

.titular__h1 {
  margin: 0;
  color: var(--mango);
  font-weight: 900;
  line-height: 0.86;
  text-transform: uppercase;
  white-space: nowrap;
}

.linea { display: block; }
.linea--1 { font-size: 12.9cqw; font-stretch: 125%; }
.linea--2 { margin-top: 2.5cqw; color: #FFFFFF; font-size: 14.1cqw; font-stretch: 88%; }
.linea--3 { margin-top: 2.5cqw; font-size: 14.4cqw; font-stretch: 125%; }

/* Las letras se abren a lo ancho. Sin opacidad: el titular se lee desde el primer instante */
@media (prefers-reduced-motion: no-preference) {
  .linea { animation: abre-letra 1s var(--sale) backwards; }
  .linea--2 { animation-delay: 0.08s; }
  .linea--3 { animation-delay: 0.16s; }
}

@keyframes abre-letra { from { font-stretch: 62%; } }

.hero__intro {
  max-width: 30em;
  margin: 28px 0 28px;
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
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 66px;
  padding: 10px 16px;
  border: 0;
  border-radius: var(--radio);
  background: #3454C6;
  color: #FFFFFF;
  font-size: 18px;
  font-weight: 700;
  line-height: 1.2;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.2s, color 0.2s, transform 0.2s var(--sale);
}

.opcion__icono {
  flex: none;
  color: var(--mango);
  transition: color 0.2s;
}

.opcion:hover { background: var(--tinta); }
.opcion:active { transform: scale(0.97); }

.opcion--on,
.opcion--on:hover {
  background: var(--mango);
  color: var(--tinta);
}

.opcion--on .opcion__icono { color: var(--tinta); }

.hero__local {
  flex: 1 1 440px;
  min-width: 0;
}

.letrero {
  display: flex;
  align-items: center;
  justify-content: center;
  /* Dos renglones siempre: cambiar de texto no mueve la página */
  min-height: 78px;
  margin: 0 12px;
  box-sizing: border-box;
  padding: 10px 20px;
  border-radius: var(--radio-panel) var(--radio-panel) 0 0;
  background: var(--tinta);
  font-size: 22px;
  font-stretch: 112%;
  font-weight: 800;
  line-height: 1.25;
  text-align: center;
  text-wrap: balance;
}

.letrero-enter-active { transition: opacity 0.25s, transform 0.25s var(--sale); }
.letrero-leave-active { transition: opacity 0.15s, transform 0.15s; }
.letrero-enter-from { opacity: 0; transform: translateY(10px); }
.letrero-leave-to { opacity: 0; transform: translateY(-10px); }

.hero__toldo {
  --toldo-alto: 50px;
  margin-bottom: -24px;
}

.local {
  position: relative;
  height: 556px;
  margin: 0 12px;
  overflow: hidden;
  box-sizing: border-box;
  border: 14px solid var(--tinta);
  border-bottom: 0;
  background: #FFFFFF;
  color: var(--tinta);
}

.local__dentro {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
  box-sizing: border-box;
  padding: 44px 22px 20px;
  /* Sombra del toldo: separa sus ondas blancas del interior */
  background: linear-gradient(#B4C2EC 0 0) 0 0 / 100% 24px no-repeat;
}

.local__dentro--oculto { visibility: hidden; }

.caso__titulo {
  margin: 0;
  font-size: 27px;
  font-weight: 800;
  line-height: 1.1;
  text-wrap: balance;
}

.caso__texto {
  margin: 0;
  font-size: 17px;
  line-height: 1.4;
}

.caso__dibujo { flex: none; }

.caso__datos {
  flex: 1;
  min-height: 0;
}

.fila {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 8px 0;
  border-bottom: 1px solid var(--linea);
  font-size: 17px;
  line-height: 1.3;
}

.fila__a { font-weight: 600; }

.fila__b {
  padding: 3px 12px;
  border-radius: 999px;
  background: var(--cielo);
  color: var(--azul);
  font-size: 16px;
  font-weight: 700;
  white-space: nowrap;
}

.caso__nota {
  margin: 8px 0 0;
  color: var(--suave);
  font-size: 14px;
}

.cortina {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  border-bottom: 16px solid var(--tinta);
  background: var(--lamina);
  font-weight: 900;
  line-height: 0.95;
  text-align: center;
  text-transform: uppercase;
  transition: transform 0.4s cubic-bezier(0.5, 0, 0.6, 1);
}

/* Jaladera */
.cortina::after {
  content: '';
  position: absolute;
  bottom: 10px;
  width: 84px;
  height: 12px;
  border-radius: 999px;
  background: var(--tinta);
}

.cortina--arriba {
  transform: translateY(-100%);
  transition: transform 0.85s var(--persiana);
}

.cortina__joan,
.cortina__garfias { font-size: clamp(54px, 6.4vw, 76px); }
.cortina__joan { color: var(--rosa); font-stretch: 118%; }
.cortina__garfias { color: var(--azul); font-stretch: 84%; }

.cortina__aviso {
  margin-top: 22px;
  padding: 10px 18px;
  border-radius: var(--radio);
  background: var(--mango);
  color: var(--tinta);
  font-size: 21px;
  font-weight: 800;
  line-height: 1.2;
  text-transform: none;
}

/* Al subir la cortina, los renglones llegan uno por uno y su estado cae al final */
@media (prefers-reduced-motion: no-preference) {
  .local__dentro--vivo .fila { animation: fila-entra 0.4s var(--sale) calc(0.35s + var(--i) * 0.12s) backwards; }
  .local__dentro--vivo .fila__b { animation: sello 0.35s var(--sale) calc(0.6s + var(--i) * 0.12s) backwards; }
}

@keyframes fila-entra { from { opacity: 0; transform: translateX(-16px); } }
@keyframes sello { from { opacity: 0; transform: scale(1.35); } }

@media (prefers-reduced-motion: reduce) {
  .cortina, .cortina--arriba { transition: none; }
  .letrero-enter-active, .letrero-leave-active { transition: none; }
}

/* Sin JS la cortina no estorba */
:root:not(.js) .cortina { display: none; }
:root:not(.js) .local__dentro--oculto { visibility: visible; }

@media (max-width: 600px) {
  .hero__texto { padding-bottom: 0; }
  .hero__intro { font-size: 19px; }
  .opcion { gap: 10px; padding: 10px 12px; font-size: 17px; }
  .local { height: 610px; margin: 0 8px; border-width: 10px; }
  .letrero { margin: 0 8px; font-size: 20px; }
  .local__dentro { padding: 42px 16px 16px; }
  .fila { gap: 10px; }
  .fila__b { padding: 3px 10px; font-size: 15px; }
}

/* Pantallas muy angostas: los textos ocupan un renglón más */
@media (max-width: 379px) {
  .local { height: 650px; }
}
</style>
