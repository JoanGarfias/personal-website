<script setup lang="ts">
// Diagnóstico para dueños de negocio: una pregunta por pantalla y un resultado con reglas simples.
// Las respuestas viven solo en memoria: no se guardan, no van en la URL (solo ?paso=N) ni en la analítica.
// Textos en app/content/diagnostico.ts · reglas en app/utils/diagnostico.ts
import { ArrowLeft, ArrowRight, Check, Lightbulb, MessageCircle, Minus, Plus, RotateCcw } from 'lucide-vue-next'
import { areas, canales, distancias, giros, niveles, preguntas, type AreaId, type PasoId } from '~/content/diagnostico'
import { enlaceWhatsApp } from '~/content/perfil'
import { areaPrincipal, consejoDe, contar, costoMensual, leerNumero, mensajeWhatsApp, numero, pasosDe, pesos, puntuar, SEMANAS_POR_MES, type Respuestas } from '~/utils/diagnostico'

definePageMeta({ layout: 'proyectos' })

const { siteName } = useRuntimeConfig().public
const title = `Diagnóstico gratuito para tu negocio | ${siteName}`
const description = 'Responde unas preguntas cortas y descubre qué conviene arreglar primero en tu negocio. Gratis y sin dejar tus datos.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description, twitterTitle: title, twitterDescription: description })

// Con v-html: el navegador trata el contenido de <noscript> como texto y Vue no podría hidratar etiquetas ahí
const sinPreguntas = '<p>Tu navegador no puede mostrar las preguntas. <a href="/#contacto">Escríbeme y lo vemos juntos</a>.</p>'

const route = useRoute()
const router = useRouter()

const r = ref<Respuestas>({})
const pasos = computed(() => pasosDe(r.value))
const indice = ref(0)
const paso = computed<PasoId | null>(() => pasos.value[indice.value] ?? null) // null = resultado
const avance = computed(() => paso.value ? Math.round(((indice.value + 1) / (pasos.value.length + 1)) * 100) : 100)
const etiquetaPaso = computed(() => {
  if (!paso.value) return 'Tu resultado'
  return paso.value === 'conversion' ? 'Última pregunta' : `Pregunta ${indice.value + 1} de ${pasos.value.length}`
})

// Lo que se está escribiendo o marcando, antes de tocar "Continuar"
const borrador = ref('')
const marcados = ref<string[]>([])
const error = ref('')
const tituloEl = ref<HTMLElement | null>(null)

const cargarBorrador = () => {
  error.value = ''
  marcados.value = [...(r.value.canales ?? [])]
  const valor = paso.value === 'mensajes' || paso.value === 'horas' || paso.value === 'venta' ? r.value[paso.value] : null
  borrador.value = valor == null ? '' : String(valor)
}

// Cada pregunta es una entrada del historial: el "atrás" del celular regresa una pregunta en vez de salir.
// Nunca se salta más allá de la primera sin contestar (p. ej. al recargar en ?paso=4 se empieza de nuevo).
onMounted(() => {
  watch(() => route.query.paso, async (query, anterior) => {
    if (!route.path.startsWith('/diagnostico')) return // al salir hacia otra página
    const pedido = Math.max(1, Number.parseInt(String(query ?? 1), 10) || 1) - 1
    const pendiente = pasos.value.findIndex(p => r.value[p] === undefined)
    const permitido = Math.min(pedido, pendiente === -1 ? pasos.value.length : pendiente)
    if (permitido !== pedido) return void router.replace({ query: permitido ? { paso: permitido + 1 } : {} })
    indice.value = permitido
    cargarBorrador()
    if (query === anterior || (query === undefined && anterior === undefined)) return
    await nextTick()
    window.scrollTo({ top: 0, behavior: 'instant' })
    tituloEl.value?.focus({ preventScroll: true })
  }, { immediate: true })
})

const responder = (valor: Respuestas[PasoId]) => {
  if (!paso.value) return
  r.value = { ...r.value, [paso.value]: valor }
  router.push({ query: { paso: indice.value + 2 } })
}

const alternarCanal = (id: string) => {
  error.value = ''
  marcados.value = marcados.value.includes(id) ? marcados.value.filter(c => c !== id) : [...marcados.value, id]
}

