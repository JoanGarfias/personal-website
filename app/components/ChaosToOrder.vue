<script setup lang="ts">
// Hero del sitio de proyectos: notas sueltas de un negocio que se acomodan en una lista ordenada.
// Se ordena sola al entrar en pantalla; el visitante puede alternar entre "Hoy" y "Con orden".
// REGLA del sitio: cero tecnologías en el texto (pnpm check:sin-tecnologia).
import { Check } from 'lucide-vue-next'

const notes = [
  { chaos: 'Pedido de Ana: ¿2 pasteles para el sábado?', order: 'Ana · 2 pasteles · sábado 10:00', status: 'Pagado', x: '-6%', y: '10%', r: '-5deg' },
  { chaos: '¿Ya me pagó don Luis?', order: 'Don Luis · pedido de la semana', status: 'Pagado', x: '8%', y: '-18%', r: '4deg' },
  { chaos: 'Cita a las 4… ¿o era a las 5?', order: 'Cita de Mariana · 17:00', status: 'Confirmada', x: '-3%', y: '-8%', r: '3deg' },
  { chaos: 'Ventas: 340 + 120 + … (falta sumar)', order: 'Ventas de hoy · $460', status: 'Al día', x: '10%', y: '-30%', r: '-3deg' }
]

const ordered = ref(false)
const root = ref<HTMLElement | null>(null)
let observer: IntersectionObserver | null = null
let timer: ReturnType<typeof setTimeout> | undefined
let touched = false

const set = (value: boolean) => {
  touched = true
  clearTimeout(timer)
  ordered.value = value
}

onMounted(() => {
  // Sin animaciones: se muestra directo el resultado
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    ordered.value = true
    return
  }
  observer = new IntersectionObserver(([entry]) => {
    if (!entry?.isIntersecting) return
    observer?.disconnect()
    timer = setTimeout(() => { if (!touched) ordered.value = true }, 1600)
  }, { threshold: 0.5 })
  if (root.value) observer.observe(root.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  clearTimeout(timer)
})
</script>

<template>
  <figure ref="root" class="cto" :class="{ 'is-ordered': ordered }">
    <div class="cto__bar">
      <figcaption class="font-meta text-xs uppercase tracking-[0.12em] text-ink-muted">Un día cualquiera en tu negocio</figcaption>
      <div class="cto__switch" role="group" aria-label="Ver el ejemplo">
        <button type="button" :aria-pressed="!ordered" @click="set(false)">Hoy</button>
        <button type="button" :aria-pressed="ordered" @click="set(true)">Con orden</button>
        <span class="cto__thumb" aria-hidden="true"></span>
      </div>
    </div>

    <ul class="cto__list">
      <li
        v-for="(n, i) in notes"
        :key="n.order"
        class="cto__note"
        :style="{ '--x': n.x, '--y': n.y, '--r': n.r, '--i': i }"
      >
        <span class="cto__check" aria-hidden="true"><Check class="h-3.5 w-3.5" /></span>
        <span class="cto__text">
          <span class="cto__chaos" :aria-hidden="ordered">{{ n.chaos }}</span>
          <span class="cto__order" :aria-hidden="!ordered">{{ n.order }}</span>
        </span>
        <span class="cto__status" :aria-hidden="!ordered">{{ n.status }}</span>
      </li>
    </ul>
    <p class="cto__note-foot">Ejemplo ilustrativo.</p>
  </figure>
</template>

<style scoped>
.cto {
  position: relative;
  overflow: hidden;
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-feature);
  background:
    radial-gradient(circle at 1px 1px, var(--dot) 1px, transparent 0) 0 0 / 18px 18px,
    var(--surface-1);
  box-shadow: var(--shadow-card);
  padding: 1.25rem;
}

@media (min-width: 640px) { .cto { padding: 1.75rem; } }

.cto__bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

/* Interruptor de dos posiciones */
.cto__switch {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
  border: 1px solid var(--border-subtle);
  border-radius: 999px;
  background: var(--surface-2);
  padding: 0.25rem;
}

