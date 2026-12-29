<script setup lang="ts">
import { pasos } from '~/content/negocios'
</script>

<template>
  <section id="pasos" class="pasos" aria-labelledby="pasos-titulo">
    <div class="n-contenedor pasos__dentro">
      <h2 id="pasos-titulo" class="n-h2 pasos__h2">Sabes el precio y la fecha antes de empezar</h2>
      <ol class="lista">
        <li v-for="(p, i) in pasos" :key="p.titulo">
          <span aria-hidden="true" class="numero">{{ i + 1 }}</span>
          <h3 class="paso__h3">{{ p.titulo }}</h3>
          <p class="paso__p">{{ p.texto }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.pasos {
  background: #101B4D;
  color: #FFFFFF;
}

.pasos__dentro { padding: 96px 24px; }

.pasos__h2 {
  max-width: 14em;
  margin: 0 0 48px;
}

.lista {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 36px 24px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.numero {
  display: block;
  color: #FFB81C;
  font-size: 88px;
  font-weight: 900;
  line-height: 0.85;
}

.paso__h3 {
  margin: 18px 0 6px;
  font-size: 22px;
  font-weight: 700;
  line-height: 1.2;
}

.paso__p {
  margin: 0;
  font-size: 17px;
}
</style>