const continuarCanales = () => {
  if (!marcados.value.length) return void (error.value = 'Elige al menos una opción o toca “No lo sé”.')
  // En el orden de la lista, no en el que se tocaron
  responder(canales.map(c => c.id).filter(id => marcados.value.includes(id)))
}

const MAXIMOS = { mensajes: 500, horas: 168, venta: 10_000_000 }
const maximo = computed(() => MAXIMOS[paso.value as keyof typeof MAXIMOS] ?? 0)

const sumar = (n: number) => {
  error.value = ''
  borrador.value = String(Math.min(maximo.value, Math.max(0, (leerNumero(borrador.value) ?? 0) + n)))
}

const continuarNumero = () => {
  const valor = leerNumero(borrador.value)
  if (paso.value === 'venta' && !valor) return void (error.value = 'Escribe un monto o salta la pregunta.')
  if (valor === null) return void (error.value = 'Escribe un número o toca “No lo sé”.')
  if (valor > maximo.value) return void (error.value = `Revisa el número: el máximo es ${numero(maximo.value)}.`)
  responder(valor)
}

const reiniciar = () => {
  r.value = {}
  router.push({ query: {} })
}

// Resultado
const puntos = computed(() => puntuar(r.value))
const principal = computed(() => areaPrincipal(puntos.value))
const costo = computed(() => costoMensual(r.value))
const horasMes = computed(() => (puntos.value.tiempo ? r.value.horas! * SEMANAS_POR_MES : 0))
const mensaje = computed(() => mensajeWhatsApp(r.value))
const ORDEN: AreaId[] = ['visibilidad', 'ventas', 'tiempo', 'control']
</script>