.cto__switch button {
  position: relative;
  z-index: 1;
  min-height: 2.5rem;
  border-radius: 999px;
  padding: 0.35rem 1rem;
  color: var(--text-muted);
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: color 250ms var(--ease-brand);
}

.cto__switch button[aria-pressed="true"] { color: var(--text-strong); }

.cto__thumb {
  position: absolute;
  inset: 0.25rem auto 0.25rem 0.25rem;
  width: calc(50% - 0.25rem);
  border-radius: 999px;
  background: var(--surface-1);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
  transition: transform 450ms var(--ease-brand), background-color 300ms;
}

.is-ordered .cto__thumb { background: var(--accent); transform: translateX(100%); }
.is-ordered .cto__switch button[aria-pressed="true"] { color: var(--on-accent); }

/* Notas: en desorden (papelitos inclinados) o en lista */
.cto__list {
  display: grid;
  gap: 0.6rem;
}

@media (min-width: 768px) { .cto__list { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.75rem; } }

.cto__note {
  display: grid;
  min-height: 3.75rem;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 0.75rem;
  border: 1px solid #eadfa8;
  border-radius: 6px;
  background: #fff6c9;
  padding: 0.75rem 0.9rem;
  color: #4a3f12;
  box-shadow: 0 6px 16px rgba(80, 60, 0, 0.12);
  transform: translate(var(--x), var(--y)) rotate(var(--r));
  transition:
    transform 800ms var(--ease-brand) calc(var(--i) * 110ms),
    background-color 500ms var(--ease-brand) calc(var(--i) * 110ms),
    border-color 500ms var(--ease-brand) calc(var(--i) * 110ms),
    border-radius 500ms var(--ease-brand) calc(var(--i) * 110ms),
    box-shadow 500ms var(--ease-brand) calc(var(--i) * 110ms),
    color 500ms var(--ease-brand) calc(var(--i) * 110ms);
}

.is-ordered .cto__note {
  border-color: var(--border-subtle);
  border-radius: var(--radius-card-sm);
  background: var(--surface-1);
  color: var(--text-strong);
  box-shadow: var(--shadow-card);
  transform: none;
}

.cto__check {
  display: grid;
  width: 1.5rem;
  height: 1.5rem;
  place-items: center;
  border: 1.5px dashed currentColor;
  border-radius: 999px;
  opacity: 0.45;
  transition: all 400ms var(--ease-brand) calc(var(--i) * 110ms + 300ms);
}

.cto__check svg { opacity: 0; transform: scale(0.4); transition: inherit; }

.is-ordered .cto__check { border: 0; background: var(--accent); color: var(--on-accent); opacity: 1; }
.is-ordered .cto__check svg { opacity: 1; transform: none; }

/* Las dos versiones del texto ocupan la misma celda y se cruzan */
.cto__text { display: grid; font-size: 0.9375rem; line-height: 1.35; }
.cto__text > span { grid-area: 1 / 1; transition: opacity 400ms var(--ease-brand) calc(var(--i) * 110ms + 150ms), transform 400ms var(--ease-brand) calc(var(--i) * 110ms + 150ms); }
.cto__chaos { font-style: italic; }
.cto__order { font-weight: 600; opacity: 0; transform: translateY(6px); }
.is-ordered .cto__chaos { opacity: 0; transform: translateY(-6px); }
.is-ordered .cto__order { opacity: 1; transform: none; }

.cto__status {
  border-radius: 999px;
  background: var(--accent-soft);
  padding: 0.2rem 0.6rem;
  color: var(--accent-ink);
  font-size: 0.75rem;
  font-weight: 600;
  white-space: nowrap;
  opacity: 0;
  transform: scale(0.8);
  transition: opacity 350ms var(--ease-brand) calc(var(--i) * 110ms + 450ms), transform 350ms var(--ease-brand) calc(var(--i) * 110ms + 450ms);
}

.is-ordered .cto__status { opacity: 1; transform: none; }

.cto__note-foot {
  margin-top: 1rem;
  color: var(--text-faint);
  font-size: 0.75rem;
}

:root[data-theme="dark"] .cto:not(.is-ordered) .cto__note {
  border-color: #6b5d1f;
  background: #3a3314;
  color: #f4e7a6;
}
</style>
