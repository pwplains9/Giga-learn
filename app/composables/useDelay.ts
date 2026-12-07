export function useDelay() {
  const token = ref(0)
  let timer = 0

  function cancel() {
    token.value += 1
    if (import.meta.client) window.clearTimeout(timer)
  }

  function later(ms: number, action: () => void) {
    if (!import.meta.client) return
    const id = token.value
    window.clearTimeout(timer)
    timer = window.setTimeout(() => {
      if (id !== token.value) return
      action()
    }, ms)
  }

  onUnmounted(cancel)

  return { later, cancel }
}