<template>
  <div class="quiz">
    <div class="quiz__top">
      <button v-if="indice > 0" type="button" class="quiz__back" @click="router.back()">
        <ArrowLeft class="h-4 w-4" aria-hidden="true" /> Regresar
      </button>
      <NuxtLink v-else to="/" class="quiz__back">
        <ArrowLeft class="h-4 w-4" aria-hidden="true" /> Regresar al inicio
      </NuxtLink>
      <p class="text-sm text-ink-muted" aria-live="polite">{{ etiquetaPaso }}</p>
    </div>
    <div class="quiz__bar" role="progressbar" aria-label="Avance del diagnóstico" aria-valuemin="0" aria-valuemax="100" :aria-valuenow="avance">
      <span :style="{ width: `${avance}%` }"></span>
    </div>

    <h1 class="mt-8 text-sm font-semibold text-accent-ink">Diagnóstico gratuito para tu negocio</h1>

    <!-- Preguntas -->
    <section v-if="paso" :key="paso" class="quiz__screen" aria-labelledby="quiz-title">
      <h2 id="quiz-title" ref="tituloEl" tabindex="-1" class="quiz__title">{{ preguntas[paso].titulo }}</h2>
      <p v-if="preguntas[paso].ayuda" id="quiz-help" class="mt-3 leading-relaxed text-ink-muted">{{ preguntas[paso].ayuda }}</p>

      <!-- Una sola opción: al tocarla avanza -->
      <div v-if="paso === 'giro' || paso === 'distancia'" class="quiz__options">
        <button
          v-for="o in paso === 'giro' ? giros : distancias"
          :key="o.id"
          type="button"
          class="option"
          :aria-pressed="r[paso] === o.id"
          @click="responder(o.id)"
        >
          {{ o.label }} <ArrowRight class="option__icon h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <!-- Varias opciones -->
      <form v-else-if="paso === 'canales'" @submit.prevent="continuarCanales">
        <div class="quiz__options">
          <button v-for="o in canales" :key="o.id" type="button" class="option" :aria-pressed="marcados.includes(o.id)" @click="alternarCanal(o.id)">
            {{ o.label }}
            <span class="option__check" aria-hidden="true"><Check v-if="marcados.includes(o.id)" class="h-4 w-4" /></span>
          </button>
        </div>
        <p class="quiz__error" role="alert">{{ error }}</p>
        <div class="quiz__actions">
          <button type="submit" class="button-primary quiz__button">Continuar</button>
          <button type="button" class="button-secondary quiz__button" @click="responder(null)">No lo sé</button>
        </div>
      </form>

      <!-- De cada 10, ¿cuántas compran? -->
      <template v-else-if="paso === 'conversion'">
        <div class="tens">
          <button v-for="n in 10" :key="n" type="button" class="option tens__item" :aria-pressed="r.conversion === n" @click="responder(n)">{{ n }}</button>
        </div>
        <button type="button" class="button-secondary quiz__button mt-6" @click="responder(null)">No lo sé</button>
      </template>

      <!-- Números: mensajes, horas y venta promedio -->
      <form v-else novalidate @submit.prevent="continuarNumero">
        <div class="number">
          <button v-if="paso !== 'venta'" type="button" class="number__step" aria-label="Quitar uno" @click="sumar(-1)">
            <Minus class="h-5 w-5" aria-hidden="true" />
          </button>
          <label class="number__field">
            <span v-if="paso === 'venta'" class="text-ink-muted" aria-hidden="true">$</span>
            <input
              v-model="borrador"
              type="text"
              inputmode="numeric"
              autocomplete="off"
              maxlength="12"
              placeholder="0"
              aria-labelledby="quiz-title"
              aria-describedby="quiz-help quiz-error"
              :aria-invalid="!!error"
              @input="error = ''"
            />
          </label>
          <button v-if="paso !== 'venta'" type="button" class="number__step" aria-label="Agregar uno" @click="sumar(1)">
            <Plus class="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <p class="mt-3 text-center text-sm text-ink-muted">
          {{ paso === 'mensajes' ? 'mensajes o cotizaciones por semana' : paso === 'horas' ? 'horas por semana' : 'pesos por venta' }}
        </p>
        <p id="quiz-error" class="quiz__error" role="alert">{{ error }}</p>
        <div class="quiz__actions">
          <button type="submit" class="button-primary quiz__button">Continuar</button>
          <button type="button" class="button-secondary quiz__button" @click="responder(null)">
            {{ paso === 'venta' ? 'Prefiero saltarla' : 'No lo sé' }}
          </button>
        </div>
      </form>

      <p v-if="indice === 0" class="mt-8 text-sm leading-relaxed text-ink-muted">
        Son pocas preguntas y al final ves qué conviene arreglar primero. Tus respuestas no se guardan.
      </p>
      <noscript v-html="sinPreguntas"></noscript>
    </section>

    <!-- Resultado -->
    <section v-else class="quiz__screen" aria-labelledby="quiz-title">
      <template v-if="principal">
        <p class="text-ink-muted">{{ puntos[principal] === 1 ? 'No veo nada urgente. Si quieres mejorar algo, empieza por:' : 'Lo primero que conviene arreglar:' }}</p>
        <h2 id="quiz-title" ref="tituloEl" tabindex="-1" class="quiz__title mt-2">{{ areas[principal].titulo }}</h2>
        <p class="mt-4 text-lg leading-relaxed text-ink-body">{{ areas[principal].porque }}</p>
      </template>
      <template v-else>
        <h2 id="quiz-title" ref="tituloEl" tabindex="-1" class="quiz__title">Por lo que me cuentas, vas bien.</h2>
        <p class="mt-4 text-lg leading-relaxed text-ink-body">No encontré un problema claro en estas cuatro áreas, y no te voy a inventar uno.</p>
      </template>

      <div v-if="principal" class="card tip mt-8 p-5 sm:p-6">
        <h3 class="flex items-center gap-2 font-semibold"><Lightbulb class="h-5 w-5 text-accent-ink" aria-hidden="true" /> Hazlo tú, gratis</h3>
        <p class="mt-3 leading-relaxed">{{ consejoDe(principal, r) }}</p>
      </div>

      <div v-if="costo" class="card mt-4 p-5 sm:p-6">
        <h3 class="text-sm font-semibold text-ink-muted">Lo que se te puede estar yendo en ventas</h3>
        <p class="mt-2 font-display text-3xl font-medium tracking-tight text-ink-strong">Unos {{ pesos(costo.total) }} al mes</p>
        <p class="mt-5 text-sm font-semibold text-ink-strong">Así salió la cuenta, con tus datos:</p>
        <ol class="mt-2 grid gap-2 text-[0.9375rem] leading-relaxed">
          <li>{{ contar(r.mensajes!, 'mensaje', 'mensajes') }} por semana × {{ SEMANAS_POR_MES }} semanas = {{ numero(costo.mensajes) }} al mes.</li>
          <li>Si te compran {{ r.conversion }} de cada 10, son {{ contar(costo.ventas, 'venta', 'ventas') }}.</li>
          <li>{{ contar(costo.ventas, 'venta', 'ventas') }} × {{ pesos(r.venta!) }} = {{ pesos(costo.total) }}.</li>
        </ol>
        <p class="mt-4 text-sm leading-relaxed text-ink-muted">Es una estimación. Puede ser menos si algunas de esas personas regresaron a comprarte.</p>
      </div>
      <p v-else-if="r.mensajes !== 0" class="mt-4 text-sm leading-relaxed text-ink-muted">
        No te muestro un costo en pesos porque faltan datos para calcularlo, y prefiero no inventarlo.
      </p>

      <div v-if="horasMes" class="card mt-4 p-5 sm:p-6">
        <h3 class="text-sm font-semibold text-ink-muted">Lo que se va en tareas repetidas</h3>
        <p class="mt-2 font-display text-3xl font-medium tracking-tight text-ink-strong">Unas {{ numero(horasMes) }} horas al mes</p>
        <p class="mt-2 text-[0.9375rem]">{{ contar(r.horas!, 'hora', 'horas') }} por semana × {{ SEMANAS_POR_MES }} semanas.</p>
      </div>

      <h3 class="mt-10 font-display text-xl font-medium tracking-tight">Tus cuatro áreas</h3>
      <ul class="mt-3 border-t border-line">
        <li v-for="a in ORDEN" :key="a" class="flex min-h-14 items-center justify-between gap-4 border-b border-line">
          <span class="text-ink-strong">{{ areas[a].nombre }}</span>
          <span class="level" :data-nivel="puntos[a] ?? 'sin'">{{ puntos[a] === null ? 'Sin dato' : niveles[puntos[a]!] }}</span>
        </li>
      </ul>

      <div class="mt-10">
        <h3 class="font-display text-xl font-medium tracking-tight">¿Lo platicamos?</h3>
        <p class="mt-2 leading-relaxed">Se abre WhatsApp con tu resumen ya escrito. Puedes cambiarlo, y solo me llega si tú lo envías.</p>
        <a :href="enlaceWhatsApp(mensaje)" target="_blank" rel="noopener noreferrer" class="button-primary quiz__button mt-5" data-evento="diagnostico-whatsapp">
          <MessageCircle class="h-5 w-5" aria-hidden="true" /> Enviar mi resumen por WhatsApp
        </a>
        <details class="mt-4">
          <summary class="flex min-h-11 cursor-pointer items-center text-sm font-semibold text-accent-ink">Ver el mensaje</summary>
          <p class="mt-1 whitespace-pre-line rounded-card-sm bg-surface-2 p-4 text-sm leading-relaxed">{{ mensaje }}</p>
        </details>
        <button type="button" class="button-secondary quiz__button mt-4" @click="reiniciar">
          <RotateCcw class="h-4 w-4" aria-hidden="true" /> Empezar de nuevo
        </button>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Primero celular: una columna, todo al alcance del pulgar. En pantallas grandes solo se centra. */
