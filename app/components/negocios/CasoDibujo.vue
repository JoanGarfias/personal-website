<script setup lang="ts">
// Dibujo de cada caso del hero. Decorativo: lo que explica está en el texto y los renglones.
import type { CasoId } from '~/content/negocios'

defineProps<{ id: CasoId }>()
const barras = [45, 60, 38, 72, 88, 100]
</script>

<template>
  <div class="dibujo" :class="`dibujo--${id}`" aria-hidden="true">
    <!-- Que me encuentren: calles y un alfiler que cae en el local -->
    <svg v-if="id === 'clientes'" viewBox="0 0 440 96" preserveAspectRatio="xMidYMid slice">
      <g stroke="#FFFFFF" stroke-width="12" fill="none">
        <path d="M-10 70 L450 38" /><path d="M96 -10 L128 110" /><path d="M318 -10 L344 110" />
      </g>
      <g fill="#C4D0F2">
        <rect x="24" y="10" width="54" height="34" rx="5" /><rect x="146" y="8" width="42" height="30" rx="5" />
        <rect x="150" y="74" width="66" height="30" rx="5" /><rect x="362" y="58" width="60" height="30" rx="5" />
        <rect x="256" y="68" width="60" height="30" rx="5" />
      </g>
      <ellipse class="pin-sombra" cx="244" cy="62" rx="13" ry="4" fill="#101B4D" opacity="0.25" />
      <g class="pin">
        <path d="M244 62c-13-17-21-25-21-35a21 19 0 0 1 42 0c0 10-8 18-21 35z" fill="#C8144F" />
        <circle cx="244" cy="27" r="8" fill="#FFFFFF" />
      </g>
    </svg>

    <!-- Que no se me vayan ventas: los mensajes sueltos entran a una sola lista -->
    <svg v-else-if="id === 'ventas'" viewBox="0 0 440 96" preserveAspectRatio="xMidYMid meet">
      <g v-for="(m, i) in [{ x: 28, y: 12, c: '#C8144F' }, { x: 82, y: 50, c: '#1D3FBB' }, { x: 148, y: 18, c: '#FFB81C' }]" :key="i" class="msj" :style="{ '--i': i }">
        <path :transform="`translate(${m.x} ${m.y})`" d="M8 0h48a8 8 0 0 1 8 8v16a8 8 0 0 1-8 8H22l-10 9v-9H8a8 8 0 0 1-8-8V8a8 8 0 0 1 8-8z" :fill="m.c" />
        <g :transform="`translate(${m.x} ${m.y})`" :fill="m.c === '#FFB81C' ? '#101B4D' : '#FFFFFF'"><circle cx="20" cy="16" r="3.5" /><circle cx="32" cy="16" r="3.5" /><circle cx="44" cy="16" r="3.5" /></g>
      </g>
      <path d="M234 48h36m-11-11 11 11-11 11" fill="none" stroke="#101B4D" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
      <rect x="296" y="8" width="116" height="80" rx="10" fill="#FFFFFF" />
      <g v-for="(c, i) in ['#C8144F', '#1D3FBB', '#FFB81C']" :key="c" class="ren" :style="{ '--i': i }">
        <circle cx="314" :cy="27 + i * 21" r="6" :fill="c" /><rect x="328" :y="23 + i * 21" width="68" height="8" rx="4" fill="#A9B4D6" />
      </g>
    </svg>

    <!-- Ahorrar tiempo: el reloj da la vuelta y los sobres salen solos -->
    <svg v-else-if="id === 'tiempo'" viewBox="0 0 440 96" preserveAspectRatio="xMidYMid meet">
      <circle cx="92" cy="48" r="36" fill="#FFFFFF" stroke="#101B4D" stroke-width="6" />
      <path class="manecilla" d="M92 48V24" stroke="#C8144F" stroke-width="6" stroke-linecap="round" />
      <path d="M92 48l15 9" stroke="#101B4D" stroke-width="6" stroke-linecap="round" />
      <g v-for="i in 3" :key="i" class="sobre" :style="{ '--i': i - 1 }">
        <g :transform="`translate(${96 + i * 78} 26)`">
          <rect width="62" height="44" rx="6" :fill="['#1D3FBB', '#FFB81C', '#C8144F'][i - 1]" />
          <path d="M6 8l25 19L56 8" fill="none" :stroke="i === 2 ? '#101B4D' : '#FFFFFF'" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
        </g>
      </g>
    </svg>

    <!-- Saber cómo voy: las ventas de la semana -->
    <div v-else class="barras">
      <span v-for="(h, i) in barras" :key="i" class="barra" :style="{ '--i': i, height: `${h}%`, background: i === 5 ? 'var(--rosa)' : 'var(--azul)' }"></span>
    </div>
  </div>
</template>

<style scoped>
.dibujo {
  height: 96px;
  overflow: hidden;
  border-radius: var(--radio);
  background: #DCE4F9;
}

.dibujo svg {
  display: block;
  width: 100%;
  height: 100%;
}

.barras {
  display: flex;
  align-items: flex-end;
  gap: 8px;
  height: 100%;
  box-sizing: border-box;
  padding: 12px 16px 0;
}

.barra {
  flex: 1;
  border-radius: 6px 6px 0 0;
  transform-origin: bottom;
}

.manecilla { transform-origin: 92px 48px; }

/* Solo mientras el local está abierto (clase del padre): así se repite en cada apertura */
@media (prefers-reduced-motion: no-preference) {
  .local__dentro--vivo .pin { animation: cae 0.6s var(--sale) 0.45s backwards; }
  .local__dentro--vivo .pin-sombra { animation: aparece 0.3s 0.6s backwards; }
  .local__dentro--vivo .msj { animation: llega 0.45s var(--sale) calc(0.35s + var(--i) * 0.1s) backwards; }
  .local__dentro--vivo .ren { animation: aparece 0.3s calc(0.75s + var(--i) * 0.12s) backwards; }
  .local__dentro--vivo .manecilla { animation: vuelta 1.1s var(--persiana) 0.35s backwards; }
  .local__dentro--vivo .sobre { animation: llega 0.45s var(--sale) calc(0.5s + var(--i) * 0.15s) backwards; }
  .local__dentro--vivo .barra { animation: crece 0.6s var(--sale) calc(0.35s + var(--i) * 0.06s) backwards; }
}

@keyframes cae { from { opacity: 0; transform: translateY(-60px); } }
@keyframes aparece { from { opacity: 0; } }
@keyframes llega { from { opacity: 0; transform: translateX(-36px); } }
@keyframes vuelta { from { transform: rotate(-360deg); } }
@keyframes crece { from { transform: scaleY(0); } }
</style>
