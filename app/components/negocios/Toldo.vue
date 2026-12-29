<script setup lang="ts">
// Toldo de rayas con ondas. Decorativo. Al cambiar `mueve`, una ola recorre la tela.
withDefaults(defineProps<{ ondas?: number, color?: string, mueve?: boolean }>(), {
  ondas: 11,
  color: 'var(--rosa)',
  mueve: false
})
</script>

<template>
  <div class="toldo" :class="mueve ? 'toldo--a' : 'toldo--b'" aria-hidden="true">
    <span
      v-for="i in ondas"
      :key="i"
      class="onda"
      :style="{ '--i': i, background: i % 2 ? color : '#FFFFFF' }"
    ></span>
  </div>
</template>

<style scoped>
.toldo {
  position: relative;
  z-index: 2;
  display: flex;
  height: var(--toldo-alto, 44px);
}

.onda {
  flex: 1;
  /* Encimadas medio píxel: sin rendijas entre rayas */
  margin-right: -0.5px;
  border-radius: 0 0 999px 999px;
  transform-origin: top;
}

@media (prefers-reduced-motion: no-preference) {
  .onda { animation: 0.6s ease-out calc(var(--i) * 28ms) both; }
  .toldo--a .onda { animation-name: ola-a; }
  .toldo--b .onda { animation-name: ola-b; }
}

/* Dos nombres para el mismo movimiento: cambiar de nombre reinicia la animación */
@keyframes ola-a { 35% { transform: scaleY(1.2); } 70% { transform: scaleY(0.94); } }
@keyframes ola-b { 35% { transform: scaleY(1.2); } 70% { transform: scaleY(0.94); } }
</style>