.quiz {
  max-width: 34rem;
  min-height: 75dvh;
  margin-inline: auto;
  padding: 0.75rem 0.25rem 2rem;
}

@media (min-width: 768px) { .quiz { padding-top: 2.5rem; } }

.quiz__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.quiz__back {
  display: inline-flex;
  min-height: 2.75rem;
  align-items: center;
  gap: 0.4rem;
  color: var(--text-strong);
  font-size: 0.9375rem;
  font-weight: 600;
  cursor: pointer;
}

.quiz__bar {
  height: 0.5rem;
  margin-top: 0.5rem;
  overflow: hidden;
  border-radius: 999px;
  background: var(--surface-2);
}

.quiz__bar span {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--accent-strong);
  transition: width 400ms var(--ease-brand);
}

.quiz__screen {
  margin-top: 0.75rem;
  animation: screen-in 350ms var(--ease-brand);
}

@keyframes screen-in {
  from { opacity: 0; transform: translateY(8px); }
}

.quiz__title {
  font-family: var(--font-heading);
  font-size: clamp(1.625rem, 6.5vw, 2.25rem);
  font-weight: 500;
  letter-spacing: -0.03em;
  line-height: 1.15;
}

/* Recibe el foco al cambiar de pantalla para el lector de pantalla; no es un control */
.quiz__title:focus { outline: none; }

