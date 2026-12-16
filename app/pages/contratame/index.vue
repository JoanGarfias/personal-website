<script setup lang="ts">
import { ArrowDown, ArrowUpRight, Award, BadgeCheck, CalendarCheck, CalendarDays, ExternalLink, FileDown, Flag, GraduationCap, Handshake, Mic, UsersRound } from 'lucide-vue-next'
import { cifra, metricas } from '~/content/metricas'
import { perfil } from '~/content/perfil'
import { certifications } from '~/content/stack'

const description = `${perfil.titular}. ${perfil.disponibilidad.puesto}, ${perfil.disponibilidad.modalidad.toLowerCase()}. ${perfil.disponibilidad.egreso}. Experiencia, proyectos, stack y CV.`

useSeoMeta({
  title: `Contrátame | ${perfil.nombre} · ${perfil.titular}`,
  description,
  ogTitle: `Contrátame | ${perfil.nombre}`,
  ogDescription: description,
  twitterTitle: `Contrátame | ${perfil.nombre}`,
  twitterDescription: description
})

// "Agendar conversación": enlace de agenda si existe; si no, el formulario de esta página
const agenda = perfil.agenda ?? '#contacto-empleo'

const availability = [
  { label: 'Busco', value: perfil.disponibilidad.puesto },
  { label: 'Modalidad', value: perfil.disponibilidad.modalidad },
  { label: 'Disponibilidad', value: perfil.disponibilidad.inicio }
]

// Qué aporto a un equipo: cada bloque con su evidencia
const strengths = [
  {
    title: 'He trabajado en equipos para llevar software a producción',
    text: `En Tiven desarrollo módulos de negocio de un SaaS en producción; la plataforma redujo ${metricas.tivenTiempoAdministrativo.valor}% el tiempo administrativo de los salones.`,
    stat: { prefix: metricas.tivenTiempoAdministrativo.prefijo, value: metricas.tivenTiempoAdministrativo.valor, suffix: '%', label: 'de tiempo administrativo en los salones' },
    proof: { label: 'Caso Tiven', to: '/proyectos/tiven' }
  },
  {
    title: 'Construyo rápido cuando hace falta',
    text: `Para CompuFest 26 construí, como único desarrollador y en ${metricas.compufestDiasConstruccion.valor} días, el registro y check-in que atendió a ${metricas.compufestAsistentes.valor} asistentes durante 3 días.`,
    stat: { value: metricas.compufestDiasConstruccion.valor, suffix: ' días', label: `para un registro de ${metricas.compufestAsistentes.valor} asistentes` },
    proof: { label: 'Caso CompuFest 26', to: '/proyectos/compufest-26' }
  },
  {
    title: 'Trabajo en equipos grandes',
    text: `En Civitas trabajé en un equipo ágil de ${metricas.civitasEquipo.valor} personas: diseño de base de datos y arquitectura (C4), entornos de prueba con Docker e integración continua.`,
    stat: { value: metricas.civitasEquipo.valor, suffix: ' personas', label: 'en el equipo ágil de Civitas' },
    proof: { label: 'Caso Civitas', to: '/proyectos/civitas' }
  },
  {
    title: 'Hablo con usuarios y con negocio',
    text: 'Desarrollé APIs para clientes de 4 sectores en BlueServices, rediseñé la navegación del sitio de la UNISTMO con Card Sorting y Design Thinking, y explico tecnología en charlas y talleres.',
    stat: { value: 4, suffix: ' sectores' },
    proof: { label: 'Charlas y talleres', to: '/comunidad' }
  }
]

