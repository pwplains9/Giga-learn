import type { GameId, Tone } from '~/types/player'

export interface GameInfo {
  id: GameId
  href: string
  subject: string
  title: string
  blurb: string
  animal: string
  tone: Tone
  maxLevel: number
  hidden?: boolean
}

export const games: GameInfo[] = [
  {
    id: 'math',
    href: '/games/math',
    subject: 'Математика',
    title: 'Считаем яблоки',
    blurb: 'Сколько всего?',
    animal: 'raccoon',
    tone: 'coral',
    maxLevel: 5,
  },
  {
    id: 'memory',
    href: '/games/memory',
    subject: 'Логика',
    title: 'Найди пару',
    blurb: 'Одинаковые зверята',
    animal: 'panda',
    tone: 'sky',
    maxLevel: 4,
  },
  {
    id: 'patterns',
    href: '/games/patterns',
    subject: 'Логика',
    title: 'Что дальше?',
    blurb: 'Продолжи ряд',
    animal: 'owl',
    tone: 'leaf',
    maxLevel: 4,
  },
  {
    id: 'english',
    href: '/games/english',
    subject: 'English',
    title: 'Зверята',
    blurb: 'Слова и картинки',
    animal: 'fox',
    tone: 'lilac',
    maxLevel: 6,
  },
  {
    id: 'georgian',
    href: '/games/georgian',
    subject: 'Грузинский',
    title: 'По-грузински',
    blurb: 'Слова и картинки',
    animal: 'bear',
    tone: 'lilac',
    maxLevel: 6,
  },
  {
    id: 'more',
    href: '/games/more',
    subject: 'Математика',
    title: 'Где больше?',
    blurb: 'Сравни две кучки',
    animal: 'hedgehog',
    tone: 'sun',
    maxLevel: 3,
  },
  {
    id: 'missing',
    href: '/games/missing',
    subject: 'Математика',
    title: 'Какое число?',
    blurb: 'Вставь пропущенное',
    animal: 'frog',
    tone: 'coral',
    maxLevel: 4,
  },
  {
    id: 'letters',
    href: '/games/letters',
    subject: 'Русский',
    title: 'Первая буква',
    blurb: 'С какой буквы слово',
    animal: 'bunny',
    tone: 'leaf',
    maxLevel: 4,
  },
  {
    id: 'sizes',
    href: '/games/sizes',
    subject: 'Логика',
    title: 'Кто крупнее?',
    blurb: 'Сравни двух зверей',
    animal: 'bear',
    tone: 'sky',
    maxLevel: 3,
  },
  {
    id: 'stroll',
    href: '/games/stroll',
    subject: '1–2 класс',
    title: 'Прогулка',
    blurb: 'Истории на поляне',
    animal: 'deer',
    tone: 'sun',
    maxLevel: 6,
  },
  {
    id: 'hundred',
    href: '/games/hundred',
    subject: '2–3 класс',
    title: 'До ста',
    blurb: 'Сложение и вычитание',
    animal: 'squirrel',
    tone: 'coral',
    maxLevel: 5,
  },
  {
    id: 'tens',
    href: '/games/tens',
    subject: '2–3 класс',
    title: 'Десятки',
    blurb: 'Из чего число',
    animal: 'turtle',
    tone: 'sun',
    maxLevel: 4,
  },
  {
    id: 'parity',
    href: '/games/parity',
    subject: '2–3 класс',
    title: 'Чёт и нечёт',
    blurb: 'Последняя цифра',
    animal: 'duck',
    tone: 'leaf',
    maxLevel: 4,
  },
  {
    id: 'chores',
    href: '/games/chores',
    subject: '2–3 класс',
    title: 'Лесные дела',
    blurb: 'Часы, лента и забор',
    animal: 'mouse',
    tone: 'sky',
    maxLevel: 6,
  },
  {
    id: 'order',
    href: '/games/order',
    subject: '3–4 класс',
    title: 'Порядок',
    blurb: 'Сначала скобки и умножение',
    animal: 'cat',
    tone: 'coral',
    maxLevel: 4,
  },
  {
    id: 'puzzle',
    href: '/games/puzzle',
    subject: '3–4 класс',
    title: 'Задачка',
    blurb: 'Несколько шагов в голове',
    animal: 'dog',
    tone: 'leaf',
    maxLevel: 4,
  },
  {
    id: 'chain',
    href: '/games/chain',
    subject: '3–4 класс',
    title: 'Плюс и минус',
    blurb: 'Три и четыре действия',
    animal: 'owl',
    tone: 'sun',
    maxLevel: 4,
  },
  {
    id: 'times',
    href: '/games/times',
    subject: '3–4 класс',
    title: 'Умножение',
    blurb: 'Таблица и примеры',
    animal: 'frog',
    tone: 'coral',
    maxLevel: 4,
  },
  {
    id: 'divide',
    href: '/games/divide',
    subject: '3–4 класс',
    title: 'Деление',
    blurb: 'Раздели нацело',
    animal: 'hedgehog',
    tone: 'sky',
    maxLevel: 4,
  },
  {
    id: 'meadow',
    href: '/games/meadow',
    subject: '3–4 класс',
    title: 'Поляна задач',
    blurb: 'Доли, площадь и путь',
    animal: 'wolf',
    tone: 'leaf',
    maxLevel: 6,
  },
  {
    id: 'bubbles',
    href: '/games/bubbles',
    subject: 'Развлечение',
    title: 'Пузыри',
    hidden: true,
    blurb: 'Лопай цветные пузыри',
    animal: 'duck',
    tone: 'sky',
    maxLevel: 3,
  },
  {
    id: 'coloring',
    href: '/games/coloring',
    subject: 'Развлечение',
    title: 'Раскраска',
    hidden: true,
    blurb: 'Закрась картинку',
    animal: 'fox',
    tone: 'coral',
    maxLevel: 3,
  },
  {
    id: 'stickers',
    href: '/games/stickers',
    subject: 'Развлечение',
    title: 'Наклейки',
    hidden: true,
    blurb: 'Укрась поляну',
    animal: 'bunny',
    tone: 'sun',
    maxLevel: 3,
  },
  {
    id: 'xylophone',
    href: '/games/xylophone',
    subject: 'Развлечение',
    title: 'Ксилофон',
    hidden: true,
    blurb: 'Сыграй песенку',
    animal: 'frog',
    tone: 'lilac',
    maxLevel: 3,
  },
  {
    id: 'mosaic',
    href: '/games/mosaic',
    subject: 'Развлечение',
    title: 'Пазл',
    hidden: true,
    blurb: 'Собери поляну',
    animal: 'panda',
    tone: 'leaf',
    maxLevel: 3,
  },
  {
    id: 'maze',
    href: '/games/maze',
    subject: 'Развлечение',
    title: 'Лабиринт',
    hidden: true,
    blurb: 'Доведи Рики до цветка',
    animal: 'deer',
    tone: 'sun',
    maxLevel: 3,
  },
  {
    id: 'doodle',
    href: '/games/doodle',
    subject: 'Развлечение',
    title: 'Рисовалка',
    hidden: true,
    blurb: 'Рисуй как хочется',
    animal: 'hedgehog',
    tone: 'coral',
    maxLevel: 3,
  },
  {
    id: 'outfit',
    href: '/games/outfit',
    subject: 'Развлечение',
    title: 'Наряды',
    hidden: true,
    blurb: 'Одень Рики',
    animal: 'raccoon',
    tone: 'lilac',
    maxLevel: 3,
  },
]

