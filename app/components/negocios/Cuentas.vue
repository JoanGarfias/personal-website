<script setup lang="ts">
// "¿Cuánto te cuesta dejarlo así?". Todo ocurre en el navegador: no se guarda ni se envía nada.
// Los números solo viajan si la persona abre WhatsApp con la nota (y la analítica registra el clic, sin números).
import { consejos, pesos, SEMANAS } from '~/content/negocios'
import { MessageCircle } from 'lucide-vue-next'
import { enlaceWhatsApp } from '~/content/perfil'

const valores = reactive({ perdidas: 5, venta: 300, horas: 6, hora: 60 })
const respuestas = reactive({ encuentran: true, sabe: false })

type Control = { k: keyof typeof valores, label: string, min: number, max: number, step: number, texto: (v: number) => string }
const controles: Control[] = [
  { k: 'perdidas', label: 'Ventas que se te van por semana', min: 0, max: 30, step: 1, texto: v => String(v) },
  { k: 'venta', label: 'Lo que deja una venta normal', min: 50, max: 5000, step: 50, texto: pesos },
  { k: 'horas', label: 'Horas por semana en tareas repetidas', min: 0, max: 40, step: 1, texto: v => `${v} h` },
  { k: 'hora', label: 'Lo que pagas por una hora de trabajo', min: 30, max: 300, step: 10, texto: pesos }
]

const preguntas: { k: keyof typeof respuestas, label: string }[] = [
  { k: 'encuentran', label: '¿Te encuentran fácil en internet?' },
  { k: 'sabe', label: '¿Sabes cómo va el negocio sin estar ahí?' }
]

const cambia = (k: keyof typeof valores, e: Event) => {
  valores[k] = Number((e.target as HTMLInputElement).value)
}

// Ventas perdidas × valor × 4, más horas × costo por hora × 4
const cv = computed(() => valores.perdidas * valores.venta * SEMANAS)
const ct = computed(() => valores.horas * valores.hora * SEMANAS)
const total = computed(() => cv.value + ct.value)

// Las cifras visibles se deslizan al nuevo valor; la cuenta real no espera a la animación
const cvSuave = useNumeroSuave(() => cv.value)
const ctSuave = useNumeroSuave(() => ct.value)
const totalSuave = useNumeroSuave(() => total.value)
const parteVentas = computed(() => total.value ? cv.value / total.value : 0)

const consejo = computed(() => {
  if (total.value > 0 && cv.value >= ct.value) return consejos.ventas
  if (total.value > 0) return consejos.tiempo
  if (!respuestas.encuentran) return consejos.encuentran
  if (!respuestas.sabe) return consejos.numeros
  return consejos.bien
})

const nota = computed(() => [
  { a: 'Ventas que se van', b: `${valores.perdidas} por semana, de ${pesos(valores.venta)}`, c: pesos(cvSuave.value), color: 'var(--azul)' },
  { a: 'Tiempo en tareas repetidas', b: `${valores.horas} horas por semana, a ${pesos(valores.hora)}`, c: pesos(ctSuave.value), color: 'var(--mango)' }
])

const hrefNota = computed(() => {
  const extra = (respuestas.encuentran ? '' : ' Me cuesta que me encuentren.') + (respuestas.sabe ? '' : ' No sé cómo va mi negocio si no estoy.')
  return enlaceWhatsApp(`Hola, Joan. Hice mis cuentas en tu página: se me van cerca de ${pesos(total.value)} al mes (${pesos(cv.value)} en ventas y ${pesos(ct.value)} en tiempo).${extra} ¿Podemos platicar?`)
})

// Para lector de pantalla: un solo aviso cuando la persona deja de mover, no uno por cada paso
const aviso = ref('')
let espera: ReturnType<typeof setTimeout> | undefined
watch([total, consejo], () => {
  clearTimeout(espera)
  espera = setTimeout(() => { aviso.value = `Se te van cerca de ${pesos(total.value)} al mes. ${consejo.value.titulo}.` }, 700)
})
onBeforeUnmount(() => clearTimeout(espera))

const avance = (c: Control) => `${(valores[c.k] - c.min) / (c.max - c.min) * 100}%`

const { el: caja, visto } = useVisto(0.2)
</script>

