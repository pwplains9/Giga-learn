export function useSiteOrigin() {
  const config = useRuntimeConfig()
  return computed(() => {
    const configured = String(config.public.siteUrl || '').replace(/\/$/, '')
    if (configured) return configured
    if (import.meta.client) return window.location.origin
    return ''
  })
}
