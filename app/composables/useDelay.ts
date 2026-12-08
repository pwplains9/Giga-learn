export function useDelay() {
  const token = ref(0)
  let timer = 0
  let readyAt = 0
  let pending: (() => void) | null = null

  function cancel() {
    token.value += 1
    pending = null
    if (import.meta.client) window.clearTimeout(timer)
  }

  function later(ms: number, action: () => void) {
    if (!import.meta.client) return
    const id = token.value
    pending = action
    readyAt = Date.now() + 350
    window.clearTimeout(timer)
    timer = window.setTimeout(() => {
      if (id !== token.value || pending !== action) return
      pending = null
      action()
    }, ms)
  }

  function flush() {
    if (!pending) return false
    if (Date.now() < readyAt) return true
    const action = pending
    pending = null
    token.value += 1
    if (import.meta.client) window.clearTimeout(timer)
    action()
    return true
  }

  onUnmounted(cancel)

  return { later, cancel, flush }
}
