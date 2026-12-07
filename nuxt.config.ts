// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  ssr: false,
  devServer: {
    host: '0.0.0.0',
    port: 3000,
  },
  modules: ['@nuxtjs/tailwindcss'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  runtimeConfig: {
    public: {
      siteUrl: '',
    },
  },
  app: {
    head: {
      title: 'Зверушки — игры для 1–4 класса',
      htmlAttrs: { lang: 'ru' },
      meta: [
        { name: 'description', content: 'Бесплатные игры для 1–4 класса: счёт, логика, английский и грузинский. Короткие тропинки без таймера. Прогресс остаётся на устройстве.' },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:title', content: 'Зверушки — игры для 1–4 класса' },
        { property: 'og:description', content: 'Бесплатные игры для 1–4 класса: счёт, логика, английский и грузинский. Короткие тропинки без таймера.' },
        { property: 'og:type', content: 'website' },
        { property: 'og:locale', content: 'ru_RU' },
        { property: 'og:site_name', content: 'Зверушки' },
        { property: 'og:image', content: '/world/clearing.jpg' },
        { property: 'og:image:alt', content: 'Енот Рики на солнечной поляне' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'theme-color', content: '#F4F1EC' },
      ],
      link: [
        { rel: 'icon', href: '/favicon.ico' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600&family=Noto+Sans+Georgian:wght@500;600&display=swap',
        },
      ],
    },
  },
  tailwindcss: {
    cssPath: '~/assets/css/main.css',
    configPath: 'tailwind.config.ts',
  },
})
