// v-spotlight: escribe la posición del cursor en --mx/--my para el brillo de .spotlight (main.css).
// Universal para que el render en servidor conozca la directiva; los listeners solo se ponen en el cliente.
export default defineNuxtPlugin((nuxtApp) => {
  const handlers = new WeakMap<HTMLElement, (e: PointerEvent) => void>()

  nuxtApp.vueApp.directive<HTMLElement>('spotlight', {
    getSSRProps: () => ({}),
    mounted(el) {
      el.classList.add('spotlight')
      // Solo con cursor fino: en táctil no hay hover
      if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
      let frame = 0
      const onMove = (e: PointerEvent) => {
        cancelAnimationFrame(frame)
        frame = requestAnimationFrame(() => {
          const r = el.getBoundingClientRect()
          el.style.setProperty('--mx', `${e.clientX - r.left}px`)
          el.style.setProperty('--my', `${e.clientY - r.top}px`)
        })
      }
      handlers.set(el, onMove)
      el.addEventListener('pointermove', onMove, { passive: true })
    },
    beforeUnmount(el) {
      const onMove = handlers.get(el)
      if (onMove) el.removeEventListener('pointermove', onMove)
    }
  })
})
