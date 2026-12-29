<script setup lang="ts">
// Sitio de proyectos (SITE_TARGET=proyectos). Para dueños de negocio que no son técnicos.
// REGLA: cero tecnologías ni jerga técnica en todo lo que se ve. Lo revisa `pnpm check:sin-tecnologia`.
// Estructura: dolor → costo de no resolverlo → cómo se ve resuelto → prueba → paso siguiente fácil.
import { ArrowDown, ArrowRight, ArrowUpRight, Check, X } from 'lucide-vue-next'
import { perfil } from '~/content/perfil'
import { businessProjects, getProject } from '~/content/projects'
import { servicios } from '~/content/servicios'

definePageMeta({ layout: 'proyectos' })

const { siteUrl, siteName, personalUrl } = useRuntimeConfig().public
const title = `${siteName} | Soluciones para tu negocio`
const description = 'Tu negocio no debería depender de libretas, mensajes perdidos y horas de trabajo manual. Te ayudo a resolverlo, desde Oaxaca y a distancia.'

useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: siteName,
      description,
      url: `${siteUrl}/`,
      image: `${siteUrl}/joan.jpeg`,
      areaServed: { '@type': 'Country', name: 'México' },
      address: { '@type': 'PostalAddress', addressLocality: perfil.ubicacion.ciudad, addressRegion: perfil.ubicacion.estado, addressCountry: 'MX' },
      founder: { '@type': 'Person', name: perfil.nombre, url: personalUrl },
      knowsLanguage: 'es'
    })
  }]
})

// Casos reales en vista de negocio (visibleEn incluye "proyectos")
const casos = businessProjects.map(p => ({ ...p, negocio: p.negocio!, titulo: p.name.split(' · ')[0] }))
const casoDe = (slug: string | null) => (slug ? getProject(slug) : null)

// Selector de servicios: uno abierto a la vez (en escritorio el detalle va a la derecha)
const activo = ref(servicios[0]!.id)

const pasos = [
  { title: 'Platicamos', text: 'Me cuentas qué te pasa y cómo trabajas hoy. Yo escucho y pregunto.' },
  { title: 'Te propongo una solución y un precio claro', text: 'Por escrito: qué voy a hacer, cuánto cuesta y para cuándo estará listo.' },
  { title: 'Construyo y te muestro avances', text: 'Ves cómo va seguido y me dices qué ajustar antes de terminar.' },
  { title: 'Lo lanzamos', text: 'Lo ponemos a funcionar en tu negocio y te enseño a usarlo.' },
  { title: 'Te acompaño después', text: 'Sigo cerca para resolver dudas y hacer ajustes cuando lo necesites.' }
]

const preguntas = [
  {
    q: '¿Cuánto cuesta?',
    a: 'Depende de lo que necesites: no cuesta lo mismo una página para que te encuentren que un sistema de pedidos con pagos y avisos a tus clientes. Después de platicar te doy un precio por escrito, antes de empezar, para que sepas exactamente qué estás pagando.'
  },
  {
    q: '¿Cuánto tarda?',
    a: 'Depende del tamaño del problema. En la primera plática te doy una fecha estimada y, mientras trabajo, te muestro avances para que veas cómo va. Cuando hace falta puedo ir rápido: el registro de un foro de 450 personas estuvo listo en 2 días.'
  },
  {
    q: '¿Necesito saber de tecnología?',
    a: 'No. Tú sabes cómo funciona tu negocio y yo me encargo de lo demás. Te explico todo con palabras claras y te enseño a usar lo que construyamos.'
  },
  {
    q: '¿Qué pasa después de la entrega?',
    a: 'No desaparezco. Te enseño a usarlo, sigo disponible para resolver dudas y platicamos desde el inicio cómo será el acompañamiento después.'
  },
  {
    q: '¿Trabajas solo con negocios de Oaxaca?',
    a: 'No. Vivo en el Istmo de Tehuantepec, pero trabajo a distancia con negocios de cualquier parte de México: platicamos por videollamada o por WhatsApp.'
  }
]
</script>

