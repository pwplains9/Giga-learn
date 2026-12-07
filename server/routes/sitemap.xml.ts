import { visibleGames } from '~/data/games'

const paths = ['/', '/achievements', ...visibleGames.map(game => game.href)]

export default defineEventHandler((event) => {
  const config = useRuntimeConfig()
  const origin = String(config.public.siteUrl || getRequestURL(event).origin).replace(/\/$/, '')
  const urls = paths.map(path => `  <url><loc>${origin}${path}</loc></url>`).join('\n')
  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
})
