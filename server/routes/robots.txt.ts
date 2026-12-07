export default defineEventHandler((event) => {
  const config = useRuntimeConfig()
  const origin = String(config.public.siteUrl || getRequestURL(event).origin).replace(/\/$/, '')
  setHeader(event, 'content-type', 'text/plain; charset=utf-8')
  return `User-Agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`
})