export const visibleGames = games.filter(game => !game.hidden)

export const mathLevelNames = ['Сосчитай', 'Сложи', 'До десяти', 'Сколько осталось', 'До двадцати']
export const memoryLevelNames = ['3 пары', '4 пары', '6 пар', '8 пар']
export const patternLevelNames = ['Через одного', 'Парами', 'Три друга', 'Хитрый ряд']
export const englishLevelNames = ['Три слова', 'Новые звери', 'Больше слов', 'Все зверята', 'Новые друзья', 'Вся поляна']
export const georgianLevelNames = ['Три слова', 'Новые звери', 'Больше слов', 'Все зверята', 'Новые друзья', 'Вся поляна']
export const moreLevelNames = ['Большая разница', 'Маленькая разница', 'Почти поровну']
export const missingLevelNames = ['По порядку', 'Подальше', 'Обратно', 'Через одно']
export const letterLevelNames = ['Две буквы', 'Три буквы', 'Новые буквы', 'Все зверята']
export const sizeLevelNames = ['Совсем разные', 'Похожий рост', 'Кто выше']
export const strollLevelNames = ['Камешки', 'Две корзины', 'Угощение', 'Цветы', 'Покупка', 'Утро']
export const hundredLevelNames = ['До двадцати', 'Вычитаем', 'С переходом', 'С заёмом', 'Вперемешку']
export const tensLevelNames = ['Только десятки', 'И единицы', 'Сколько десятков', 'Какое больше']
export const parityLevelNames = ['До десяти', 'До тридцати', 'До ста', 'Сумма']
export const choresLevelNames = ['Который час', 'Лента', 'Рубли', 'Корзина', 'Поровну', 'Клумба']
export const orderLevelNames = ['Сначала умножь', 'Плюс после', 'Скобки', 'Два умножения']
export const puzzleLevelNames = ['Два шага', 'В несколько раз', 'Задумай число', 'Кто отдал']
export const chainLevelNames = ['Три шага', 'Крупнее', 'Четыре шага', 'Длинная цепочка']
export const timesLevelNames = ['До пяти', 'Вся таблица', 'Двузначные', 'Три множителя']
export const divideLevelNames = ['До пяти', 'Вся таблица', 'Десятки', 'Крупные']
export const meadowLevelNames = ['Половина', 'Минуты', 'Площадь', 'Ограда', 'Доля пирога', 'Дорога']
export const bubbleLevelNames = ['Лёгкие', 'Больше', 'Рой']
export const coloringLevelNames = ['Цветок', 'Рики', 'Бабочка']
export const stickerLevelNames = ['Поляна', 'Друзья', 'Праздник']
export const xylophoneLevelNames = ['Короткая', 'Песенка', 'Длинная']
export const mosaicLevelNames = ['Четыре', 'Шесть', 'Девять']
export const mazeLevelNames = ['Тропинка', 'Поворот', 'Заросли']
export const doodleLevelNames = ['День', 'Трава', 'Небо']
export const outfitLevelNames = ['Шапки', 'Очки', 'Праздник']

export function levelLabel(bestLevel: number, maxLevel: number): string {
  if (bestLevel <= 0) return 'Уровень 1'
  if (bestLevel >= maxLevel) return 'Все уровни'
  return `Уровень ${bestLevel + 1}`
}
