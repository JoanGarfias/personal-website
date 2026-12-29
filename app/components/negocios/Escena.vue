<script setup lang="ts">
// Lo que hay dentro de cada local de Sectores. Decorativo: el giro ya está escrito en el rótulo.
import type { Escena } from '~/content/negocios'

defineProps<{ tipo: Escena }>()
</script>

<template>
  <svg class="escena" viewBox="0 0 200 140" preserveAspectRatio="xMidYMax slice">
    <template v-if="tipo === 'eventos'">
      <rect width="200" height="140" fill="#FADCE6" />
      <g class="mece">
        <path d="M78 -4 L100 42 L122 -4" fill="none" stroke="#1D3FBB" stroke-width="8" />
        <rect x="66" y="42" width="68" height="86" rx="8" fill="#FFFFFF" />
        <path d="M66 50a8 8 0 0 1 8-8h52a8 8 0 0 1 8 8v14H66z" fill="#C8144F" />
        <rect x="90" y="48" width="20" height="6" rx="3" fill="#FFFFFF" />
        <circle cx="100" cy="84" r="11" fill="#FFB81C" />
        <rect x="78" y="103" width="44" height="6" rx="3" fill="#101B4D" />
        <rect x="86" y="114" width="28" height="6" rx="3" fill="#A9B4D6" />
      </g>
    </template>

    <template v-else-if="tipo === 'reposteria'">
      <rect width="200" height="140" fill="#D5DFF9" />
      <rect x="30" y="126" width="140" height="14" fill="#1D3FBB" />
      <rect x="92" y="112" width="16" height="16" fill="#FFFFFF" /><rect x="46" y="106" width="108" height="8" rx="4" fill="#FFFFFF" />
      <g class="salta">
        <rect x="56" y="70" width="88" height="36" rx="5" fill="#F48AAE" />
        <path d="M56 75a5 5 0 0 1 5-5h78a5 5 0 0 1 5 5v8a7.3 7.3 0 0 1-14.6 0 7.3 7.3 0 0 1-14.7 0 7.3 7.3 0 0 1-14.7 0 7.3 7.3 0 0 1-14.7 0 7.3 7.3 0 0 1-14.6 0 7.3 7.3 0 0 1-14.7 0z" fill="#FFFFFF" />
        <rect x="74" y="42" width="52" height="28" rx="5" fill="#C8144F" />
        <path d="M74 47a5 5 0 0 1 5-5h42a5 5 0 0 1 5 5v6a6.5 6.5 0 0 1-13 0 6.5 6.5 0 0 1-13 0 6.5 6.5 0 0 1-13 0 6.5 6.5 0 0 1-13 0z" fill="#FFB81C" />
        <circle cx="100" cy="35" r="8" fill="#C8144F" />
      </g>
    </template>

    <template v-else-if="tipo === 'hoteleria'">
      <rect width="200" height="140" fill="#1D3FBB" />
      <circle class="salta" cx="152" cy="46" r="15" fill="#FFB81C" />
      <g fill="#FFFFFF"><circle cx="118" cy="34" r="2.5" /><circle cx="60" cy="42" r="2.5" /><circle cx="90" cy="52" r="2" /></g>
      <rect x="24" y="66" width="12" height="74" rx="4" fill="#101B4D" /><rect x="168" y="94" width="10" height="46" rx="4" fill="#101B4D" />
      <rect x="32" y="102" width="140" height="24" fill="#FFFFFF" />
      <rect x="40" y="84" width="42" height="20" rx="8" fill="#FFE3A1" />
      <path d="M88 104c0-9 6-14 15-14h50c10 0 17 6 17 16v20H88z" fill="#C8144F" />
    </template>

    <template v-else-if="tipo === 'automotriz'">
      <rect width="200" height="140" fill="#FFE3A1" />
      <rect y="126" width="200" height="14" fill="#101B4D" />
      <g class="rueda-entra">
        <path d="M62 86 L80 56a8 8 0 0 1 7-4h34a10 10 0 0 1 8 4l22 30z" fill="#1D3FBB" />
        <path d="M76 84l13-22h15v22zM111 62h10l15 22h-25z" fill="#DDE4F2" />
        <path d="M30 96a12 12 0 0 1 12-12h112a18 18 0 0 1 18 18v12a5 5 0 0 1-5 5H35a5 5 0 0 1-5-5z" fill="#1D3FBB" />
        <rect x="160" y="94" width="12" height="9" rx="3" fill="#FFB81C" />
        <g fill="#101B4D"><circle cx="66" cy="117" r="15" /><circle cx="140" cy="117" r="15" /></g>
        <g fill="#FFFFFF"><circle cx="66" cy="117" r="6" /><circle cx="140" cy="117" r="6" /></g>
      </g>
    </template>

    <template v-else-if="tipo === 'construccion'">
      <rect width="200" height="140" fill="#D5DFF9" />
      <g fill="#C8144F">
        <rect x="8" y="120" width="42" height="17" rx="2" /><rect x="54" y="120" width="42" height="17" rx="2" /><rect x="100" y="120" width="42" height="17" rx="2" /><rect x="146" y="120" width="42" height="17" rx="2" />
        <rect x="31" y="99" width="42" height="17" rx="2" /><rect x="77" y="99" width="42" height="17" rx="2" /><rect x="123" y="99" width="42" height="17" rx="2" />
      </g>
      <g class="salta">
        <path d="M62 90a38 38 0 0 1 76 0z" fill="#FFB81C" />
        <path d="M91 50a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v28H91z" fill="#E09A00" />
        <rect x="52" y="88" width="96" height="10" rx="5" fill="#E09A00" />
      </g>
    </template>

    <template v-else-if="tipo === 'transporte'">
      <rect width="200" height="140" fill="#FADCE6" />
      <rect y="126" width="200" height="14" fill="#101B4D" />
      <g class="rueda-entra">
        <rect x="18" y="46" width="104" height="70" rx="5" fill="#FFB81C" />
        <rect x="18" y="74" width="104" height="12" fill="#C8144F" />
        <path d="M126 62h28a8 8 0 0 1 7 4l17 26v24h-52z" fill="#1D3FBB" />
        <path d="M136 71h15l13 20h-28z" fill="#DDE4F2" />
        <rect x="14" y="112" width="168" height="7" rx="3" fill="#101B4D" />
        <g fill="#101B4D"><circle cx="50" cy="119" r="14" /><circle cx="148" cy="119" r="14" /></g>
        <g fill="#FFFFFF"><circle cx="50" cy="119" r="5.5" /><circle cx="148" cy="119" r="5.5" /></g>
      </g>
    </template>

    <template v-else>
      <rect width="200" height="140" fill="#FFE3A1" />
      <g class="salta">
        <path d="M100 126C64 98 48 82 48 63a25 25 0 0 1 52-9 25 25 0 0 1 52 9c0 19-16 35-52 63z" fill="#C8144F" />
        <path d="M56 80h24l9-18 15 34 10-16h30" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />
      </g>
    </template>
  </svg>
</template>

<style scoped>
.escena {
  display: block;
  width: 100%;
  height: 100%;
}

.mece { transform-origin: 100px 0; }
.salta { transform-box: fill-box; transform-origin: bottom; }

@media (prefers-reduced-motion: no-preference) {
  /* Los vehículos llegan cuando su cortina ya va arriba */
  .rueda-entra { transition: transform 0.9s var(--sale) calc(var(--i) * 110ms + 350ms); }
  :root.js .calle:not(.calle--abierta) .rueda-entra { transform: translateX(-210px); }

  .tienda:hover .mece { animation: mece 0.9s ease-in-out; }
  .tienda:hover .salta { animation: salta 0.5s var(--sale); }
  .tienda:hover .rueda-entra { animation: arranca 0.6s var(--sale); }
}

@keyframes mece { 25% { transform: rotate(7deg); } 60% { transform: rotate(-5deg); } 85% { transform: rotate(2deg); } }
@keyframes salta { 30% { transform: scale(1.06, 0.9); } 60% { transform: translateY(-9px); } }
@keyframes arranca { 30% { transform: translateX(-7px); } 65% { transform: translateX(10px); } }
</style>
