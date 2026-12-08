import { randInt, shuffle } from '~/utils/random'

export interface SceneQuestion {
  prompt: string
  hint: string
  display: string
  answer: number
  options: number[]
}

function noun(count: number, one: string, few: string, many: string): string {
  const tail = Math.abs(count) % 10
  const hundred = Math.abs(count) % 100
  if (tail === 1 && hundred !== 11) return `${count} ${one}`
  if (tail >= 2 && tail <= 4 && (hundred < 12 || hundred > 14)) return `${count} ${few}`
  return `${count} ${many}`
}

function trio(answer: number, trap: number): number[] {
  const options = new Set<number>([answer])
  if (trap > 0 && trap !== answer) options.add(trap)
  for (const next of [answer + 1, answer - 1, answer + 2, answer - 2, trap + 1]) {
    if (next > 0 && !options.has(next)) options.add(next)
    if (options.size === 3) break
  }
  return shuffle([...options])
}

function roundOf(make: (level: number) => SceneQuestion, level: number, size: number): SceneQuestion[] {
  const used = new Set<string>()
  const round: SceneQuestion[] = []
  let guard = 0
  while (round.length < size && guard < 40) {
    guard += 1
    const question = make(level)
    if (used.has(question.display)) continue
    used.add(question.display)
    round.push(question)
  }
  while (round.length < size) round.push(make(level))
  return round
}

function oneStroll(level: number): SceneQuestion {
  if (level <= 1) {
    const found = randInt(1, 6)
    const extra = randInt(1, Math.min(4, 10 - found))
    const answer = found + extra
    return {
      prompt: `Рики нашёл ${noun(found, 'камешек', 'камешка', 'камешков')} и ещё ${noun(extra, 'камешек', 'камешка', 'камешков')}. Сколько стало?`,
      hint: 'Сложи оба числа',
      display: `${found} + ${extra}`,
      answer,
      options: trio(answer, found),
    }
  }
  if (level === 2) {
    const left = randInt(1, 5)
    const right = randInt(1, 10 - left)
    const answer = left + right
    return {
      prompt: `В одной корзине ${noun(left, 'яблоко', 'яблока', 'яблок')}, в другой ${noun(right, 'яблоко', 'яблока', 'яблок')}. Сколько вместе?`,
      hint: 'Сложи яблоки из обеих корзин',
      display: `${left} + ${right}`,
      answer,
      options: trio(answer, Math.abs(left - right) || left),
    }
  }
  if (level === 3) {
    const had = randInt(4, 9)
    const gave = randInt(1, had - 1)
    const answer = had - gave
    return {
      prompt: `Было ${noun(had, 'яблоко', 'яблока', 'яблок')}. Рики отдал зайчику ${noun(gave, 'яблоко', 'яблока', 'яблок')}. Сколько осталось?`,
      hint: 'Отними то, что отдал',
      display: `${had} − ${gave}`,
      answer,
      options: trio(answer, had),
    }
  }
  if (level === 4) {
    const gap = randInt(1, 4)
    const blue = randInt(1, 5)
    const red = blue + gap
    return {
      prompt: `Красных цветов ${red}, синих ${blue}. На сколько красных больше?`,
      hint: 'Отними меньшее от большего',
      display: `${red} − ${blue}`,
      answer: gap,
      options: trio(gap, red),
    }
  }
  if (level === 5) {
    const price = randInt(2, 6)
    const money = randInt(price + 1, 10)
    const answer = money - price
    return {
      prompt: `Цветок стоит ${noun(price, 'рубль', 'рубля', 'рублей')}. У Рики ${noun(money, 'рубль', 'рубля', 'рублей')}. Сколько сдачи?`,
      hint: 'Отними цену от денег',
      display: `${money} − ${price}`,
      answer,
      options: trio(answer, money),
    }
  }
  const woke = randInt(6, 9)
  const later = randInt(1, 3)
  const answer = woke + later
  return {
    prompt: `Рики проснулся в ${noun(woke, 'час', 'часа', 'часов')} и вышел через ${noun(later, 'час', 'часа', 'часов')}. Который час?`,
    hint: 'Прибавь часы к времени, когда Рики проснулся',
    display: `${woke} + ${later}`,
    answer,
    options: trio(answer, woke),
  }
}

