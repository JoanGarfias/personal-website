<script setup lang="ts">
// Los cinco pasos son una escalera que sube hacia el cierre (el último, en mango).
import { pasos } from '~/content/negocios'

const { el, visto } = useVisto(0.2)
</script>

<template>
  <section id="pasos" class="n-azul pasos" aria-labelledby="pasos-titulo">
    <div class="n-contenedor pasos__dentro">
      <h2 id="pasos-titulo" class="n-h2 pasos__h2">Sabes el precio y la fecha antes de empezar</h2>
      <ol ref="el" class="escalera" :class="{ 'escalera--vista': visto }">
        <li v-for="(p, i) in pasos" :key="p.titulo" class="paso" :style="{ '--i': i }">
          <span aria-hidden="true" class="numero">{{ i + 1 }}</span>
          <div>
            <h3 class="paso__h3">{{ p.titulo }}</h3>
            <p class="paso__p">{{ p.texto }}</p>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.pasos {
  background: var(--tinta);
  color: #FFFFFF;
}

.pasos__dentro { padding: 96px 24px 0; }

.pasos__h2 {
  max-width: 10em;
  margin: 0 0 40px;
}

.escalera {
  display: grid;
  gap: 10px;
  margin: 0;
  padding: 0 0 80px;
  list-style: none;
}

.paso {
  display: grid;
  grid-template-columns: 56px 1fr;
  gap: 0 12px;
  box-sizing: border-box;
  padding: 22px 20px;
  border-radius: var(--radio-panel);
  background: var(--azul);
}

.paso:last-child {
  background: var(--mango);
  color: var(--tinta);
}

.numero {
  color: var(--mango);
  font-size: 64px;
  font-weight: 900;
  line-height: 0.85;
}

.paso:last-child .numero { color: var(--rosa); }

.paso__h3 {
  margin: 0 0 6px;
  font-size: 22px;
  font-weight: 800;
  line-height: 1.15;
}

.paso__p {
  margin: 0;
  font-size: 17px;
  line-height: 1.45;
}

@media (min-width: 1000px) {
  /* Los escalones altos suben junto al título */
  .escalera {
    grid-template-columns: repeat(5, minmax(0, 1fr));
    align-items: end;
    gap: 8px;
    margin-top: -100px;
    padding: 0;
  }

  .paso {
    display: block;
    min-height: calc(290px + var(--i) * 52px);
    padding: 26px 20px;
    border-radius: var(--radio-panel) var(--radio-panel) 0 0;
  }

  .numero {
    display: block;
    margin-bottom: 20px;
    font-size: 84px;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .paso { transition: transform 0.7s var(--sale) calc(var(--i) * 90ms), opacity 0.3s calc(var(--i) * 90ms); }
  :root.js .escalera:not(.escalera--vista) .paso { opacity: 0; transform: translateY(120px); }
}
</style>
