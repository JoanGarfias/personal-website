<script setup lang="ts">
import { perfil } from '~/content/perfil'

const { personalUrl } = useRuntimeConfig().public
</script>

<template>
  <footer class="n-azul pie">
    <div class="n-contenedor pie__dentro">
      <span>{{ perfil.ubicacion.ciudad }}, {{ perfil.ubicacion.estado }}. También trabajo a distancia.</span>
      <a :href="personalUrl" target="_blank" rel="noopener" class="pie__enlace" data-evento="conoce-a-joan">Conoce más de Joan</a>
    </div>
  </footer>
</template>

<style scoped>
.pie {
  background: var(--azul);
  color: #FFFFFF;
}

.pie__dentro {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px 32px;
  padding: 32px 24px;
}

/* El relleno lleva el área táctil a 44 px y el margen negativo conserva la altura de la referencia */
.pie__enlace {
  margin: -9px 0;
  padding: 9px 0;
  color: #FFFFFF;
  font-weight: 700;
  text-decoration: underline;
}
</style>
