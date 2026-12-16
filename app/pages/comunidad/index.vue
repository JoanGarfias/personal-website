<script setup lang="ts">
import { ArrowDown, ArrowUpRight, ExternalLink, Quote } from 'lucide-vue-next'
import { communityEntries, communityIntro, communityRoles, communityWhy, nexis, talkTopics } from '~/content/community'
import { communityEventsJsonLd } from '~/composables/useCommunity'

const { siteUrl } = useRuntimeConfig().public
const description = 'Charlas, talleres y eventos de tecnología en el Istmo de Tehuantepec. Cofundador de Nexis Oaxaca y Google Student Ambassador. Invítame a tu evento.'

useSeoMeta({
  title: 'Comunidad | Joan Garfias',
  description,
  ogTitle: 'Comunidad | Joan Garfias',
  ogDescription: description,
  twitterTitle: 'Comunidad | Joan Garfias',
  twitterDescription: description
})

const { featured, talks, counters, real, timeline } = useCommunity()

// Solo las charlas/talleres reales generan datos estructurados de evento
const events = communityEventsJsonLd(real.value, siteUrl)
if (events.length) {
  useHead({ script: events.map(e => ({ type: 'application/ld+json', innerHTML: JSON.stringify(e) })) })
}

// Cada tema enlaza al encuentro donde ya lo di
const entryById = (id: string) => communityEntries.find(e => e.id === id)
const topics = talkTopics.map(t => ({ ...t, given: t.basedOn.map(entryById).filter(e => !!e) }))

// Contadores como franja de cifras ("~" si alguna audiencia es aproximada)
const stats = computed(() => counters.value
  .filter(c => c.value !== null)
  .map(c => ({ key: c.key, value: c.value ?? 0, label: c.label, prefix: c.approx ? '~' : undefined })))
</script>