<template>
  <section id="cuentas" class="cuentas" aria-labelledby="cuentas-titulo">
    <div class="n-contenedor cuentas__dentro">
      <div class="cuentas__controles">
        <h2 id="cuentas-titulo" class="n-h2 cuentas__h2">¿Cuánto te cuesta dejarlo así?</h2>
        <p class="cuentas__intro">Mueve los números a los de tu negocio. La nota se llena sola y no guardo nada de lo que pongas.</p>
        <div class="lista">
          <label v-for="c in controles" :key="c.k" class="control">
            <span class="control__fila"><span>{{ c.label }}</span><span class="control__valor">{{ c.texto(valores[c.k]) }}</span></span>
            <input
              type="range"
              class="control__rango"
              :min="c.min"
              :max="c.max"
              :step="c.step"
              :value="valores[c.k]"
              :aria-valuetext="c.texto(valores[c.k])"
              :style="{ '--p': avance(c) }"
              @input="cambia(c.k, $event)"
            />
          </label>
          <div v-for="p in preguntas" :key="p.k" class="pregunta">
            <span :id="`pregunta-${p.k}`" class="pregunta__label">{{ p.label }}</span>
            <span role="group" :aria-labelledby="`pregunta-${p.k}`" class="sino">
              <button type="button" class="sino__btn" :class="{ 'sino__btn--on': respuestas[p.k] }" :aria-pressed="respuestas[p.k]" @click="respuestas[p.k] = true">Sí</button>
              <button type="button" class="sino__btn sino__btn--no" :class="{ 'sino__btn--on': !respuestas[p.k] }" :aria-pressed="!respuestas[p.k]" @click="respuestas[p.k] = false">No</button>
            </span>
          </div>
        </div>
      </div>

      <div ref="caja" class="caja" :class="{ 'caja--vista': visto }">
        <div class="ranura" aria-hidden="true"></div>
        <div class="nota">
          <div class="nota__cabeza"><h3 class="nota__h3">Nota del mes</h3><span class="nota__semanas">{{ SEMANAS }} semanas</span></div>
          <div v-for="n in nota" :key="n.a" class="renglon">
            <span class="renglon__marca" :style="{ background: n.color }" aria-hidden="true"></span>
            <span class="renglon__texto"><strong class="renglon__a">{{ n.a }}</strong><span class="renglon__b">{{ n.b }}</span></span>
            <strong class="renglon__c">{{ n.c }}</strong>
          </div>
          <!-- De qué lado se va más: ventas (azul) o tiempo (mango) -->
          <div class="reparto" aria-hidden="true"><span v-show="total" class="reparto__ventas" :style="{ transform: `scaleX(${parteVentas})` }"></span></div>
          <div class="total"><span class="total__label">Se te van cerca de</span><span class="total__cifra">{{ pesos(totalSuave) }}</span></div>
          <Transition name="consejo" mode="out-in">
            <div :key="consejo.titulo" class="consejo">
              <p class="consejo__titulo">{{ consejo.titulo }}</p>
              <p class="consejo__texto">{{ consejo.texto }}</p>
            </div>
          </Transition>
          <a :href="hrefNota" target="_blank" rel="noopener" class="n-boton" data-evento="cuentas-whatsapp"><MessageCircle :size="20" :stroke-width="2.5" aria-hidden="true" />Platicar esta nota con Joan</a>
          <p class="nota__aviso">Es un estimado hecho solo con tus números, no una promesa de ahorro.</p>
        </div>
        <p class="oculto" aria-live="polite">{{ aviso }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cuentas { background: var(--mango); }

.cuentas__dentro {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 48px 72px;
  padding: 88px 24px 96px;
}

.cuentas__controles {
  flex: 1 1 480px;
  min-width: 0;
}

.cuentas__h2 { margin: 0 0 16px; }

.cuentas__intro {
  max-width: 34em;
  margin: 0 0 32px;
  font-size: 19px;
}

.lista {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.control { display: block; }

.control__fila {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  font-weight: 700;
  line-height: 1.3;
}

.control__valor {
  font-size: 28px;
  font-weight: 900;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.control__rango {
  width: 100%;
  height: 44px;
  margin: 0;
  appearance: none;
  background: transparent;
  cursor: pointer;
}

/* El riel se llena hasta --p. Cada navegador pide su propia regla (juntas se anulan) */
.control__rango::-webkit-slider-runnable-track {
  height: 12px;
  border-radius: 999px;
  background: linear-gradient(var(--azul) 0 0) 0 / var(--p) 100% no-repeat, #FFFFFF;
}
.control__rango::-moz-range-track {
  height: 12px;
  border-radius: 999px;
  background: linear-gradient(var(--azul) 0 0) 0 / var(--p) 100% no-repeat, #FFFFFF;
}
.control__rango::-webkit-slider-thumb {
  appearance: none;
  width: 32px;
  height: 32px;
  margin-top: -10px;
  box-sizing: border-box;
  border: 8px solid var(--azul);
  border-radius: 50%;
  background: #FFFFFF;
  transition: transform 0.2s var(--sale);
}
.control__rango::-moz-range-thumb {
  width: 32px;
  height: 32px;
  box-sizing: border-box;
  border: 8px solid var(--azul);
  border-radius: 50%;
  background: #FFFFFF;
  transition: transform 0.2s var(--sale);
}
.control__rango:hover::-webkit-slider-thumb { transform: scale(1.12); }
.control__rango:hover::-moz-range-thumb { transform: scale(1.12); }
.control__rango:active::-webkit-slider-thumb { transform: scale(1.25); }
.control__rango:active::-moz-range-thumb { transform: scale(1.25); }

.pregunta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 20px;
}

.pregunta__label {
  flex: 1 1 240px;
  font-weight: 700;
  line-height: 1.3;
}

.sino { display: flex; }

.sino__btn {
  min-width: 72px;
  min-height: 48px;
  padding: 1px 6px;
  border: 3px solid var(--tinta);
  background: transparent;
  color: var(--tinta);
  font-weight: 800;
  cursor: pointer;
  transition: background-color 0.2s, color 0.2s;
}

.sino__btn:first-child { border-radius: var(--radio) 0 0 var(--radio); }
.sino__btn--no { border-left: 0; border-radius: 0 var(--radio) var(--radio) 0; }

.sino__btn--on {
  background: var(--tinta);
  color: #FFFFFF;
}

.caja {
  position: relative;
  flex: 1 1 400px;
  min-width: 0;
}

/* La nota acompaña mientras se mueven los controles */
@media (min-width: 1000px) and (min-height: 760px) {
  .caja { position: sticky; top: 96px; }
}

.ranura {
  position: relative;
  z-index: 1;
  height: 18px;
  border-radius: 999px;
  background: var(--tinta);
}

/* Papel que sale de la ranura, con el borde de abajo cortado en picos */
.nota {
  margin: -9px 16px 0;
  box-sizing: border-box;
  padding: 38px 26px 36px;
  background: #FFFFFF;
  mask: conic-gradient(from -45deg at bottom, #0000, #000 1deg 89deg, #0000 90deg) 50% / 20px 100%;
}

@media (prefers-reduced-motion: no-preference) {
  .nota { transition: clip-path 1.1s cubic-bezier(0.3, 0, 0.2, 1); clip-path: inset(0); }
  :root.js .caja:not(.caja--vista) .nota { clip-path: inset(0 0 96% 0); }
  .reparto__ventas { transition: transform 0.38s var(--sale); }
  .consejo-enter-active { transition: opacity 0.2s, transform 0.2s var(--sale); }
  .consejo-leave-active { transition: opacity 0.12s; }
  .consejo-enter-from { opacity: 0; transform: translateY(8px); }
  .consejo-leave-to { opacity: 0; }
}

.reparto {
  height: 14px;
  margin-top: 20px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--mango);
}

.reparto__ventas {
  display: block;
  height: 100%;
  background: var(--azul);
  transform-origin: left;
}

.renglon__marca {
  flex: none;
  width: 14px;
  height: 14px;
  margin-top: 5px;
  border-radius: 50%;
}

.renglon__texto {
  flex: 1;
  min-width: 0;
}

/* Alto fijo para el consejo más largo: al cambiar no empuja el botón */
.consejo { min-height: 132px; }

.oculto {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.nota__cabeza {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  padding-bottom: 14px;
  border-bottom: 3px solid var(--tinta);
}

.nota__h3 {
  margin: 0;
  font-size: 30px;
  font-weight: 900;
  line-height: 1.1;
}

.nota__semanas { font-size: 16px; white-space: nowrap; }

.renglon {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  padding: 16px 0;
  border-bottom: 1px solid var(--linea);
}

.renglon__a {
  display: block;
  line-height: 1.3;
}

.renglon__b {
  color: var(--suave);
  font-size: 16px;
}

.renglon__c {
  font-size: 21px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.total {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 4px 16px;
  padding: 18px 0 22px;
}

.total__label {
  font-size: 20px;
  font-weight: 800;
}

.total__cifra {
  color: var(--rosa);
  font-size: 54px;
  font-variant-numeric: tabular-nums;
  font-weight: 900;
  line-height: 1;
}

.consejo__titulo {
  margin: 0 0 6px;
  font-size: 22px;
  font-weight: 800;
  line-height: 1.2;
}

.consejo__texto { margin: 0 0 22px; }

.nota__aviso {
  margin: 14px 0 0;
  color: var(--suave);
  font-size: 15px;
  line-height: 1.4;
}

@media (max-width: 600px) {
  .nota { margin: -9px 8px 0; padding: 34px 18px 34px; }
  .nota__h3 { font-size: 27px; }
}
</style>
