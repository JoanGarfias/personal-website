<script setup lang="ts">
// Sustituye a "Trabajos hechos y probados" (Trabajos.vue queda guardado, sin usarse).
import { sectores } from '~/content/negocios'

const fondos = ['#E8EDFA', '#FFE3A1', '#FADCE6']
</script>

<template>
  <section id="sectores" class="n-contenedor sectores" aria-labelledby="sectores-titulo">
    <div class="sectores__cabeza">
      <h2 id="sectores-titulo" class="n-h2 sectores__h2">Sectores donde he trabajado</h2>
      <p class="sectores__intro">He ayudado a resolver problemas en estos giros, así que no empiezo de cero cuando me cuentas cómo trabajas.</p>
    </div>
    <ul class="lista">
      <li v-for="(s, i) in sectores" :key="s" class="sector" :style="{ background: fondos[i % fondos.length] }">{{ s }}</li>
      <li class="sector sector--cta">
        <a href="#contacto" class="sector__enlace" data-evento="sectores-contacto">¿No ves tu giro? Cuéntame cómo trabajas</a>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.sectores { padding: 104px 24px; }

.sectores__cabeza {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px 72px;
  margin-bottom: 48px;
}

.sectores__h2 {
  flex: 1 1 420px;
  margin: 0;
}

.sectores__intro {
  flex: 1 1 340px;
  max-width: 30em;
  margin: 0;
  font-size: 19px;
}

.lista {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 16px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.sector {
  display: flex;
  align-items: flex-end;
  min-height: 132px;
  box-sizing: border-box;
  padding: 24px;
  font-size: 28px;
  font-stretch: 88%;
  font-weight: 900;
  line-height: 1.05;
}

.sector--cta {
  padding: 0;
  background: #C8144F;
}

.sector__enlace {
  display: flex;
  align-items: flex-end;
  width: 100%;
  min-height: 132px;
  box-sizing: border-box;
  padding: 24px;
  color: #FFFFFF;
  font-size: 22px;
  font-stretch: 100%;
  font-weight: 800;
  line-height: 1.2;
  text-decoration: underline;
  text-underline-offset: 4px;
}

.sector__enlace:hover { background: #101B4D; }

/* En celular, dos columnas y tarjetas más bajas para que la lista no se haga eterna */
@media (max-width: 600px) {
  .lista {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }
  .sector,
  .sector__enlace {
    min-height: 104px;
    padding: 14px;
  }
  .sector { font-size: clamp(18px, 5.2vw, 21px); }
  .sector__enlace { font-size: clamp(15px, 4.3vw, 17px); }
}

/* Fondo rosa: el foco vuelve a blanco */
.sector__enlace:focus-visible { outline-color: #FFFFFF; outline-offset: -8px; }
</style>