function oneChores(level: number): SceneQuestion {
  if (level <= 1) {
    const now = randInt(1, 8)
    const wait = randInt(1, Math.min(3, 12 - now))
    const answer = now + wait
    return {
      prompt: `Сейчас ${noun(now, 'час', 'часа', 'часов')}. Который час будет через ${noun(wait, 'час', 'часа', 'часов')}?`,
      hint: 'Прибавь эти часы к тому, который сейчас',
      display: `${now} + ${wait}`,
      answer,
      options: trio(answer, now),
    }
  }
  if (level === 2) {
    const left = randInt(3, 12)
    const right = randInt(2, 9)
    const answer = left + right
    return {
      prompt: `Одна лента ${noun(left, 'сантиметр', 'сантиметра', 'сантиметров')}, другая ${noun(right, 'сантиметр', 'сантиметра', 'сантиметров')}. Сколько сантиметров вместе?`,
      hint: 'Сложи обе ленты',
      display: `${left} + ${right}`,
      answer,
      options: trio(answer, Math.abs(left - right)),
    }
  }
  if (level === 3) {
    const pencil = randInt(2, 6)
    const extra = randInt(2, 7)
    const answer = pencil + extra
    return {
      prompt: `Карандаш стоит ${noun(pencil, 'рубль', 'рубля', 'рублей')}, тетрадь на ${noun(extra, 'рубль', 'рубля', 'рублей')} дороже. Сколько стоит тетрадь?`,
      hint: 'Прибавь, на сколько дороже',
      display: `${pencil} + ${extra}`,
      answer,
      options: trio(answer, extra),
    }
  }
  if (level === 4) {
    const apples = randInt(2, 6)
    const pears = randInt(1, 5)
    const answer = apples + pears
    return {
      prompt: `Яблоки весят ${noun(apples, 'килограмм', 'килограмма', 'килограммов')}, груши ${noun(pears, 'килограмм', 'килограмма', 'килограммов')}. Сколько килограммов вместе?`,
      hint: 'Сложи килограммы',
      display: `${apples} + ${pears}`,
      answer,
      options: trio(answer, Math.abs(apples - pears) || apples),
    }
  }
  if (level === 5) {
    const baskets = randInt(2, 4)
    const each = randInt(2, 5)
    const answer = baskets * each
    return {
      prompt: `Есть ${noun(baskets, 'корзина', 'корзины', 'корзин')}. В каждой по ${noun(each, 'яблоко', 'яблока', 'яблок')}. Сколько яблок всего?`,
      hint: 'Умножь корзины на яблоки',
      display: `${baskets} × ${each}`,
      answer,
      options: trio(answer, baskets + each),
    }
  }
  const length = randInt(4, 9)
  const width = randInt(2, 5)
  const answer = 2 * (length + width)
  return {
    prompt: `Клумба длиной ${length} м и шириной ${width} м. Сколько метров забора вокруг?`,
    hint: 'Сложи стороны и умножь на 2',
    display: `(${length} + ${width}) × 2`,
    answer,
    options: trio(answer, length + width),
  }
}

function oneMeadow(level: number): SceneQuestion {
  if (level <= 1) {
    const whole = randInt(4, 12) * 2
    const answer = whole / 2
    return {
      prompt: `Было ${noun(whole, 'ягода', 'ягоды', 'ягод')}. Половину отдали. Сколько ягод отдали?`,
      hint: 'Раздели пополам',
      display: `${whole} ÷ 2`,
      answer,
      options: trio(answer, whole),
    }
  }
  if (level === 2) {
    if (randInt(0, 1) === 0) {
      const hours = randInt(1, 3)
      const answer = hours * 60
      const place = hours === 1 ? 'часе' : 'часах'
      return {
        prompt: `Сколько минут в ${hours} ${place}?`,
        hint: 'В часе 60 минут',
        display: `${hours} × 60`,
        answer,
        options: trio(answer, 60 + hours),
      }
    }
    const extra = [15, 20, 30][randInt(0, 2)]!
    const answer = 60 + extra
    return {
      prompt: `Прошёл один час и ещё ${extra} минут. Сколько это минут?`,
      hint: 'Час — это 60 минут',
      display: `60 + ${extra}`,
      answer,
      options: trio(answer, extra),
    }
  }
  if (level === 3) {
    const length = randInt(3, 8)
    const width = randInt(2, 6)
    const answer = length * width
    const around = 2 * (length + width)
    return {
      prompt: `Участок ${length} м на ${width} м. Какая площадь в квадратных метрах?`,
      hint: 'Умножь длину на ширину',
      display: `${length} × ${width}`,
      answer,
      options: trio(answer, around === answer ? length + width : around),
    }
  }
  if (level === 4) {
    const length = randInt(5, 8)
    let width = randInt(2, 6)
    if (width === length) width = length === 8 ? 3 : length + 1
    const perimeter = 2 * (length + width)
    return {
      prompt: `Прямоугольный участок. Забор вокруг ${perimeter} м, длина ${length} м. Какая ширина?`,
      hint: 'Половина всего забора минус длина',
      display: `${perimeter} ÷ 2 − ${length}`,
      answer: width,
      options: trio(width, length + width),
    }
  }
  if (level === 5) {
    const pieces = [8, 12, 16, 20][randInt(0, 3)]!
    const answer = pieces / 4
    return {
      prompt: `Пирог делят на ${pieces} кусков. Сколько кусков в одной четверти?`,
      hint: 'Раздели на 4',
      display: `${pieces} ÷ 4`,
      answer,
      options: trio(answer, pieces / 2),
    }
  }
  const speed = randInt(2, 5)
  const hours = randInt(2, 4)
  const answer = speed * hours
  return {
    prompt: `Рики идёт ${noun(speed, 'километр', 'километра', 'километров')} в час. Он шёл ${noun(hours, 'час', 'часа', 'часов')}. Сколько километров он прошёл?`,
    hint: 'Скорость умножь на время',
    display: `${speed} × ${hours}`,
    answer,
    options: trio(answer, speed + hours),
  }
}

export function makeStrollRound(level: number, size = 5): SceneQuestion[] {
  return roundOf(oneStroll, level, size)
}

export function makeChoresRound(level: number, size = 5): SceneQuestion[] {
  return roundOf(oneChores, level, size)
}

export function makeMeadowRound(level: number, size = 5): SceneQuestion[] {
  return roundOf(oneMeadow, level, size)
}