<template>
  <div class="pb-8 pt-6 lg:pt-10">
    <!-- Intro -->
    <header>
      <p class="eyebrow">Comunidad</p>
      <h1 class="display-title word-reveal mt-6 max-w-[14ch]">
        <span class="word" style="--i: 0">Aprender.</span> <span class="word" style="--i: 1">Construir.</span>
        <span class="word text-accent-word" style="--i: 2">Compartir.</span>
      </h1>
      <p class="mt-8 max-w-2xl text-lg leading-8 text-ink-body">{{ communityWhy }}</p>
      <div class="mt-10 flex flex-wrap gap-3">
        <a href="#invitame" class="button-primary group" data-evento="invitame-hero">
          Invítame a tu evento <ArrowDown class="h-4 w-4" aria-hidden="true" />
        </a>
        <a href="#charlas" class="button-secondary group">Ver charlas y talleres</a>
      </div>

      <div v-if="stats.length" class="mt-14">
        <StatStrip :items="stats" />
        <p class="mt-3 text-sm text-ink-muted">Solo cuentan los eventos donde fui ponente, tallerista, moderador u organizador.</p>
      </div>

      <!-- Por qué lo hago: cita personal -->
      <ScrollReveal v-if="communityIntro" as="figure" class="why mt-16">
        <Quote class="why__mark" aria-hidden="true" />
        <blockquote class="why__text">{{ communityIntro }}</blockquote>
      </ScrollReveal>
    </header>

    <!-- Roles: lista ligera con logos, sin tarjetas -->
    <section id="roles" class="section-space" aria-labelledby="roles-title">
      <SectionLabel index="01" label="Roles" />
      <h2 id="roles-title" class="section-title mt-6">Dónde me encuentras.</h2>
      <ul class="roles mt-10">
        <ScrollReveal v-for="(role, i) in communityRoles" :key="role.id" as="li" :delay="i * 80" :distance="16">
          <component :is="role.href ? 'a' : 'div'" :href="role.href" class="role" :class="{ 'is-link group': role.href }">
            <span class="role__logo" :class="{ 'role__logo--empty': !role.logo }" aria-hidden="true">
              <img v-if="role.logo" :src="role.logo" alt="" width="28" height="28" class="h-7 w-7 object-contain" />
              <template v-else>{{ role.org.charAt(0) }}</template>
            </span>
            <span class="min-w-0">
              <span class="block font-meta text-xs uppercase tracking-[0.12em] text-ink-muted">{{ role.org }}</span>
              <span class="mt-1 block font-display text-xl font-medium tracking-tight text-ink-strong">{{ role.title }}</span>
              <span class="mt-1.5 block text-[0.9375rem] leading-relaxed text-ink-body"><HighlightText :text="role.text" /></span>
            </span>
            <span v-if="role.href" class="role__arrow" aria-hidden="true"><ArrowDown class="h-4 w-4" /></span>
          </component>
        </ScrollReveal>
      </ul>
    </section>

    <!-- Charlas y talleres: destacado + carrusel -->
    <section id="charlas" class="section-space pt-0" aria-labelledby="charlas-title">
      <SectionLabel index="02" label="Charlas y talleres" />
      <h2 id="charlas-title" class="section-title mt-6 max-w-[22ch]">
        Lo que he compartido <span class="text-soft">con la comunidad.</span>
      </h2>

      <ScrollReveal v-if="featured" class="mt-10">
        <CommunityFeatured :entry="featured" />
      </ScrollReveal>

      <div v-if="talks.length" class="mt-12">
        <div class="mb-5 flex items-baseline justify-between gap-4">
          <h3 class="font-display text-2xl font-medium tracking-tight">Más charlas y talleres</h3>
          <p class="text-sm text-ink-muted">{{ talks.length }} encuentros · desliza</p>
        </div>
        <CarouselRail label="Charlas y talleres">
          <li v-for="entry in talks" :key="entry.id" class="flex">
            <CommunityTalkCard :entry="entry" />
          </li>
        </CarouselRail>
      </div>
    </section>

    <!-- Línea de tiempo filtrable -->
    <section id="trayectoria" class="section-space pt-0" aria-labelledby="trayectoria-title">
      <SectionLabel index="03" label="Trayectoria" />
      <h2 id="trayectoria-title" class="sr-only">Trayectoria en comunidad</h2>
      <div class="mt-8">
        <CommunityTimeline :items="timeline" title-tag="h3" />
      </div>
    </section>

    <!-- Nexis Oaxaca: panel oscuro para cambiar de ritmo -->
    <section id="nexis" class="section-space pt-0" aria-labelledby="nexis-title">
      <SectionLabel index="04" label="Nexis Oaxaca" />
      <ScrollReveal class="mt-8">
        <article class="nexis band">
          <div class="nexis__media">
            <img v-if="nexis.photo" :src="nexis.photo" alt="Foto grupal de un evento de Nexis Oaxaca" loading="lazy" class="h-full w-full object-cover" />
          </div>
          <div class="flex flex-col gap-5">
            <div class="flex items-center gap-4">
              <img src="/nexis-green.svg" alt="" width="56" height="56" class="nexis__logo" />
              <div>
                <p class="font-meta text-xs uppercase tracking-[0.12em] text-[var(--band-muted)]">{{ nexis.role }}</p>
                <h2 id="nexis-title" class="mt-1 font-display text-3xl font-medium tracking-tight">{{ nexis.name }}</h2>
              </div>
            </div>
            <p class="text-lg leading-relaxed">{{ nexis.description }}</p>
            <p v-if="nexis.participation" class="leading-relaxed">{{ nexis.participation }}</p>
            <dl class="nexis__stats">
              <div>
                <dt>Miembros</dt>
                <dd class="stat-value">{{ nexis.members }}</dd>
              </div>
              <div>
                <dt>Eventos</dt>
                <dd class="stat-value">{{ nexis.events }}</dd>
              </div>
            </dl>
            <div v-if="nexis.url">
              <a :href="nexis.url" target="_blank" rel="noopener noreferrer" class="button-light group" data-evento="nexis">
                Conoce Nexis Oaxaca <ExternalLink class="h-4 w-4" aria-hidden="true" /><span class="sr-only">(abre en otra pestaña)</span>
              </a>
              <p class="mt-3 text-sm text-[var(--band-muted)]">¿Quieres hacer una alianza con Nexis? Se gestiona desde su sitio.</p>
            </div>
          </div>
        </article>
      </ScrollReveal>
    </section>

    <!-- Temas que puedo dar: acordeón -->
    <section id="temas" class="section-space pt-0" aria-labelledby="temas-title">
      <SectionLabel index="05" label="Temas" />
      <h2 id="temas-title" class="section-title mt-6 max-w-[22ch]">
        Temas que puedo dar <span class="text-soft">en tu evento.</span>
      </h2>
      <p class="mt-4 max-w-xl text-ink-body">Todos ya los he impartido. Los adapto a la audiencia y a la duración que necesites.</p>
      <div class="mt-10 border-t border-line">
        <ScrollReveal v-for="(topic, i) in topics" :key="topic.title" :delay="i * 60" :distance="12">
          <details class="topic smooth" :open="i === 0">
            <summary class="topic__summary">
              <span class="font-meta text-sm text-accent-ink">{{ String(i + 1).padStart(2, '0') }}</span>
              <span class="topic__title font-display text-xl font-medium tracking-tight text-ink-strong">{{ topic.title }}</span>
              <span class="topic__formats">
                <span v-for="f in topic.formats" :key="f" class="chip">{{ f }}</span>
              </span>
              <span class="plus" aria-hidden="true"></span>
            </summary>
            <div class="topic__body">
              <p class="leading-relaxed text-ink-body">{{ topic.text }}</p>
              <p v-if="topic.given.length" class="mt-2 text-sm text-ink-muted">
                Lo di en:
                <template v-for="(e, j) in topic.given" :key="e.id">
                  <a v-if="e.url" :href="e.url" target="_blank" rel="noopener noreferrer" class="topic__link">{{ e.event }}<span class="sr-only"> (abre en otra pestaña)</span></a>
                  <template v-else>{{ e.event }}</template><template v-if="j < topic.given.length - 1">; </template>
                </template>
              </p>
            </div>
          </details>
        </ScrollReveal>
      </div>
    </section>

    <!-- CTA: invitación con motivo evento -->
    <ScrollReveal>
      <Contact motivo="evento" section-id="invitame" index="06" />
    </ScrollReveal>

    <p class="mt-4 text-sm text-ink-muted">
      ¿Buscas talento para tu equipo?
      <NuxtLink to="/contratame" class="topic__link">Conoce mi perfil profesional <ArrowUpRight class="inline h-3.5 w-3.5" aria-hidden="true" /></NuxtLink>
    </p>
  </div>
