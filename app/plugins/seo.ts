import { games } from '~/data/games'
import { seoForPath } from '~/data/seo'

export default defineNuxtPlugin(() => {
  const route = useRoute()
  const origin = useSiteOrigin()

  useSeoMeta({
    title: () => seoForPath(route.path).title,
    description: () => seoForPath(route.path).description,
    ogTitle: () => seoForPath(route.path).title,
    ogDescription: () => seoForPath(route.path).description,
    ogType: 'website',
    ogLocale: 'ru_RU',
    ogSiteName: 'Зверушки',
    ogUrl: () => origin.value ? `${origin.value}${route.path}` : undefined,
    ogImage: () => origin.value ? `${origin.value}/world/clearing.jpg` : '/world/clearing.jpg',
    ogImageAlt: 'Енот Рики на солнечной поляне',
    twitterCard: 'summary_large_image',
    twitterTitle: () => seoForPath(route.path).title,
    twitterDescription: () => seoForPath(route.path).description,
    twitterImage: () => origin.value ? `${origin.value}/world/clearing.jpg` : '/world/clearing.jpg',
    robots: 'index, follow',
  })

  useHead({
    link: () => {
      if (!origin.value) return []
      return [{ rel: 'canonical', href: `${origin.value}${route.path}` }]
    },
    script: () => {
      const page = seoForPath(route.path)
      const url = origin.value ? `${origin.value}${route.path}` : undefined
      const game = games.find(item => item.href === route.path)
      const data = game
        ? {
            '@context': 'https://schema.org',
            '@type': 'LearningResource',
            name: game.title,
            description: page.description,
            inLanguage: 'ru',
            learningResourceType: 'game',
            educationalLevel: game.subject,
            isAccessibleForFree: true,
            url,
          }
        : route.path === '/'
          ? {
              '@context': 'https://schema.org',
              '@type': 'WebApplication',
              name: 'Зверушки',
              description: page.description,
              inLanguage: 'ru',
              applicationCategory: 'EducationalApplication',
              isAccessibleForFree: true,
              url: origin.value || undefined,
            }
          : null
      if (!data) return []
      return [{
        key: 'ld-json',
        type: 'application/ld+json',
        innerHTML: JSON.stringify(data),
      }]
    },
  })
})
