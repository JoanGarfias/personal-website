<script setup lang="ts">
// Contacto por WhatsApp con el mensaje prellenado. No envía nada a un servidor:
// el texto solo sale si la persona abre WhatsApp. El correo se arma al hacer clic (nunca como texto).
import { MessageCircle } from 'lucide-vue-next'
import { arranques } from '~/content/negocios'
import { enlaceWhatsApp } from '~/content/perfil'
import { abrirCorreo } from '~/utils/correo'

const msg = ref('')
const quien = ref('')

// Un toque agrega la frase y otro la quita; lo que la persona escribió se conserva
const alternar = (frase: string) => {
  msg.value = msg.value.includes(frase)
    ? msg.value.replace(frase, '').replace(/ {2,}/g, ' ').trim()
    : `${msg.value.trim()} ${frase}`.trim()
}

const hrefForm = computed(() => {
  const nombre = quien.value.trim()
  const texto = msg.value.trim()
  return enlaceWhatsApp(`Hola, Joan.${nombre ? ` Soy ${nombre}.` : ''} ${texto || 'Vi tu página y me gustaría platicar sobre mi negocio.'}`)
})
</script>

<template>
  <section id="contacto" class="n-rosa contacto" aria-labelledby="contacto-titulo">
    <div class="n-contenedor contacto__dentro">
      <div class="contacto__quien">
        <h2 id="contacto-titulo" class="contacto__h2">Cuéntame qué te pasa</h2>
        <div class="presentacion">
          <!-- Recorte circular centrado en la cara, con un círculo mango plano detrás y un punto azul -->
          <div class="retrato">
            <span class="retrato__fondo" aria-hidden="true"></span>
            <span class="retrato__punto" aria-hidden="true"></span>
            <div class="retrato__marco">
              <img src="/foto_joan.jpeg" alt="Retrato de Joan Garfias" width="400" height="400" loading="lazy" decoding="async" class="retrato__img" />
            </div>
          </div>
          <div class="presentacion__texto">
            <p class="presentacion__p">Soy Joan. Vivo en Tehuantepec y estoy en el último año de Ingeniería en Computación.</p>
            <p class="presentacion__p presentacion__p--fin">Trabajas directo conmigo. Si puedo resolverlo, te digo cómo y cuánto. Si no, también te lo digo.</p>
          </div>
        </div>
      </div>

      <div class="formulario n-blanco">
        <div role="group" aria-labelledby="arranques">
          <p id="arranques" class="arranques__titulo">Empieza con un toque</p>
          <div class="arranques">
            <button
              v-for="a in arranques"
              :key="a.label"
              type="button"
              class="arranque"
              :aria-pressed="msg.includes(a.texto)"
              data-evento="contacto-arranque"
              @click="alternar(a.texto)"
            >{{ a.label }}</button>
          </div>
        </div>
        <label class="campo">¿Qué quieres resolver?<textarea v-model="msg" rows="4" placeholder="Los pedidos me llegan por mensaje y se me pierden" class="campo__control campo__control--area"></textarea></label>
        <label class="campo">Tu nombre y tu negocio<input v-model="quien" type="text" autocomplete="name" placeholder="Ana, Panadería La Espiga" class="campo__control" /></label>
        <a :href="hrefForm" target="_blank" rel="noopener" class="n-boton enviar" data-evento="contacto-whatsapp"><MessageCircle :size="22" :stroke-width="2.5" aria-hidden="true" />Abrir WhatsApp con mi mensaje</a>
        <p class="correo">¿Prefieres correo? <button type="button" class="correo__btn" data-evento="correo" @click="abrirCorreo">Escríbeme por correo</button></p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contacto {
  background: var(--rosa);
  color: #FFFFFF;
}

.contacto__dentro {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 56px 72px;
  padding: 96px 24px;
}

.contacto__quien {
  flex: 1 1 420px;
  min-width: 0;
}

.contacto__h2 {
  margin: 0 0 28px;
  font-size: clamp(44px, 6vw, 76px);
  font-stretch: 88%;
  font-weight: 900;
  line-height: 0.95;
}

.presentacion {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 24px;
}

/* Retrato: la foto cuadrada se recorta a la zona de la cara (320×320 de 400×400, sin la laptop) */
.retrato {
  position: relative;
  flex: none;
  width: 168px;
  height: 168px;
  margin: 0 16px 16px 0;
}

.retrato__fondo {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: var(--mango);
  transform: translate(16px, 16px);
}

.retrato__punto {
  position: absolute;
  top: -6px;
  left: -6px;
  z-index: 2;
  width: 34px;
  height: 34px;
  border: 4px solid var(--rosa);
  border-radius: 50%;
  background: var(--azul);
}

.retrato__marco {
  position: relative;
  z-index: 1;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border: 4px solid var(--tinta);
  border-radius: 50%;
  box-sizing: border-box;
  background: #A50E40;
}

.retrato__img {
  display: block;
  width: 125%;
  max-width: none;
  height: auto;
  margin: -1.5% 0 0 -11%;
}

.presentacion__texto {
  flex: 1 1 230px;
  min-width: 0;
}

.presentacion__p { margin: 0 0 14px; }
.presentacion__p--fin { margin: 0; }

.formulario {
  flex: 1 1 420px;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 20px;
  box-sizing: border-box;
  padding: 32px 28px;
  border-radius: var(--radio-panel);
  background: #FFFFFF;
  color: var(--tinta);
}

.campo { font-weight: 700; }

.campo__control {
  display: block;
  width: 100%;
  box-sizing: border-box;
  margin-top: 8px;
  padding: 14px;
  border: 2px solid var(--tinta);
  border-radius: var(--radio);
  background: #FFFFFF;
  color: var(--tinta);
  font-weight: 400;
}

.campo__control--area { resize: vertical; }

/* Más oscuro que el gris por defecto para llegar a 4.5:1 sobre blanco */
.campo__control::placeholder {
  color: #5C6690;
  opacity: 1;
}

.enviar {
  min-height: 62px;
  font-size: 20px;
}

.arranques__titulo {
  margin: 0 0 10px;
  font-weight: 700;
}

.arranques {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.arranque {
  min-height: 44px;
  padding: 8px 16px;
  border: 0;
  border-radius: 999px;
  background: var(--cielo);
  color: var(--tinta);
  font-size: 16px;
  font-weight: 700;
  line-height: 1.2;
  cursor: pointer;
  transition: background-color 0.2s, color 0.2s, transform 0.2s var(--sale);
}

.arranque:hover { background: #CFDAF6; }
.arranque:active { transform: scale(0.96); }
.arranque[aria-pressed="true"] { background: var(--tinta); color: #FFFFFF; }

.correo {
  margin: 0;
  font-size: 16px;
}

/* Área táctil de 44 px sin cambiar la altura de la línea */
.correo__btn {
  display: inline-block;
  margin: -10px 0;
  padding: 10px 0;
  border: 0;
  background: none;
  color: var(--azul);
  font-weight: 700;
  text-decoration: underline;
  cursor: pointer;
}

.correo__btn:hover { color: var(--tinta); }
</style>