<template>
  <div class="pb-8">
    <!-- 1. Hero: el dolor y la promesa -->
    <section class="pb-16 pt-10 md:pt-16">
      <h1 class="display-title max-w-[18ch]">
        Tu negocio no debería depender de <span class="marker">libretas, mensajes perdidos y horas de trabajo manual.</span>
      </h1>
      <p class="mt-8 max-w-2xl text-lg leading-8 text-ink-body md:text-xl">
        Te ayudo a que tus clientes pidan y reserven solos, a dejar de hacer cuentas a mano y a saber cómo va tu negocio sin abrir una libreta.
      </p>
      <div class="mt-10 flex flex-wrap gap-3">
        <a href="#contacto" class="button-primary group" data-evento="hero-contacto">
          Cuéntame qué te pasa <ArrowRight class="arrow-swap h-4 w-4" aria-hidden="true" />
        </a>
        <a href="#que-necesitas" class="button-secondary group">
          Ver qué puedo hacer <ArrowDown class="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
      <ScrollReveal :delay="300" class="mt-14">
        <ChaosToOrder />
      </ScrollReveal>
    </section>

    <!-- 2. ¿Qué necesitas? -->
    <section id="que-necesitas" class="section-space pt-0" aria-labelledby="necesitas-title">
      <SectionLabel index="01" label="¿Qué necesitas?" />
      <h2 id="necesitas-title" class="section-title mt-6 max-w-[20ch]">
        Elige lo que más <span class="text-soft">se parece a tu caso.</span>
      </h2>

      <div class="picker mt-10" :style="{ '--n': servicios.length }">
        <template v-for="(s, i) in servicios" :key="s.id">
          <button
            :id="`servicio-btn-${s.id}`"
            type="button"
            class="picker__option"
            :aria-expanded="activo === s.id"
            :aria-controls="`servicio-${s.id}`"
            @click="activo = s.id"
          >
            <span class="font-meta text-xs text-accent-ink">{{ String(i + 1).padStart(2, '0') }}</span>
            <span class="picker__label"><span class="text-soft">Quiero</span> {{ s.titulo.replace('…', '') }}</span>
            <ArrowRight class="picker__arrow h-4 w-4" aria-hidden="true" />
          </button>
          <article
            v-show="activo === s.id"
            :id="`servicio-${s.id}`"
            class="picker__panel"
            role="region"
            :aria-labelledby="`servicio-btn-${s.id}`"
          >
            <p class="picker__step">
              <span class="picker__badge picker__badge--before"><X class="h-3.5 w-3.5" aria-hidden="true" /> Hoy</span>
            </p>
            <p class="picker__pain">“{{ s.dolor }}”</p>
            <span class="picker__connector" aria-hidden="true"></span>
            <p class="picker__step">
              <span class="picker__badge picker__badge--after"><Check class="h-3.5 w-3.5" aria-hidden="true" /> Resuelto</span>
            </p>
            <p class="picker__solved">{{ s.comoSeVeResuelto }}</p>
            <p class="mt-5 text-sm text-ink-muted"><span class="font-semibold text-ink-strong">Ideal para:</span> {{ s.idealPara }}</p>
            <div class="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-7">
              <NuxtLink
                :to="{ query: { servicio: s.id }, hash: '#contacto' }"
                class="button-primary group"
                :data-evento="`servicio-${s.id}`"
              >
                {{ s.cta }} <ArrowRight class="arrow-swap h-4 w-4" aria-hidden="true" />
              </NuxtLink>
              <a v-if="casoDe(s.ejemplo)" :href="`#caso-${s.ejemplo}`" class="service__example">
                Mira un caso real: {{ casoDe(s.ejemplo)!.name.split(' · ')[0] }}
              </a>
            </div>
          </article>
        </template>
      </div>

      <NuxtLink to="/diagnostico" class="diagnosis group mt-6" data-evento="diagnostico">
        <span>
          <span class="block font-display text-lg font-medium tracking-tight text-ink-strong">¿No sabes por dónde empezar?</span>
          <span class="mt-1 block text-[0.9375rem] text-ink-body">Haz el diagnóstico gratuito: unas preguntas cortas y ves qué conviene arreglar primero.</span>
        </span>
        <ArrowRight class="arrow-swap h-5 w-5 shrink-0 text-accent-ink" aria-hidden="true" />
      </NuxtLink>
    </section>

    <!-- 3. Casos reales: antes → después → resultado -->
    <section v-if="casos.length" id="casos" class="section-space pt-0" aria-labelledby="casos-title">
      <SectionLabel index="02" label="Casos reales" />
      <h2 id="casos-title" class="section-title mt-6 max-w-[20ch]">
        Así se ve <span class="text-soft">cuando se resuelve.</span>
      </h2>

      <div class="mt-10 grid gap-10">
        <ScrollReveal v-for="caso in casos" :id="`caso-${caso.slug}`" :key="caso.slug" as="article" class="case">
          <div v-if="caso.cover" class="case__media">
            <ProjectImage :image="caso.cover" sizes="(min-width: 1024px) 560px, 100vw" class="h-full w-full object-cover object-top" />
          </div>
          <div class="p-6 sm:p-8">
            <p class="font-meta text-xs uppercase tracking-[0.12em] text-ink-muted">{{ caso.negocio.cliente }}</p>
            <h3 class="mt-2 font-display text-3xl font-medium tracking-tight">{{ caso.titulo }}</h3>
            <p class="mt-3 max-w-[62ch] leading-relaxed text-ink-body">{{ caso.negocio.situacion }}</p>
            <dl class="ba mt-8">
              <div class="ba__side ba__side--before">
                <dt class="picker__badge picker__badge--before"><X class="h-3.5 w-3.5" aria-hidden="true" /> Antes</dt>
                <dd class="mt-3 leading-relaxed">{{ caso.negocio.dolor }}</dd>
              </div>
              <span class="ba__arrow" aria-hidden="true"><ArrowRight class="h-4 w-4" /></span>
              <div class="ba__side ba__side--after">
                <dt class="picker__badge picker__badge--after"><Check class="h-3.5 w-3.5" aria-hidden="true" /> Después</dt>
                <dd class="mt-3 leading-relaxed">{{ caso.negocio.cambio }}</dd>
              </div>
              <div class="case__result">
                <dt class="font-meta text-xs uppercase tracking-[0.12em] text-accent-ink">Resultado</dt>
                <dd class="mt-2 font-display text-xl font-medium leading-snug tracking-tight text-ink-strong md:text-2xl"><HighlightText :text="caso.negocio.resultado" /></dd>
              </div>
            </dl>
          </div>
        </ScrollReveal>
      </div>
    </section>

    <!-- 4. Cómo trabajamos -->
    <section id="como-trabajamos" class="section-space pt-0" aria-labelledby="como-title">
      <SectionLabel index="03" label="Cómo trabajamos" />
      <h2 id="como-title" class="section-title mt-6 max-w-[20ch]">
        Cinco pasos, <span class="text-soft">sin sorpresas.</span>
      </h2>
      <ol class="steps mt-10">
        <ScrollReveal v-for="(paso, i) in pasos" :key="paso.title" as="li" :delay="i * 110" :distance="16" class="step">
          <span class="step__number" aria-hidden="true">{{ i + 1 }}</span>
          <div class="step__body">
            <h3 class="font-display text-lg font-medium leading-snug tracking-tight">{{ paso.title }}</h3>
            <p class="mt-2 text-[0.9375rem] leading-relaxed text-ink-body">{{ paso.text }}</p>
          </div>
        </ScrollReveal>
      </ol>
    </section>

    <!-- 5. Preguntas frecuentes -->
    <section id="preguntas" class="section-space pt-0" aria-labelledby="preguntas-title">
      <SectionLabel index="04" label="Preguntas frecuentes" />
      <h2 id="preguntas-title" class="section-title mt-6">Lo que suelen preguntarme.</h2>
      <div class="mt-10 border-t border-line">
        <details v-for="p in preguntas" :key="p.q" class="faq smooth">
          <summary class="faq__q">
            {{ p.q }}
            <span class="plus" aria-hidden="true"></span>
          </summary>
          <p class="faq__a">{{ p.a }}</p>
        </details>
      </div>
    </section>

    <!-- 6. Quién está detrás -->
    <section id="quien" class="section-space pt-0" aria-labelledby="quien-title">
      <SectionLabel index="05" label="Quién está detrás" />
      <div class="who mt-8">
        <img src="/_optimized/joan-480.webp" alt="Retrato de Joan Garfias" width="160" height="160" loading="lazy" class="who__photo" />
        <div>
          <h2 id="quien-title" class="font-display text-3xl font-medium tracking-tight">Hola, soy Joan.</h2>
          <p class="mt-4 max-w-2xl text-lg leading-relaxed text-ink-body">
            Vivo en Santo Domingo Tehuantepec, Oaxaca, y estudio Ingeniería en Computación en la Universidad del Istmo.
            Me gusta entender cómo funciona un negocio por dentro y quitarle lo que hoy le roba tiempo.
            También cofundé Nexis Oaxaca, una comunidad de tecnología en el Istmo.
          </p>
          <a :href="personalUrl" class="who__link mt-5" data-evento="quien-conoce-a-joan">
            Conoce más de mí <ArrowUpRight class="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>

    <!-- 7. Paso siguiente: formulario con motivo proyecto -->
    <ScrollReveal>
      <Contact motivo="proyecto" index="06" />
    </ScrollReveal>
  </div>