</template>

<style scoped>
/* Cita personal */
.why {
  position: relative;
  max-width: 46rem;
  border-left: 3px solid var(--accent);
  padding: 1.75rem 0 0.5rem 1.75rem;
}

.why__mark {
  position: absolute;
  top: -0.5rem;
  left: 1.5rem;
  width: 2.5rem;
  height: 2.5rem;
  color: var(--accent);
  opacity: 0.35;
  transform: scaleX(-1);
}

.why__text {
  color: var(--text-strong);
  font-family: var(--font-heading);
  font-size: clamp(1.25rem, 2.4vw, 1.6rem);
  font-weight: 400;
  letter-spacing: -0.02em;
  line-height: 1.45;
  text-wrap: pretty;
}

/* Roles: 2 columnas separadas por líneas */
.roles {
  display: grid;
  border-top: 1px solid var(--border-subtle);
}

@media (min-width: 768px) {
  .roles { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .roles > :nth-child(2n) .role { border-left: 1px solid var(--border-subtle); }
}

.role {
  display: grid;
  height: 100%;
  grid-template-columns: 3rem minmax(0, 1fr) auto;
  align-items: start;
  gap: 1rem;
  border-bottom: 1px solid var(--border-subtle);
  padding: 1.5rem 1rem 1.5rem 0.25rem;
  transition: background-color 300ms var(--ease-brand);
}

@media (min-width: 768px) {
  .roles > :nth-child(2n) .role { padding-left: 1.5rem; }
}

.role.is-link:hover { background: var(--surface-1); }

.role__arrow {
  display: grid;
  width: 2rem;
  height: 2rem;
  place-items: center;
  border-radius: 999px;
  background: var(--surface-2);
  color: var(--text-strong);
  transition: background-color 250ms var(--ease-brand), color 250ms var(--ease-brand), transform 250ms var(--ease-brand);
}

.role.is-link:hover .role__arrow { background: var(--accent); color: var(--on-accent); transform: translateY(3px); }

/* Logos sobre blanco en ambos temas para conservar sus colores */
.role__logo {
  display: grid;
  width: 3rem;
  height: 3rem;
  place-items: center;
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-card-sm);
  background: #fff;
  transition: transform 400ms var(--ease-brand);
}

.role:hover .role__logo { transform: rotate(-6deg) scale(1.05); }

.role__logo--empty {
  background: var(--accent-soft);
  color: var(--accent-ink);
  font-family: var(--font-heading);
  font-size: 1.25rem;
  font-weight: 500;
}

/* Nexis */
.nexis {
  display: grid;
  gap: 2rem;
}

@media (min-width: 1024px) {
  .nexis { grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); align-items: center; }
}

.nexis__media {
  height: 100%;
  min-height: 14rem;
  overflow: hidden;
  border-radius: var(--radius-card);
  background: rgba(255, 255, 255, 0.06);
}

.nexis__media img { transition: transform 900ms var(--ease-brand); }
.nexis:hover .nexis__media img { transform: scale(1.04); }

/* Logo en el verde de Nexis, aclarado para el fondo oscuro */
.nexis__logo {
  width: 3.5rem;
  height: 3.5rem;
  filter: brightness(1.7);
}

.nexis__stats {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  border-block: 1px solid var(--band-line);
  padding-block: 1rem;
}

.nexis__stats > div + div { border-left: 1px solid var(--band-line); padding-left: 1.25rem; }
.nexis__stats dt { color: var(--band-muted); font-size: 0.875rem; }
.nexis__stats .stat-value { margin-top: 0.35rem; color: #fff; font-size: 2.75rem; }

/* Temas */
.topic { border-bottom: 1px solid var(--border-subtle); }

.topic__summary {
  display: grid;
  grid-template-columns: 2rem minmax(0, 1fr) auto;
  align-items: center;
  gap: 0.75rem 1rem;
  min-height: 4.5rem;
  padding-block: 1.1rem;
  transition: color 200ms var(--ease-brand);
}

.topic__summary:hover .topic__title { color: var(--accent-ink); }

.topic__formats {
  display: none;
  gap: 0.4rem;
}

@media (min-width: 640px) {
  .topic__summary { grid-template-columns: 2.5rem minmax(0, 1fr) auto auto; }
  .topic__formats { display: flex; }
}

.topic__body {
  max-width: 44rem;
  padding: 0 0 1.5rem;
}

@media (min-width: 640px) { .topic__body { padding-left: 3.5rem; } }

.topic__link {
  color: var(--text-strong);
  font-weight: 500;
  text-decoration: underline;
  text-decoration-color: var(--border-strong);
  text-underline-offset: 3px;
}

.topic__link:hover { text-decoration-color: var(--accent); }
</style>
