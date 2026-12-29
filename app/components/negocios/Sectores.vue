<script setup lang="ts">
// Una calle de locales: cada giro es un local que levanta su cortina al llegar a la sección.
// Sustituye a "Trabajos hechos y probados" (Trabajos.vue queda guardado, sin usarse).
import { sectores } from '~/content/negocios'

const colores = ['var(--rosa)', 'var(--azul)', '#D98A00']
const { el, visto } = useVisto(0.2)
</script>

<template>
  <section id="sectores" class="sectores" aria-labelledby="sectores-titulo">
    <div class="n-contenedor sectores__dentro">
      <div class="sectores__cabeza">
        <h2 id="sectores-titulo" class="n-h2 sectores__h2">Sectores donde he trabajado</h2>
        <p class="sectores__intro">He ayudado a resolver problemas en estos giros, así que no empiezo de cero cuando me cuentas cómo trabajas.</p>
      </div>
      <ul ref="el" class="calle" :class="{ 'calle--abierta': visto }">
        <li v-for="(s, i) in sectores" :key="s.nombre" class="tienda" :style="{ '--i': i }">
          <p class="rotulo">{{ s.nombre }}</p>
          <NegociosToldo class="tienda__toldo" :ondas="7" :color="colores[i % colores.length]" :mueve="visto" />
          <div class="vitrina" aria-hidden="true">
            <NegociosEscena :tipo="s.escena" />
            <div class="persiana"></div>
          </div>
        </li>
        <li class="tienda tienda--tuya" :style="{ '--i': sectores.length }">
          <a href="#contacto" class="tuya" data-evento="sectores-contacto">
            <span class="rotulo rotulo--tuya">¿No ves tu giro?</span>
            <NegociosToldo class="tienda__toldo" :ondas="7" :mueve="visto" />
            <span class="vitrina">
              <span class="persiana persiana--tuya"><span class="persiana__texto">Cuéntame cómo trabajas</span></span>
            </span>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.sectores { background: var(--cielo); }

.sectores__dentro { padding: 96px 24px; }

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

.calle {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 36px 20px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.tienda {
  --toldo-alto: 30px;
  min-width: 0;
  /* Banqueta */
  border-bottom: 8px solid var(--tinta);
}

.rotulo {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 72px;
  margin: 0 8px;
  box-sizing: border-box;
  padding: 10px 12px;
  border-radius: 16px 16px 0 0;
  background: var(--tinta);
  color: #FFFFFF;
  font-size: 22px;
  font-stretch: 92%;
  font-weight: 800;
  line-height: 1.1;
  text-align: center;
  text-wrap: balance;
}

.tienda__toldo { margin-bottom: -15px; }

.vitrina {
  position: relative;
  display: block;
  height: 168px;
  margin: 0 8px;
  overflow: hidden;
  box-sizing: border-box;
  border: 8px solid var(--tinta);
  border-width: 0 8px;
  background: #FFFFFF;
}

.persiana {
  position: absolute;
  inset: 0;
  box-sizing: border-box;
  border-bottom: 8px solid var(--tinta);
  background: var(--lamina);
  transform: translateY(-100%);
}

/* El último local sigue cerrado: es el del visitante. Al pasar el cursor, la cortina empieza a subir */
.persiana--tuya {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px 12px 10px;
  transform: none;
}

.persiana__texto {
  padding: 10px 14px;
  border-radius: var(--radio);
  background: var(--mango);
  color: var(--tinta);
  font-size: 19px;
  font-weight: 800;
  line-height: 1.2;
  text-align: center;
}

.tuya {
  display: block;
  color: inherit;
  text-decoration: none;
}

.tuya .vitrina { background: var(--mango); }
.rotulo--tuya { background: var(--rosa); }

@media (prefers-reduced-motion: no-preference) {
  .persiana { transition: transform 0.8s var(--persiana) calc(var(--i) * 110ms); }
  :root.js .calle:not(.calle--abierta) .persiana { transform: none; }
  .persiana--tuya { transition: transform 0.35s var(--sale); }
  .tuya:hover .persiana--tuya,
  .tuya:focus-visible .persiana--tuya { transform: translateY(-16%); }
}

/* En celular, dos locales por renglón (con 4 u 8 no queda hueco al final) */
@media (max-width: 700px) {
  .sectores__dentro { padding: 80px 16px; }
  .calle { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

@media (max-width: 999px) {
  .calle { gap: 24px 10px; }
  .rotulo { min-height: 60px; margin: 0 5px; padding: 8px; font-size: 18px; }
  .vitrina { height: 124px; margin: 0 5px; border-width: 0 6px; }
  .persiana__texto { padding: 8px 10px; font-size: 16px; }
}
</style>
