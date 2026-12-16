<script setup lang="ts">
// Resalta las cifras de un texto ("30%", "450 asistentes", "2 días", "72+") para leerlo de un vistazo.
// Solo números con unidad o con %/+: así "PHP 8" o "C4" no se marcan.
const props = defineProps<{ text: string }>()

const UNIDADES = 'personas|persona|días|asistentes|miembros|eventos|charlas|talleres|sectores|escaneos|puntos de acceso|años|meses|minutos|horas'
const patron = new RegExp(`([−-]?\\d[\\d.,]*\\s?%|\\d+\\+|\\b\\d[\\d.,]*\\s(?:${UNIDADES})\\b)`, 'gu')

const parts = computed(() =>
  props.text.split(patron).map((value, i) => ({ value, num: i % 2 === 1 }))
)
</script>

<template>
  <template v-for="(p, i) in parts" :key="i"><span v-if="p.num" class="num">{{ p.value }}</span><template v-else>{{ p.value }}</template></template>
</template>