.quiz__options {
  display: grid;
  gap: 0.6rem;
  margin-top: 1.5rem;
}

.option {
  display: flex;
  min-height: 3.5rem;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-btn);
  background: var(--surface-1);
  padding: 0.75rem 1rem;
  color: var(--text-strong);
  font-weight: 500;
  line-height: 1.35;
  text-align: left;
  cursor: pointer;
  transition: border-color 180ms var(--ease-brand), background-color 180ms var(--ease-brand);
}

.option:hover { border-color: var(--text-strong); }
.option[aria-pressed="true"] {
  border-color: var(--accent-ink);
  background: color-mix(in srgb, var(--accent) 16%, var(--surface-1));
}
.option__icon { flex-shrink: 0; color: var(--text-muted); }

.option__check {
  display: grid;
  width: 1.5rem;
  height: 1.5rem;
  flex-shrink: 0;
  place-items: center;
  border: 1.5px solid var(--border-strong);
  border-radius: 6px;
}
.option[aria-pressed="true"] .option__check {
  border-color: var(--accent);
  background: var(--accent);
  color: var(--on-accent);
}

.tens {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 0.6rem;
  margin-top: 1.5rem;
}
.tens__item { justify-content: center; padding-inline: 0; font-size: 1.125rem; }

.number {
  display: flex;
  align-items: stretch;
  gap: 0.6rem;
  margin-top: 1.5rem;
}

.number__step {
  display: grid;
  width: 4rem;
  min-height: 4rem;
  flex-shrink: 0;
  place-items: center;
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-btn);
  background: var(--surface-1);
  color: var(--text-strong);
  cursor: pointer;
  touch-action: manipulation; /* sin zoom al tocar rápido varias veces */
}
.number__step:active { background: var(--surface-2); }

.number__field {
  display: flex;
  min-width: 0;
  min-height: 4rem;
  flex: 1;
  align-items: center;
  gap: 0.5rem;
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-btn);
  background: var(--surface-1);
  padding-inline: 1rem;
  font-family: var(--font-heading);
  font-size: 1.75rem;
}
.number__field:focus-within { border-color: var(--text-strong); box-shadow: 0 0 0 4px var(--accent-soft); }
.number__field input {
  width: 100%;
  min-width: 0;
  background: transparent;
  color: var(--text-strong);
  text-align: center;
}
.number__field input:focus-visible { outline: none; }
.number__field input::placeholder { color: var(--text-faint); }

.quiz__error {
  min-height: 1.5rem;
  margin-top: 0.75rem;
  color: var(--danger);
  font-size: 0.9375rem;
  font-weight: 500;
}

.quiz__actions {
  display: grid;
  gap: 0.6rem;
  margin-top: 0.75rem;
}

.quiz__button {
  width: 100%;
  min-height: 3.5rem;
  font-size: 1rem;
}

.tip { border-color: color-mix(in srgb, var(--accent) 45%, var(--border-subtle)); }

.level {
  flex-shrink: 0;
  border-radius: 999px;
  background: var(--surface-2);
  padding: 0.25rem 0.75rem;
  color: var(--text-body);
  font-size: 0.8125rem;
  font-weight: 600;
}
.level[data-nivel="0"] { background: var(--accent-soft); color: var(--accent-ink); }
.level[data-nivel="2"],
.level[data-nivel="3"] { background: var(--danger-soft); color: var(--danger); }
</style>
