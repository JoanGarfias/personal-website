<script setup lang="ts">
// Botón de WhatsApp siempre a la mano en celular. Se quita donde ya hay uno a la vista
// (hero, nota del mes y Contacto), para no tapar ni repetir.
import { MessageCircle } from 'lucide-vue-next'
import { enlaceWhatsApp } from '~/content/perfil'

const visible = ref(false)
const href = enlaceWhatsApp('Hola, Joan. Vi tu página y me gustaría platicar sobre mi negocio.')
let observer: IntersectionObserver | undefined

onMounted(() => {
  const zonas = ['#inicio', '#cuentas .caja', '#contacto'].map(z => document.querySelector(z)).filter(z => z !== null)
  const enPantalla = new Set<Element>()
  observer = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) enPantalla.add(e.target)
      else enPantalla.delete(e.target)
    }
    visible.value = enPantalla.size === 0 && window.scrollY > 200
  })
  zonas.forEach(z => observer!.observe(z))
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <a
    :href="href"
    target="_blank"
    rel="noopener"
    class="flotante"
    :class="{ 'flotante--visible': visible }"
    :inert="!visible"
    data-evento="flotante-whatsapp"
  >
    <MessageCircle :size="22" :stroke-width="2.5" aria-hidden="true" />WhatsApp
  </a>
</template>

<style scoped>
.flotante {
  position: fixed;
  right: 16px;
  bottom: calc(16px + env(safe-area-inset-bottom));
  z-index: 30;
  display: none;
  align-items: center;
  gap: 8px;
  min-height: 52px;
  padding: 0 20px;
  border: 3px solid #FFFFFF;
  border-radius: 999px;
  background: var(--azul);
  color: #FFFFFF;
  font-weight: 800;
  text-decoration: none;
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.2s, transform 0.2s var(--sale);
}

.flotante--visible {
  opacity: 1;
  transform: none;
  transition-duration: 0.3s;
}

@media (max-width: 819px) {
  .flotante { display: inline-flex; }
}

@media (prefers-reduced-motion: reduce) {
  .flotante { transform: none; transition: none; }
}
</style>
