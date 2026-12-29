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
  border-top: 3px solid var(--tinta);
}

.pregunta { border-bottom: 1px solid var(--linea); }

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
  color: var(--rosa);
  font-size: 34px;
  font-weight: 500;
  line-height: 1;
}

.pregunta[open] .mas { transform: rotate(45deg); }
.pregunta__p > span:first-child { transition: transform 0.25s var(--sale); }

/* La respuesta se despliega donde el navegador lo permite; en los demás abre de golpe, como siempre */
@media (prefers-reduced-motion: no-preference) {
  .mas { transition: transform 0.3s var(--sale); }
  .pregunta__p:hover > span:first-child { transform: translateX(8px); }

  @supports (interpolate-size: allow-keywords) {
    .pregunta { interpolate-size: allow-keywords; }
    .pregunta::details-content {
      height: 0;
      overflow: clip;
      transition: height 0.32s var(--sale), content-visibility 0.32s allow-discrete;
    }
    .pregunta[open]::details-content { height: auto; }
  }
}

.pregunta__r {
  max-width: 38em;
  margin: 0;
  padding: 0 48px 24px 0;
}
</style>
