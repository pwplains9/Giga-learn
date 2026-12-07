import { games } from '~/data/games'

export interface PageSeo {
  title: string
  description: string
}

const home: PageSeo = {
  title: 'Зверушки — игры для 1–4 класса',
  description: 'Бесплатные игры для 1–4 класса: счёт, логика, английский и грузинский. Короткие тропинки без таймера. Прогресс остаётся на устройстве.',
}

const pages: Record<string, PageSeo> = {
  '/': home,
  '/achievements': {
    title: 'Награды — Зверушки',
    description: 'Награды лесной школы: звёзды за верные ответы и пройденные тропинки.',
  },
  '/games/english': {
    title: 'Зверята по-английски — Зверушки',
    description: 'Английские слова и картинки зверей для 1–2 класса. Можно слушать произношение.',
  },
  '/games/georgian': {
    title: 'Зверята по-грузински — Зверушки',
    description: 'Грузинские слова и картинки зверей. Читай название и выбирай зверя.',
  },
}

export function seoForPath(path: string): PageSeo {
  const known = pages[path]
  if (known) return known
  const game = games.find(item => item.href === path)
  if (!game) return home
  return {
    title: `${game.title} — Зверушки`,
    description: `${game.title}: ${game.blurb} ${game.subject}, ${game.maxLevel} уровней. Игра в лесной школе Зверушки.`,
  }
}