</template>

<style scoped>
/* Selector de servicios: lista a la izquierda y detalle a la derecha (en móvil, el detalle bajo su opción) */
.picker {
  display: grid;
  gap: 0.5rem;
}

@media (min-width: 900px) {
  .picker {
    grid-auto-flow: row dense;
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    column-gap: 1.5rem;
    row-gap: 0.4rem;
  }
  .picker__option { grid-column: 1; }
  .picker__panel { grid-column: 2; grid-row: 1 / span var(--n); }
}

.picker__option {
  display: grid;
  grid-template-columns: 1.75rem minmax(0, 1fr) auto;
  align-items: center;
  gap: 0.75rem;
  min-height: 3.75rem;
  border: 1px solid transparent;
  border-radius: var(--radius-card);
  padding: 0.85rem 1rem;
  color: var(--text-strong);
  text-align: left;
  cursor: pointer;
  transition: background-color 250ms var(--ease-brand), border-color 250ms var(--ease-brand), box-shadow 250ms var(--ease-brand);
}

.picker__option:hover { background: var(--surface-1); }

.picker__label {
  font-family: var(--font-heading);
  font-size: 1.125rem;
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 1.3;
}

.picker__arrow {
  color: var(--text-faint);
  transition: transform 300ms var(--ease-brand), color 200ms var(--ease-brand);
}

