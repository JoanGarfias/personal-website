<script setup lang="ts">
// Franja de cifras grandes sin tarjetas: separadas por líneas, cuentan al entrar en pantalla.
export interface StatItem {
  key: string
  value: number
  label: string
  prefix?: string
  suffix?: string
  to?: string
}

const props = defineProps<{ items: StatItem[] }>()
</script>

<template>
  <dl class="stat-strip" :style="{ '--cols': Math.min(props.items.length, 4) }">
    <ScrollReveal v-for="(s, i) in items" :key="s.key" :delay="i * 90" class="stat-strip__item">
      <dt class="stat-strip__label">
        <NuxtLink v-if="s.to" :to="s.to" class="stat-strip__link">{{ s.label }}</NuxtLink>
        <template v-else>{{ s.label }}</template>
      </dt>
      <dd class="stat-value order-first">
        {{ s.prefix }}<CountUp :value="s.value" /><span class="stat-strip__suffix">{{ s.suffix }}</span>
      </dd>
    </ScrollReveal>
  </dl>
</template>

<style scoped>
.stat-strip {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  border-block: 1px solid var(--border-subtle);
}

.stat-strip__item {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 1.5rem 1.25rem 1.5rem 0;
}

.stat-strip__item:nth-child(2n) { border-left: 1px solid var(--border-subtle); padding-left: 1.25rem; }
.stat-strip__item:nth-child(n + 3) { border-top: 1px solid var(--border-subtle); }

@media (min-width: 900px) {
  .stat-strip { grid-template-columns: repeat(var(--cols), minmax(0, 1fr)); }
  .stat-strip__item { padding-left: 1.25rem; }
  .stat-strip__item:first-child { padding-left: 0; }
  .stat-strip__item:nth-child(n + 2) { border-left: 1px solid var(--border-subtle); }
  .stat-strip__item:nth-child(n + 3) { border-top: 0; }
}

.stat-strip__suffix { color: var(--accent-ink); }

.stat-strip__label {
  max-width: 18ch;
  color: var(--text-muted);
  font-size: 0.875rem;
  line-height: 1.4;
}

.stat-strip__link {
  text-decoration: underline;
  text-decoration-color: var(--border-strong);
  text-underline-offset: 3px;
}

.stat-strip__link:hover { color: var(--accent-ink); text-decoration-color: var(--accent); }
</style>
