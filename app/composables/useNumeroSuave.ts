// Sigue a un número con una transición corta. Si cambia a media animación, parte de donde iba.
export const useNumeroSuave = (fuente: () => number, ms = 380) => {
  const mostrado = ref(fuente())
  let frame = 0

  watch(fuente, (meta) => {
    cancelAnimationFrame(frame)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      mostrado.value = meta
      return
    }
    const desde = mostrado.value
    const inicio = performance.now()
    const paso = (ahora: number) => {
      const t = Math.min(1, Math.max(0, (ahora - inicio) / ms))
      mostrado.value = t < 1 ? desde + (meta - desde) * (1 - (1 - t) ** 3) : meta
      if (t < 1) frame = requestAnimationFrame(paso)
    }
    frame = requestAnimationFrame(paso)
  })
  onBeforeUnmount(() => cancelAnimationFrame(frame))

  return mostrado
}
