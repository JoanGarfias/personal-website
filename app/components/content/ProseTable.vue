<!-- Tablas dentro de los posts: si no caben en móvil se desplazan dentro de su contenedor.
     Sin esto, una tabla más ancha que la pantalla ensancha toda la página y el navegador
     se aleja: el menú inferior queda más ancho y muestra las etiquetas en vez de solo iconos.
     tabindex + role: el área desplazable se puede recorrer con el teclado -->
<template>
  <div class="prose-table" role="region" aria-label="Tabla" tabindex="0">
    <table>
      <slot />
    </table>
  </div>
</template>
