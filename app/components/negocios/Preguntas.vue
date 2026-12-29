<script setup lang="ts">
import { preguntas } from '~/content/negocios'
</script>

<template>
  <section id="preguntas" class="n-contenedor preguntas" aria-labelledby="preguntas-titulo">
    <h2 id="preguntas-titulo" class="n-h2 preguntas__h2">Antes de que preguntes</h2>
    <div class="lista">
      <details v-for="q in preguntas" :key="q.p" class="pregunta">
        <summary class="pregunta__p">
          <span>{{ q.p }}</span>
          <span class="mas" aria-hidden="true">+</span>
        </summary>
        <p class="pregunta__r">{{ q.r }}</p>
      </details>
    </div>
  </section>
</template>

<style scoped>
.preguntas {
  display: flex;
  flex-wrap: wrap;
  gap: 40px 72px;
  padding: 104px 24px;
}

.preguntas__h2 {
  flex: 1 1 300px;
  margin: 0;
}

.lista {
  flex: 2 1 480px;
  min-width: 0;
  border-top: 3px solid #101B4D;
}

.pregunta { border-bottom: 1px solid #A9B4D6; }

.pregunta__p {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 20px 0;
  font-size: 21px;
  font-weight: 700;
  line-height: 1.3;
  list-style: none;
  cursor: pointer;
}

.pregunta__p::-webkit-details-marker { display: none; }

.mas {
  color: #C8144F;
  font-size: 34px;
  font-weight: 500;
  line-height: 1;
}

.pregunta[open] .mas { transform: rotate(45deg); }

.pregunta__r {
  max-width: 38em;
  margin: 0;
  padding: 0 48px 24px 0;
}
</style>