// Habilidades blandas, cada una con su prueba
const softSkills = [
  {
    title: 'Liderazgo comunitario',
    icon: UsersRound,
    text: `Cofundé Nexis Oaxaca, una comunidad de tecnología en el Istmo con ${cifra(metricas.nexisMiembros)} miembros y ${cifra(metricas.nexisEventos)} eventos.`,
    proof: { label: 'nexisoaxaca.tech', href: perfil.enlaces.nexis }
  },
  {
    title: 'Hablar en público',
    icon: Mic,
    text: `${metricas.charlas.valor} charlas y ${metricas.talleres.valor} talleres sobre IA y desarrollo de software, entre ellos «Desarrolla software con Google Antigravity» en CompuFest 26.`,
    proof: { label: 'Ver charlas', to: '/comunidad' }
  },
  {
    title: 'Organización de eventos',
    icon: CalendarCheck,
    text: 'Organicé CompuFest 26, el segundo foro regional de Computación, y construí su sistema de registro y acceso.',
    proof: { label: 'Ver comunidad', to: '/comunidad' }
  },
  {
    title: 'Liderar un equipo',
    icon: Flag,
    text: 'Lideré a un equipo de 10 personas en Hecho en Casa, coordinado con Kanban y GitFlow.',
    proof: { label: 'Caso Hecho en Casa', to: '/proyectos/hecho-en-casa' }
  },
  {
    title: 'Comunicación con aliados',
    icon: Handshake,
    text: 'En Nexis establezco esquemas de colaboración con instituciones, empresas y otras comunidades de tecnología.',
    proof: { label: 'Ver comunidad', to: '/comunidad' }
  }
]

const education = [
  {
    title: perfil.formacion.carrera,
    org: perfil.formacion.escuela,
    meta: `${perfil.formacion.periodo} · egreso esperado en ${perfil.formacion.egreso}`,
    icon: GraduationCap
  },
  ...certifications.map(c => ({ title: c.issuer, org: 'Amazon Web Services', meta: `${c.code.replace('AWS ', '')} · 2026`, href: c.url, icon: BadgeCheck })),
  { title: 'Google Student Ambassador', org: 'Google', meta: 'Primera generación · 2026', icon: Award },
  { title: 'INROADER', org: 'INROADS México', meta: 'Programa de mentorías', to: '/blog/mentoria-inroads', icon: Handshake }
]

const titleWords = perfil.titular.split(' ')

// Índice de la página
const toc = [
  { index: '01', label: 'Qué aporto', href: '#que-aporto' },
  { index: '02', label: 'Experiencia', href: '#experiencia' },
  { index: '03', label: 'Proyectos', href: '#proyectos' },
  { index: '04', label: 'Stack', href: '#stack' },
  { index: '05', label: 'Habilidades', href: '#habilidades' },
  { index: '06', label: 'Formación', href: '#formacion' }
]
</script>

