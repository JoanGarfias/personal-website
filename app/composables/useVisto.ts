// true la primera vez que el elemento entra en pantalla (y se queda en true).
// El estado inicial de cada entrada va en CSS bajo `:root.js` y prefers-reduced-motion: no-preference:
// sin JS, o con movimiento reducido, todo se ve desde el principio.
export const useVisto = (umbral = 0.25) => {
  const el = ref<HTMLElement | null>(null)
  const visto = ref(false)
  let observer: IntersectionObserver | undefined

  onMounted(() => {
    if (!el.value || !('IntersectionObserver' in window)) {
      visto.value = true
      return
    }
    observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return
      visto.value = true
      observer?.disconnect()
    }, { threshold: umbral })
    observer.observe(el.value)
  })
  onBeforeUnmount(() => observer?.disconnect())

  return { el, visto }
}