.picker__option:hover .picker__arrow { transform: translateX(3px); }

.picker__option[aria-expanded="true"] {
  border-color: var(--border-subtle);
  background: var(--surface-1);
  box-shadow: var(--shadow-card);
}

.picker__option[aria-expanded="true"] .picker__arrow { color: var(--accent-ink); }

@media (max-width: 899px) {
  .picker__arrow { transform: rotate(90deg); }
  .picker__option[aria-expanded="true"] .picker__arrow,
  .picker__option:hover .picker__arrow { transform: rotate(90deg); }
}

.picker__panel {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-feature);
  background: var(--surface-1);
  box-shadow: var(--shadow-card);
  padding: 1.5rem;
  animation: panel-in 500ms var(--ease-brand);
}

@media (min-width: 640px) { .picker__panel { padding: 2rem; } }

@keyframes panel-in {
  from { opacity: 0; transform: translateY(10px); }
}

.picker__badge {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  border-radius: 999px;
  padding: 0.25rem 0.7rem 0.25rem 0.5rem;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.02em;
}

.picker__badge--before { background: var(--danger-soft); color: var(--danger); }
.picker__badge--after { background: var(--accent-soft); color: var(--accent-ink); }

.picker__pain {
  margin-top: 0.85rem;
  color: var(--text-muted);
  font-family: var(--font-heading);
  font-size: 1.3rem;
  font-style: italic;
  letter-spacing: -0.015em;
  line-height: 1.4;
}

/* Línea punteada que conecta "Hoy" con "Resuelto" */
.picker__connector {
  display: block;
  width: 0;
  height: 2rem;
  margin: 1rem 0 1rem 0.95rem;
  border-left: 2px dashed var(--border-strong);
}

.picker__solved {
  margin-top: 0.85rem;
  color: var(--text-strong);
  font-size: 1.0625rem;
  font-weight: 500;
  line-height: 1.6;
}

/* Entrada al diagnóstico para quien no se reconoce en la lista */
.diagnosis {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  border: 1px solid color-mix(in srgb, var(--accent) 45%, var(--border-subtle));
  border-radius: var(--radius-card);
  background: var(--surface-1);
  padding: 1.25rem;
  transition: box-shadow 250ms var(--ease-brand);
}

.diagnosis:hover { box-shadow: var(--shadow-card); }

.service__example {
  color: var(--accent-ink);
  font-size: 0.875rem;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.case {
  display: grid;
  overflow: hidden;
  scroll-margin-top: 5rem;
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-feature);
  background: var(--surface-1);
  box-shadow: var(--shadow-card);
}

.case__media {
  max-height: 22rem;
  overflow: hidden;
  border-bottom: 1px solid var(--border-subtle);
  background: var(--surface-2);
}

.case__media :deep(img) { transition: transform 1200ms var(--ease-brand); }
.case:hover .case__media :deep(img) { transform: scale(1.03); }

/* Antes → después, y el resultado abajo a todo lo ancho */
.ba {
  display: grid;
  gap: 1rem;
}

