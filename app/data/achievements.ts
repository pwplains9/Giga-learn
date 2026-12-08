import type { PlayerState, Tone } from '~/types/player'

export interface Achievement {
  id: string
  title: string
  hint: string
  tone: Tone
  test: (state: PlayerState) => boolean
}

const allGames = ['math', 'memory', 'patterns', 'english', 'georgian', 'more', 'missing', 'letters', 'sizes', 'stroll', 'hundred', 'tens', 'parity', 'chores', 'order', 'puzzle', 'chain', 'times', 'divide', 'meadow'] as const

export const achievements: Achievement[] = [
  {
    id: 'first-step',
    title: 'Первый шаг',
    hint: 'Открой любую игру',
    tone: 'sun',
    test: state => state.played.length > 0,
  },
  {
    id: 'first-star',
    title: 'Звёздочка',
    hint: 'Дай один верный ответ',
    tone: 'sun',
    test: state => state.correctTotal >= 1,
  },
  {
    id: 'streak-5',
    title: 'Пять подряд',
    hint: 'Ответь верно 5 раз подряд',
    tone: 'coral',
    test: state => state.bestStreak >= 5,
  },
  {
    id: 'math-clear',
    title: 'Яблочный счёт',
    hint: 'Пройди уровень в счёте',
    tone: 'coral',
    test: state => state.stats.math.bestLevel >= 1,
  },
  {
    id: 'math-15',
    title: 'Считатель',
    hint: '15 верных ответов в счёте',
    tone: 'coral',
    test: state => state.stats.math.correct >= 15,
  },
  {
    id: 'memory-clear',
    title: 'Зоркий глаз',
    hint: 'Собери все пары',
    tone: 'sky',
    test: state => state.stats.memory.clears >= 1,
  },
  {
    id: 'memory-3',
    title: 'Крепкая память',
    hint: 'Собери пары 3 раза',
    tone: 'sky',
    test: state => state.stats.memory.clears >= 3,
  },
  {
    id: 'pattern-clear',
    title: 'Следопыт',
    hint: 'Пройди уровень узоров',
    tone: 'leaf',
    test: state => state.stats.patterns.bestLevel >= 1,
  },
  {
    id: 'hello',
    title: 'Hello',
    hint: 'Угадай английское слово',
    tone: 'lilac',
    test: state => state.stats.english.correct >= 1,
  },
  {
    id: 'english-10',
    title: 'English star',
    hint: '10 верных английских слов',
    tone: 'lilac',
    test: state => state.stats.english.correct >= 10,
  },
  {
    id: 'gamarjoba',
    title: 'Гамарджоба',
    hint: 'Угадай грузинское слово',
    tone: 'lilac',
    test: state => state.stats.georgian.correct >= 1,
  },
  {
    id: 'georgian-10',
    title: 'Десять слов',
    hint: '10 верных грузинских слов',
    tone: 'lilac',
    test: state => state.stats.georgian.correct >= 10,
  },
  {
    id: 'all-games',
    title: 'Исследователь',
    hint: 'Загляни во все двадцать игр',
    tone: 'leaf',
    test: state => allGames.every(game => state.played.includes(game)),
  },
  {
    id: 'more-clear',
    title: 'Где больше',
    hint: 'Пройди уровень сравнения кучек',
    tone: 'sun',
    test: state => state.stats.more.bestLevel >= 1,
  },
  {
    id: 'missing-clear',
    title: 'Пропуск в ряду',
    hint: 'Пройди уровень с пропущенным числом',
    tone: 'coral',
    test: state => state.stats.missing.bestLevel >= 1,
  },
  {
    id: 'letters-clear',
    title: 'Букварь',
    hint: 'Пройди уровень букв',
    tone: 'leaf',
    test: state => state.stats.letters.bestLevel >= 1,
  },
  {
    id: 'sizes-clear',
    title: 'Кто крупнее',
    hint: 'Пройди уровень, где сравнивают зверей',
    tone: 'sky',
    test: state => state.stats.sizes.bestLevel >= 1,
  },
  {
    id: 'stroll-clear',
    title: 'Прогулка',
    hint: 'Пройди уровень прогулки',
    tone: 'sun',
    test: state => state.stats.stroll.bestLevel >= 1,
  },
  {
    id: 'hundred-clear',
    title: 'До ста',
    hint: 'Пройди уровень до ста',
    tone: 'coral',
    test: state => state.stats.hundred.bestLevel >= 1,
  },
  {
    id: 'tens-clear',
    title: 'Десятки',
    hint: 'Пройди уровень десятков',
    tone: 'sun',
    test: state => state.stats.tens.bestLevel >= 1,
  },
  {
    id: 'parity-clear',
    title: 'Чёт и нечёт',
    hint: 'Пройди уровень чёт и нечёт',
    tone: 'leaf',
    test: state => state.stats.parity.bestLevel >= 1,
  },
  {
    id: 'chores-clear',
    title: 'Лесные дела',
    hint: 'Пройди уровень лесных дел',
    tone: 'sky',
    test: state => state.stats.chores.bestLevel >= 1,
  },
  {
    id: 'order-clear',
    title: 'Порядок',
    hint: 'Пройди уровень со скобками',
    tone: 'coral',
    test: state => state.stats.order.bestLevel >= 1,
  },
  {
    id: 'puzzle-clear',
    title: 'Смекалка',
    hint: 'Пройди задачку',
    tone: 'leaf',
    test: state => state.stats.puzzle.bestLevel >= 1,
  },
  {
    id: 'chain-clear',
    title: 'Цепочка',
    hint: 'Пройди уровень плюса и минуса',
    tone: 'sun',
    test: state => state.stats.chain.bestLevel >= 1,
  },
  {
    id: 'times-clear',
    title: 'Таблица',
    hint: 'Пройди уровень умножения',
    tone: 'coral',
    test: state => state.stats.times.bestLevel >= 1,
  },
  {
    id: 'divide-clear',
    title: 'Деление',
    hint: 'Пройди уровень деления',
    tone: 'sky',
    test: state => state.stats.divide.bestLevel >= 1,
  },
  {
    id: 'meadow-clear',
    title: 'Поляна',
    hint: 'Пройди уровень поляны задач',
    tone: 'leaf',
    test: state => state.stats.meadow.bestLevel >= 1,
  },
  {
    id: 'stars-40',
    title: 'Сорок звёзд',
    hint: 'Собери 40 звёзд',
    tone: 'sun',
    test: state => state.stars >= 40,
  },
]

export function achievementById(id: string): Achievement | undefined {
  return achievements.find(item => item.id === id)
}
