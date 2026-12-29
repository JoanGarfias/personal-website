<script setup lang="ts">
// Sitio de proyectos (SITE_TARGET=proyectos). Para dueños de negocio que no son técnicos.
// REGLA: cero tecnologías ni jerga técnica en todo lo que se ve. Lo revisa `pnpm check:sin-tecnologia`.
// Diseño "negocios": layout propio (app/layouts/negocios.vue) y secciones en app/components/negocios/.
import { perfil } from '~/content/perfil'

definePageMeta({ layout: 'negocios' })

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

// Anclas de versiones anteriores de esta página → secciones actuales, antes del primer pintado.
// (#contacto y #preguntas siguen existiendo con el mismo id)
const anclasViejas = {
  '#que-necesitas': '#inicio',
  '#casos': '#sectores',
  '#trabajos': '#sectores',
  '#caso-compufest-26': '#sectores',
  '#caso-hecho-en-casa': '#sectores',
  '#como-trabajamos': '#pasos',
  '#quien': '#contacto'
}
useHead({
  script: [{
    tagPosition: 'head',
    innerHTML: `(function(m,h){if(m[h])history.replaceState(null,'',location.pathname+location.search+m[h])})(${JSON.stringify(anclasViejas)},location.hash)`
  }]
})
</script>

<template>
  <div>
    <NegociosHero />
    <NegociosCuentas />
    <NegociosSectores />
    <NegociosPasos />
    <NegociosPreguntas />
    <NegociosContacto />
  </div>
</template>
