<script setup lang="ts">
// Carrusel horizontal con scroll-snap: se desliza con el dedo, la rueda o las flechas.
// Sin JS sigue siendo una fila desplazable. label: nombre accesible de la región.
import { ArrowLeft, ArrowRight } from 'lucide-vue-next'

const props = defineProps<{ label: string; tag?: string }>()

const track = ref<HTMLElement | null>(null)
const atStart = ref(true)
const atEnd = ref(false)
const progress = ref(0)

const update = () => {
  const el = track.value
  if (!el) return
  const max = el.scrollWidth - el.clientWidth
  atStart.value = el.scrollLeft <= 4
  atEnd.value = el.scrollLeft >= max - 4
  progress.value = max > 0 ? el.scrollLeft / max : 1
}

const step = (dir: 1 | -1) => {
  const el = track.value
  if (!el) return
  const item = el.firstElementChild as HTMLElement | null
  const gap = parseFloat(getComputedStyle(el).columnGap) || 16
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollBy({ left: dir * ((item?.offsetWidth ?? el.clientWidth) + gap), behavior: reduce ? 'auto' : 'smooth' })
}

let resize: ResizeObserver | null = null
onMounted(() => {
  update()
  if ('ResizeObserver' in window && track.value) {
    resize = new ResizeObserver(update)
    resize.observe(track.value)
  }
})
onBeforeUnmount(() => resize?.disconnect())
</script>

<template>
  <div class="carousel" role="region" :aria-label="props.label">
    <component :is="props.tag ?? 'ul'" ref="track" class="rail-scroll" tabindex="0" @scroll.passive="update">
      <slot />
    </component>
    <div class="carousel__controls">
      <span class="carousel__progress" aria-hidden="true"><span :style="{ transform: `scaleX(${Math.max(progress, 0.08)})` }"></span></span>
      <div class="flex gap-2">
        <button type="button" class="carousel__btn" :disabled="atStart" aria-label="Anterior" @click="step(-1)">
          <ArrowLeft class="h-4 w-4" aria-hidden="true" />
        </button>
        <button type="button" class="carousel__btn" :disabled="atEnd" aria-label="Siguiente" @click="step(1)">
          <ArrowRight class="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.rail-scroll:focus-visible { outline-offset: 4px; border-radius: var(--radius-card); }

.carousel__controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  margin-top: 0.5rem;
}

.carousel__progress {
  position: relative;
  height: 2px;
  flex: 1;
  max-width: 14rem;
  overflow: hidden;
  border-radius: 2px;
  background: var(--border-subtle);
}

.carousel__progress > span {
  position: absolute;
  inset: 0;
  background: var(--accent);
  transform-origin: left;
  transition: transform 200ms linear;
}

.carousel__btn {
  display: grid;
  width: 2.75rem;
  height: 2.75rem;
  place-items: center;
  border: 1px solid var(--border-strong);
  border-radius: 999px;
  background: var(--surface-1);
  color: var(--text-strong);
  cursor: pointer;
  transition: background-color 200ms var(--ease-brand), color 200ms var(--ease-brand), border-color 200ms var(--ease-brand), transform 200ms var(--ease-brand), opacity 200ms;
}

.carousel__btn:hover:not(:disabled) { border-color: var(--accent); background: var(--accent); color: var(--on-accent); }
.carousel__btn:active:not(:disabled) { transform: scale(0.94); }
.carousel__btn:disabled { cursor: default; opacity: 0.35; }
</style>
