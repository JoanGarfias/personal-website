<script setup lang="ts">
// Capturas de app/content/projects.ts; los ids conservan los enlaces viejos #caso-<slug>
import { getProject, type ProjectImage } from '~/content/projects'

const compufest = getProject('compufest-26')!
const hechoEnCasa = getProject('hecho-en-casa')!

const capturaCompufest: ProjectImage = { ...compufest.images[0]!, alt: 'Página de CompuFest 26 con un gato de lentes usando una computadora' }
const capturaHechoEnCasa: ProjectImage = hechoEnCasa.images[0]!
</script>

<template>
  <section id="trabajos" class="n-contenedor trabajos" aria-labelledby="trabajos-titulo">
    <h2 id="trabajos-titulo" class="n-h2 trabajos__h2">Trabajos hechos y probados</h2>

    <article :id="`caso-${compufest.slug}`" class="trabajo trabajo--compufest">
      <div class="trabajo__media trabajo__media--compufest">
        <ProjectImage :image="capturaCompufest" sizes="(min-width: 1200px) 650px, 100vw" class="trabajo__img" />
      </div>
      <div class="trabajo__texto">
        <h3 class="trabajo__h3">CompuFest 26</h3>
        <p class="trabajo__dato">450 asistentes registrados en un foro de tres días.</p>
        <p class="trabajo__p">Cada persona recibió un gafete con código y en la entrada bastaba con escanearlo. Hubo cinco accesos y 699 escaneos.</p>
        <p class="trabajo__p trabajo__p--fin">Lo construí solo, en dos días.</p>
      </div>
    </article>

    <article :id="`caso-${hechoEnCasa.slug}`" class="trabajo trabajo--hc">
      <div class="trabajo__texto">
        <h3 class="trabajo__h3">Hecho en Casa</h3>
        <p class="trabajo__dato">Pedidos en línea para una repostería.</p>
        <p class="trabajo__p">Los clientes hacen su pedido desde una página propia y todo queda en un solo lugar.</p>
        <p class="trabajo__p trabajo__p--fin">Lo hicimos en equipo durante la universidad.</p>
      </div>
      <div class="trabajo__media trabajo__media--hc">
        <ProjectImage :image="capturaHechoEnCasa" sizes="(min-width: 1200px) 650px, 100vw" class="trabajo__img trabajo__img--cubre" />
      </div>
    </article>
  </section>
</template>

<style scoped>
.trabajos { padding: 104px 24px; }

.trabajos__h2 { margin: 0 0 48px; }

.trabajo {
  display: flex;
  flex-wrap: wrap;
  align-items: stretch;
}

.trabajo--compufest { background: #E8EDFA; }

.trabajo--hc {
  flex-wrap: wrap-reverse;
  margin-top: 32px;
  background: #FFE3A1;
}

.trabajo__media {
  flex: 1.3 1 480px;
  min-width: 0;
  display: flex;
}

.trabajo__media--compufest {
  align-items: center;
  background: #0C61EE;
}

.trabajo__media--hc {
  min-height: 280px;
  aspect-ratio: 16 / 8;
  background: #F5CB6B;
}

.trabajo__img {
  display: block;
  width: 100%;
  height: auto;
}

/* La portada de Hecho en Casa es casi cuadrada: llena el bloque 16:8 desde arriba */
.trabajo__img--cubre {
  height: 100%;
  object-fit: cover;
  object-position: top center;
}

.trabajo__texto {
  flex: 1 1 340px;
  min-width: 0;
  box-sizing: border-box;
  padding: 36px 32px;
}

.trabajo__h3 {
  margin: 0 0 12px;
  font-size: 32px;
  font-weight: 900;
  line-height: 1.1;
}

.trabajo__dato {
  margin: 0 0 16px;
  font-size: 21px;
  font-weight: 700;
  line-height: 1.35;
}

.trabajo__p { margin: 0 0 16px; }
.trabajo__p--fin { margin: 0; }
</style>