<template>
  <div class="pb-8 pt-6 lg:pt-10">
    <!-- Encabezado -->
    <header>
      <p class="eyebrow"><span class="pulse-dot" aria-hidden="true"></span> Contrátame</p>
      <h1 class="display-title word-reveal mt-6 max-w-[16ch]">
        <template v-for="(w, i) in titleWords" :key="i"><span class="word" :style="{ '--i': i }">{{ w }}<span v-if="i === titleWords.length - 1" class="text-accent-word">.</span></span>{{ i < titleWords.length - 1 ? ' ' : '' }}</template>
      </h1>

      <dl class="availability mt-10">
        <ScrollReveal v-for="(item, i) in availability" :key="item.label" :delay="200 + i * 90" :distance="12" class="availability__item">
          <dt class="font-meta text-xs uppercase tracking-[0.12em] text-ink-muted">{{ item.label }}</dt>
          <dd class="mt-1.5 font-medium text-ink-strong">{{ item.value }}</dd>
        </ScrollReveal>
      </dl>
      <p class="mt-4 max-w-[62ch] text-sm leading-6 text-ink-muted">{{ perfil.disponibilidad.nota }}</p>

      <div class="mt-10 flex flex-wrap gap-3">
        <a :href="perfil.enlaces.cv" :download="perfil.enlaces.cvNombre" class="button-primary group" data-evento="cv">
          <FileDown class="h-4 w-4" aria-hidden="true" /> Descargar CV
        </a>
        <a
          :href="agenda"
          class="button-secondary group"
          data-evento="agendar"
          v-bind="perfil.agenda ? { target: '_blank', rel: 'noopener noreferrer' } : {}"
        >
          <CalendarDays class="h-4 w-4" aria-hidden="true" /> Agendar conversación
        </a>
      </div>

      <!-- Índice: para saltar a lo que le interesa a cada quien -->
      <nav class="toc mt-12" aria-label="En esta página">
        <a v-for="link in toc" :key="link.href" :href="link.href" class="toc__link">
          <span class="font-meta text-accent-ink">{{ link.index }}</span> {{ link.label }}
          <ArrowDown class="toc__arrow h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </nav>
    </header>

    <!-- Qué aporto: bento con la cifra primero -->
    <section id="que-aporto" class="section-space" aria-labelledby="aporto-title">
      <SectionLabel index="01" label="Qué aporto" />
      <h2 id="aporto-title" class="section-title mt-6 max-w-[22ch]">
        Lo que llevo a un equipo, <span class="text-soft">con evidencia.</span>
      </h2>
      <ul class="bento mt-10">
        <ScrollReveal
          v-for="(s, i) in strengths"
          :key="s.title"
          v-spotlight
          as="li"
          :delay="i * 90"
          class="bento__item lift"
          :class="i === 0 ? 'band bento__item--hero' : 'card'"
        >
          <p class="bento__stat">
            <span class="stat-value">{{ s.stat.prefix }}<CountUp :value="s.stat.value" /><span class="bento__suffix">{{ s.stat.suffix }}</span></span>
            <span v-if="s.stat.label" class="bento__stat-label">{{ s.stat.label }}</span>
          </p>
          <!-- Antes / después de la cifra de Tiven, como barras -->
          <div v-if="i === 0" class="compare mt-8" aria-hidden="true">
            <div class="compare__row"><span>Antes</span><span class="compare__bar"><span style="--w: 100%"></span></span></div>
            <div class="compare__row"><span>Con Tiven</span><span class="compare__bar compare__bar--after"><span :style="{ '--w': `${100 - s.stat.value}%` }"></span></span></div>
          </div>
          <h3 class="mt-6 font-display text-xl font-medium leading-snug tracking-tight">{{ s.title }}</h3>
          <p class="bento__text mt-2 leading-relaxed"><HighlightText :text="s.text" /></p>
          <NuxtLink :to="s.proof.to" class="proof-link group mt-auto pt-4">
            {{ s.proof.label }} <ArrowUpRight class="arrow-swap h-4 w-4" aria-hidden="true" />
          </NuxtLink>
        </ScrollReveal>
      </ul>
    </section>

    <!-- Experiencia -->
    <section id="experiencia" class="section-space pt-0" aria-labelledby="experiencia-title">
      <SectionLabel index="02" label="Experiencia" />
      <h2 id="experiencia-title" class="section-title mb-10 mt-6">Dónde he trabajado.</h2>
      <ExperienceTimeline />
    </section>

    <!-- Proyectos (vista técnica) y stack conectado a los proyectos -->
    <ProjectGrid index="03" stack-index="04" />

    <!-- Habilidades blandas: panel oscuro con íconos para cambiar de ritmo -->
    <section id="habilidades" class="section-space" aria-labelledby="habilidades-title">
      <ScrollReveal class="band">
        <SectionLabel index="05" label="Habilidades blandas" class="band__label" />
        <h2 id="habilidades-title" class="section-title mt-6 max-w-[22ch]">
          Más allá del código, <span class="text-soft">también con pruebas.</span>
        </h2>
        <ul class="skills mt-10">
          <ScrollReveal v-for="(skill, i) in softSkills" :key="skill.title" v-spotlight as="li" :delay="i * 70" :distance="16" class="skill">
            <span class="skill__icon" aria-hidden="true"><component :is="skill.icon" class="h-5 w-5" /></span>
            <h3 class="mt-5 font-display text-lg font-medium tracking-tight">{{ skill.title }}</h3>
            <p class="mt-2 text-[0.9375rem] leading-relaxed"><HighlightText :text="skill.text" /></p>
            <a v-if="skill.proof.href" :href="skill.proof.href" target="_blank" rel="noopener noreferrer" class="skill__link mt-auto">
              {{ skill.proof.label }} <ExternalLink class="h-4 w-4" aria-hidden="true" /><span class="sr-only">(abre en otra pestaña)</span>
            </a>
            <NuxtLink v-else :to="skill.proof.to!" class="skill__link mt-auto">
              {{ skill.proof.label }} <ArrowUpRight class="h-4 w-4" aria-hidden="true" />
            </NuxtLink>
          </ScrollReveal>
          <li class="skill skill--cta">
            <p class="font-display text-lg font-medium leading-snug text-white">¿Hace falta esto en tu equipo?</p>
            <a href="#contacto-empleo" class="button-light group mt-auto self-start">
              Hablemos <ArrowDown class="h-4 w-4" aria-hidden="true" />
            </a>
          </li>
        </ul>
      </ScrollReveal>
    </section>

    <!-- Formación, certificaciones e idiomas -->
    <section id="formacion" class="section-space pt-0" aria-labelledby="formacion-title">
      <SectionLabel index="06" label="Formación" />
      <h2 id="formacion-title" class="section-title mt-6">Formación y certificaciones.</h2>
      <div class="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_16rem]">
        <ul class="grid gap-4 sm:grid-cols-2">
          <ScrollReveal v-for="(item, i) in education" :key="item.title" v-spotlight as="li" :delay="(i % 2) * 80" class="card lift flex flex-col p-6">
            <div class="flex items-center gap-3">
              <span class="edu__icon" aria-hidden="true"><component :is="item.icon" class="h-[18px] w-[18px]" /></span>
              <p class="font-meta text-xs uppercase tracking-[0.12em] text-ink-muted">{{ item.org }}</p>
            </div>
            <h3 class="mt-4 font-display text-lg font-medium leading-snug tracking-tight">{{ item.title }}</h3>
            <p class="mt-2 text-sm text-ink-body">{{ item.meta }}</p>
            <a v-if="item.href" :href="item.href" target="_blank" rel="noopener noreferrer" class="proof-link mt-auto pt-4">
              Ver credencial <ExternalLink class="h-4 w-4" aria-hidden="true" /><span class="sr-only">(abre en otra pestaña)</span>
            </a>
            <NuxtLink v-else-if="item.to" :to="item.to" class="proof-link mt-auto pt-4">
              Lo que me llevo <ArrowUpRight class="h-4 w-4" aria-hidden="true" />
            </NuxtLink>
          </ScrollReveal>
        </ul>

        <div>
          <h3 class="font-display text-xl font-medium tracking-tight">Idiomas</h3>
          <dl class="mt-4 grid gap-3">
            <div v-for="l in perfil.idiomas" :key="l.idioma" class="lang">
              <dt class="font-display text-2xl font-medium tracking-tight text-ink-strong">{{ l.idioma }}</dt>
              <dd class="mt-1 text-sm text-ink-body">{{ l.nivel }}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>

    <!-- CTA final: formulario con motivo empleo -->
    <ScrollReveal>
      <Contact motivo="empleo" section-id="contacto-empleo" index="07" />
    </ScrollReveal>
  </div>
