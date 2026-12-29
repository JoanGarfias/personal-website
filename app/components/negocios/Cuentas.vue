<script setup lang="ts">
// "¿Cuánto te cuesta dejarlo así?". Todo ocurre en el navegador: no se guarda ni se envía nada.
// Los números solo viajan si la persona abre WhatsApp con la nota (y la analítica registra el clic, sin números).
import { consejos, pesos, SEMANAS } from '~/content/negocios'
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

const consejo = computed(() => {
  if (total.value > 0 && cv.value >= ct.value) return consejos.ventas
  if (total.value > 0) return consejos.tiempo
  if (!respuestas.encuentran) return consejos.encuentran
  if (!respuestas.sabe) return consejos.numeros
  return consejos.bien
})

const nota = computed(() => [
  { a: 'Ventas que se van', b: `${valores.perdidas} por semana, de ${pesos(valores.venta)}`, c: pesos(cv.value) },
  { a: 'Tiempo en tareas repetidas', b: `${valores.horas} horas por semana, a ${pesos(valores.hora)}`, c: pesos(ct.value) }
])

const hrefNota = computed(() => {
  const extra = (respuestas.encuentran ? '' : ' Me cuesta que me encuentren.') + (respuestas.sabe ? '' : ' No sé cómo va mi negocio si no estoy.')
  return enlaceWhatsApp(`Hola, Joan. Hice mis cuentas en tu página: se me van cerca de ${pesos(total.value)} al mes (${pesos(cv.value)} en ventas y ${pesos(ct.value)} en tiempo).${extra} ¿Podemos platicar?`)
})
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

      <div class="nota">
        <div class="nota__cabeza"><h3 class="nota__h3">Nota del mes</h3><span class="nota__semanas">{{ SEMANAS }} semanas</span></div>
        <div v-for="n in nota" :key="n.a" class="renglon">
          <span><strong class="renglon__a">{{ n.a }}</strong><span class="renglon__b">{{ n.b }}</span></span>
          <strong class="renglon__c">{{ n.c }}</strong>
        </div>
        <div aria-live="polite">
          <div class="total"><span class="total__label">Se te van cerca de</span><span class="total__cifra">{{ pesos(total) }}</span></div>
          <p class="consejo__titulo">{{ consejo.titulo }}</p>
          <p class="consejo__texto">{{ consejo.texto }}</p>
        </div>
        <a :href="hrefNota" target="_blank" rel="noopener" class="nota__cta" data-evento="cuentas-whatsapp">Platicar esta nota con Joan</a>
        <p class="nota__aviso">Es un estimado hecho solo con tus números, no una promesa de ahorro.</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cuentas { background: #FFB81C; }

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
  font-size: 26px;
  font-weight: 900;
  white-space: nowrap;
}

.control__rango {
  width: 100%;
  height: 44px;
  margin: 0;
  accent-color: #1D3FBB;
  cursor: pointer;
}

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
  border: 3px solid #101B4D;
  background: transparent;
  color: #101B4D;
  font-weight: 800;
  cursor: pointer;
}

.sino__btn--no { border-left: 0; }

.sino__btn--on {
  background: #101B4D;
  color: #FFFFFF;
}

.nota {
  flex: 1 1 400px;
  min-width: 0;
  box-sizing: border-box;
  padding: 32px 28px 28px;
  border-top: 14px solid #C8144F;
  background: #FFFFFF;
}

.nota__cabeza {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  padding-bottom: 14px;
  border-bottom: 3px solid #101B4D;
}

.nota__h3 {
  margin: 0;
  font-size: 30px;
  font-weight: 900;
  line-height: 1.1;
}

.nota__semanas { font-size: 16px; }

.renglon {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 0;
  border-bottom: 1px solid #A9B4D6;
}

.renglon__a {
  display: block;
  line-height: 1.3;
}

.renglon__b {
  color: #4A5685;
  font-size: 16px;
}

.renglon__c {
  font-size: 21px;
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
  color: #C8144F;
  font-size: 50px;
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

.nota__cta {
  display: block;
  padding: 15px 18px;
  background: #1D3FBB;
  color: #FFFFFF;
  font-weight: 700;
  text-align: center;
  text-decoration: none;
}

.nota__aviso {
  margin: 14px 0 0;
  color: #4A5685;
  font-size: 15px;
  line-height: 1.4;
}
</style>