@media (min-width: 768px) {
  .ba { grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); align-items: stretch; }
  .case__result { grid-column: 1 / -1; }
}

.ba__side {
  border-radius: var(--radius-card);
  padding: 1.25rem;
}

.ba__side--before { background: var(--surface-2); color: var(--text-muted); }
.ba__side--after { border: 1px solid color-mix(in srgb, var(--accent) 40%, var(--border-subtle)); background: var(--surface-1); color: var(--text-body); }
.ba__side dt { width: fit-content; }

.ba__arrow {
  display: grid;
  width: 2.5rem;
  height: 2.5rem;
  place-self: center;
  place-items: center;
  border-radius: 999px;
  background: var(--accent);
  color: var(--on-accent);
}

@media (max-width: 767px) { .ba__arrow { transform: rotate(90deg); } }

.case__result {
  border-left: 3px solid var(--accent);
  border-radius: 0 var(--radius-card-sm) var(--radius-card-sm) 0;
  background: var(--accent-soft);
  padding: 1.1rem 1.25rem;
}

/* Pasos: una línea los une y se dibuja mientras la sección cruza la pantalla */
.steps {
  position: relative;
  display: grid;
  gap: 1.75rem;
  --step-size: 2.5rem;
}

.steps::before,
.steps::after {
  position: absolute;
  top: 0;
  bottom: 0;
  left: calc(var(--step-size) / 2 - 1px);
  width: 2px;
  background: var(--border-subtle);
  content: "";
}

.steps::after {
  background: var(--accent);
  transform: scaleY(0);
  transform-origin: top;
}

@supports (animation-timeline: view()) {
  .steps::after { animation: draw-y linear both; animation-timeline: view(); animation-range: entry 20% cover 55%; }
}

@supports not (animation-timeline: view()) {
  .steps::after { transform: none; }
}

.step {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: var(--step-size) minmax(0, 1fr);
  gap: 1rem;
}

@media (min-width: 900px) {
  .steps { grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 1.25rem; }
  .steps::before,
  .steps::after {
    top: calc(var(--step-size) / 2 - 1px);
    bottom: auto;
    /* Del centro del primer círculo al centro del último */
    left: calc(var(--step-size) / 2);
    right: calc((100% - 5rem) / 5 - var(--step-size) / 2);
    width: auto;
    height: 2px;
  }
  .steps::after { transform: scaleX(0); transform-origin: left; }
  @supports (animation-timeline: view()) {
    .steps::after { animation-name: draw-x; }
  }
  @supports not (animation-timeline: view()) {
    .steps::after { transform: none; }
  }
  .step { grid-template-columns: 1fr; }
  .step__body { margin-top: 0.75rem; }
}

.step__number {
  display: grid;
  width: var(--step-size);
  height: var(--step-size);
  place-items: center;
  border: 4px solid var(--surface-0);
  border-radius: 999px;
  background: var(--accent);
  color: var(--on-accent);
  font-weight: 700;
  transition: transform 400ms var(--ease-brand);
}

.step:hover .step__number { transform: scale(1.12) rotate(-6deg); }

@media (prefers-reduced-motion: reduce) {
  .steps::after { animation: none !important; transform: none !important; }
}

.faq { border-bottom: 1px solid var(--border-subtle); }

.faq__q {
  display: flex;
  transition: color 200ms var(--ease-brand);
  min-height: 3.5rem;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-block: 1rem;
  color: var(--text-strong);
  font-family: var(--font-heading);
  font-size: 1.25rem;
  font-weight: 500;
  list-style: none;
  cursor: pointer;
}

.faq__q::-webkit-details-marker { display: none; }
.faq__q:hover { color: var(--accent-ink); }

.faq__a {
  max-width: 48rem;
  padding-bottom: 1.25rem;
  color: var(--text-body);
  line-height: 1.75;
}

.who {
  display: grid;
  gap: 1.5rem;
}

@media (min-width: 768px) {
  .who { grid-template-columns: 10rem minmax(0, 1fr); align-items: start; }
}

.who__photo {
  width: 10rem;
  height: 10rem;
  border-radius: var(--radius-feature);
  object-fit: cover;
}

.who__link {
  display: inline-flex;
  min-height: 2.75rem;
  align-items: center;
  gap: 0.35rem;
  color: var(--text-strong);
  font-weight: 600;
  text-decoration: underline;
  text-decoration-color: var(--accent);
  text-underline-offset: 4px;
}
</style>