</template>

<style scoped>
.availability {
  display: grid;
  gap: 1rem;
  border-block: 1px solid var(--border-subtle);
  padding-block: 1.25rem;
}

@media (min-width: 768px) {
  .availability { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .availability__item + .availability__item {
    border-left: 1px solid var(--border-subtle);
    padding-left: 1.25rem;
  }
}

/* Índice de la página */
.toc {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.toc__link {
  display: inline-flex;
  min-height: 2.5rem;
  align-items: center;
  gap: 0.45rem;
  border: 1px solid var(--border-subtle);
  border-radius: 999px;
  background: var(--surface-1);
  padding: 0.35rem 0.95rem;
  color: var(--text-strong);
  font-size: 0.875rem;
  font-weight: 500;
  transition: border-color 200ms var(--ease-brand), transform 200ms var(--ease-brand);
}

.toc__link:hover { border-color: var(--accent); transform: translateY(-2px); }
.toc__arrow { color: var(--text-faint); transition: transform 250ms var(--ease-brand), color 200ms; }
.toc__link:hover .toc__arrow { color: var(--accent-ink); transform: translateY(2px); }

/* Bento: la primera fortaleza ocupa dos filas, la última todo el ancho */
.bento {
  display: grid;
  gap: 1rem;
}

.bento__item {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  padding: 1.75rem;
}

@media (min-width: 768px) {
  .bento {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-areas:
      "a b"
      "a c"
      "d d";
  }
  .bento__item:nth-child(1) { grid-area: a; }
  .bento__item:nth-child(2) { grid-area: b; }
  .bento__item:nth-child(3) { grid-area: c; }
  .bento__item:nth-child(4) { grid-area: d; }
  .bento__item:nth-child(4) .bento__stat { flex-direction: row; align-items: baseline; gap: 1rem; }
}

.bento__stat {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.bento__suffix {
  margin-left: 0.1em;
  color: var(--accent-ink);
  font-size: 0.45em;
  letter-spacing: -0.02em;
}

.bento__stat-label { color: var(--text-muted); font-size: 0.875rem; }
.bento__text { color: var(--text-body); font-size: 0.9375rem; }

/* Primera tarjeta: panel oscuro con la cifra enorme */
.bento__item--hero { justify-content: flex-start; }
.bento__item--hero .stat-value { color: #fff; font-size: clamp(4rem, 11vw, 6.5rem); }
.bento__item--hero .bento__suffix { color: var(--accent); }
.bento__item--hero .bento__stat-label { color: var(--band-muted); font-size: 1rem; }
.bento__item--hero .bento__text { color: var(--band-text); font-size: 1rem; }
.bento__item--hero h3 { margin-top: auto; padding-top: 2.5rem; font-size: 1.5rem; }
.bento__item--hero .proof-link { color: #fff; margin-top: 0; }
.bento__item--hero .proof-link:hover { color: var(--accent); }

.proof-link {
  display: inline-flex;
  min-height: 2.75rem;
  align-items: center;
  gap: 0.35rem;
  color: var(--text-strong);
  font-size: 0.9375rem;
  font-weight: 600;
}

.proof-link:hover { color: var(--accent-ink); }

.compare { display: grid; gap: 0.7rem; }

.compare__row {
  display: grid;
  grid-template-columns: 5.5rem minmax(0, 1fr);
  align-items: center;
  gap: 0.75rem;
  color: var(--band-muted);
  font-family: var(--font-meta);
  font-size: 0.75rem;
}

.compare__bar {
  height: 0.6rem;
  overflow: hidden;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.06);
}

.compare__bar > span {
  display: block;
  width: var(--w);
  height: 100%;
  border-radius: inherit;
  background: rgba(255, 255, 255, 0.28);
  transform-origin: left;
  transition: transform 1200ms var(--ease-brand) 500ms;
}

.compare__bar--after > span { background: var(--accent); transition-delay: 800ms; }
.js .scroll-reveal:not(.is-visible) .compare__bar > span { transform: scaleX(0); }

/* Habilidades */
.band__label { color: #fff; }
.band__label :deep(.section-label__index) { color: var(--accent); }
.band__label :deep(.section-label__rule) { background: var(--band-line); }

.skills {
  display: grid;
  gap: 1px;
  overflow: hidden;
  border: 1px solid var(--band-line);
  border-radius: var(--radius-card);
  background: var(--band-line);
}

@media (min-width: 640px) { .skills { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1280px) { .skills { grid-template-columns: repeat(3, minmax(0, 1fr)); } }

.skill {
  display: flex;
  min-height: 15rem;
  flex-direction: column;
  background: #0b0d10;
  padding: 1.5rem;
  color: var(--band-text);
}

:root[data-theme="dark"] .skill { background: #14181e; }

.skill__icon {
  display: grid;
  width: 2.75rem;
  height: 2.75rem;
  place-items: center;
  border: 1px solid var(--band-line);
  border-radius: var(--radius-card-sm);
  background: rgba(255, 255, 255, 0.04);
  color: var(--accent);
  transition: transform 400ms var(--ease-brand), background-color 300ms var(--ease-brand), color 300ms;
}

.skill:hover .skill__icon { background: var(--accent); color: var(--on-accent); transform: rotate(-8deg) scale(1.06); }

.skill__link {
  display: inline-flex;
  min-height: 2.75rem;
  align-items: center;
  gap: 0.35rem;
  padding-top: 0.75rem;
  color: #fff;
  font-size: 0.9375rem;
  font-weight: 600;
}

.skill__link:hover { color: var(--accent); }

.skill--cta {
  justify-content: space-between;
  gap: 1.5rem;
  background: color-mix(in srgb, var(--accent) 14%, #0b0d10);
}

/* Formación */
.edu__icon {
  display: grid;
  width: 2.25rem;
  height: 2.25rem;
  place-items: center;
  border-radius: var(--radius-card-sm);
  background: var(--accent-soft);
  color: var(--accent-ink);
}

.lang {
  border-left: 2px solid var(--accent);
  padding: 0.25rem 0 0.25rem 1rem;
}
</style>
