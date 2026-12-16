<script setup lang="ts">
import { ArrowUpRight, ExternalLink } from 'lucide-vue-next'
import { experiencia } from '~/content/experiencia'

const props = withDefaults(defineProps<{ level?: number }>(), { level: 3 })
const host = (url: string) => new URL(url).host
</script>

<template>
  <ol class="timeline">
    <ScrollReveal v-for="(job, i) in experiencia" :key="job.id" as="li" :delay="i * 80" class="timeline__item">
      <span class="timeline__dot" :class="{ 'is-current': !job.fin }" aria-hidden="true"></span>
      <p class="flex flex-wrap items-center gap-3 font-meta text-xs uppercase tracking-[0.12em] text-ink-muted">
        <time :datetime="job.inicio">{{ job.periodo }}</time>
        <span v-if="!job.fin" class="timeline__now"><span class="pulse-dot" aria-hidden="true"></span> Actual</span>
      </p>
      <component :is="`h${props.level}`" class="mt-2 font-display text-2xl font-medium tracking-tight">
        {{ job.puesto }} <span class="text-soft">· {{ job.organizacion }}</span>
      </component>
      <p v-if="job.descripcion" class="mt-1 text-sm text-ink-muted">{{ job.descripcion }}</p>
      <ul class="mt-4 max-w-3xl list-disc space-y-2 pl-5 leading-relaxed text-ink-body marker:text-accent-ink">
        <li v-for="logro in job.logros" :key="logro"><HighlightText :text="logro" /></li>
      </ul>
      <div v-if="job.caso || job.url" class="mt-4 flex flex-wrap gap-x-6 gap-y-2">
        <NuxtLink v-if="job.caso" :to="job.caso" class="timeline__link">
          Ver caso de estudio<span class="sr-only"> de {{ job.organizacion }}</span> <ArrowUpRight class="h-4 w-4" aria-hidden="true" />
        </NuxtLink>
        <a v-if="job.url" :href="job.url" target="_blank" rel="noopener noreferrer" class="timeline__link">
          {{ host(job.url) }} <ExternalLink class="h-4 w-4" aria-hidden="true" /><span class="sr-only">(abre en otra pestaña)</span>
        </a>
      </div>
    </ScrollReveal>
  </ol>
</template>

<style scoped>
.timeline {
  position: relative;
  display: grid;
  gap: 2.5rem;
  border-left: 1px solid var(--border-strong);
  margin-left: 0.4rem;
}

/* La línea se llena de cyan mientras la experiencia cruza la pantalla */
.timeline::before {
  position: absolute;
  top: 0;
  bottom: 0;
  left: -1px;
  width: 2px;
  background: linear-gradient(var(--accent), color-mix(in srgb, var(--accent) 30%, transparent));
  transform: scaleY(0);
  transform-origin: top;
  content: "";
}

@supports (animation-timeline: view()) {
  .timeline::before {
    animation: draw-y linear both;
    animation-timeline: view();
    animation-range: entry 30% cover 65%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .timeline::before { animation: none; transform: none; opacity: 0.6; }
}

.timeline__now {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  border-radius: 999px;
  background: var(--accent-soft);
  padding: 0.15rem 0.6rem;
  color: var(--accent-ink);
  letter-spacing: 0.08em;
}

.timeline__item {
  position: relative;
  z-index: 1;
  padding-left: 1.75rem;
}

.timeline__dot {
  position: absolute;
  top: 0.2rem;
  left: -0.4rem;
  width: 0.8rem;
  height: 0.8rem;
  border: 2px solid var(--border-strong);
  border-radius: 999px;
  background: var(--surface-0, var(--surface-1));
}

.timeline__dot.is-current {
  border-color: var(--accent);
  background: var(--accent);
  box-shadow: 0 0 0 4px var(--accent-soft);
}

.timeline__link {
  display: inline-flex;
  min-height: 2.75rem;
  align-items: center;
  gap: 0.35rem;
  color: var(--text-strong);
  font-size: 0.9375rem;
  font-weight: 600;
}

.timeline__link:hover { color: var(--accent-ink); }
</style>
