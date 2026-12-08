import { animals, type AnimalId } from '~/data/animals'
import { randInt, shuffle } from '~/utils/random'

export type MathKind = 'count' | 'add' | 'sub'

export interface MathQuestion {
  kind: MathKind
  left: number
  right: number
  answer: number
  prompt: string
  hint: string
  options: number[]
}

export interface PatternQuestion {
  sequence: AnimalId[]
  answer: AnimalId
  options: AnimalId[]
}

export interface EnglishQuestion {
  animalId: AnimalId
  options: AnimalId[]
}

type PatternKind = 'abab' | 'aabb' | 'abc' | 'abba'

const patternKinds: PatternKind[][] = [
  ['abab'],
  ['abab', 'aabb'],
  ['abab', 'aabb', 'abc'],
  ['abab', 'aabb', 'abc', 'abba'],
]

const englishPools: AnimalId[][] = [
  ['cat', 'dog', 'fox'],
  ['cat', 'dog', 'fox', 'bear', 'frog', 'owl'],
  ['cat', 'dog', 'fox', 'bear', 'frog', 'owl', 'bunny', 'panda', 'raccoon'],
  ['cat', 'dog', 'fox', 'bear', 'frog', 'owl', 'bunny', 'panda', 'raccoon', 'hedgehog'],
  ['cat', 'dog', 'fox', 'bear', 'frog', 'owl', 'bunny', 'panda', 'raccoon', 'hedgehog', 'squirrel', 'deer', 'mouse', 'duck'],
  ['cat', 'dog', 'fox', 'bear', 'frog', 'owl', 'bunny', 'panda', 'raccoon', 'hedgehog', 'squirrel', 'deer', 'mouse', 'duck', 'turtle', 'wolf'],
]

function numberOptions(answer: number, max: number): number[] {
  const options = new Set<number>([answer])
  for (const delta of shuffle([1, -1, 2, -2, 3, -3])) {
    const next = answer + delta
    if (next >= 0 && next <= max && next !== answer) options.add(next)
    if (options.size === 3) break
  }
  let guard = 0
  while (options.size < 3 && guard < 12) {
    guard += 1
    options.add(randInt(0, max))
  }
  return shuffle([...options])
}

function pairWithin(min: number, max: number, sumMax: number): [number, number] {
  for (let attempt = 0; attempt < 30; attempt += 1) {
    const left = randInt(min, max)
    const right = randInt(min, max)
    if (left + right <= sumMax) return [left, right]
  }
  return [min, min]
}

function oneMath(level: number): MathQuestion {
  if (level <= 1) {
    const left = randInt(1, 5)
    return {
      kind: 'count',
      left,
      right: 0,
      answer: left,
      prompt: 'Сколько яблок?',
      hint: 'Посчитай каждое',
      options: numberOptions(left, 6),
    }
  }

  if (level === 2 || level === 3 || level >= 5) {
    const [left, right] = level === 2
      ? pairWithin(1, 4, 6)
      : level === 3
        ? pairWithin(2, 6, 10)
        : pairWithin(3, 10, 20)
    const answer = left + right
    return {
      kind: 'add',
      left,
      right,
      answer,
      prompt: 'Сколько всего?',
      hint: 'Сложи две кучки',
      options: numberOptions(answer, level >= 5 ? 20 : 12),
    }
  }

  const left = randInt(4, 9)
  const right = randInt(1, Math.min(3, left - 1))
  const answer = left - right
  return {
    kind: 'sub',
    left,
    right,
    answer,
    prompt: 'Сколько осталось?',
    hint: `Съели ${apples(right)}`,
    options: numberOptions(answer, left),
  }
}

export function makeMathRound(level: number, size = 5): MathQuestion[] {
  const used = new Set<string>()
  const round: MathQuestion[] = []
  let guard = 0
  while (round.length < size && guard < 40) {
    guard += 1
    const question = oneMath(level)
    const key = `${question.kind}:${question.left}:${question.right}`
    if (used.has(key)) continue
    used.add(key)
    round.push(question)
  }
  while (round.length < size) round.push(oneMath(level))
  return round
}

function patternSequence(kind: PatternKind, a: AnimalId, b: AnimalId, c: AnimalId): AnimalId[] {
  if (kind === 'abab') return [a, b, a, b, a]
  if (kind === 'aabb') return [a, a, b, b, a]
  if (kind === 'abc') return [a, b, c, a, b]
  return [a, b, b, a, a]
}

export function makePatternRound(level: number, size = 5): PatternQuestion[] {
  const kinds = patternKinds[Math.min(Math.max(level, 1), 4) - 1]!
  const used = new Set<string>()
  const round: PatternQuestion[] = []
  let guard = 0

  while (round.length < size && guard < 40) {
    guard += 1
    const ids = shuffle(animals.map(animal => animal.id))
    const a = ids[0]!
    const b = ids[1]!
    const c = ids[2]!
    const kind = kinds[randInt(0, kinds.length - 1)]!
    const full = patternSequence(kind, a, b, c)
    const answer = full[4]!
    const sequence = full.slice(0, 4)
    const key = `${sequence.join('.')}>${answer}`
    if (used.has(key)) continue
    used.add(key)

    const options = new Set<AnimalId>([answer])
    for (const id of shuffle(sequence)) {
      if (id !== answer) options.add(id)
      if (options.size === 3) break
    }
    for (const id of ids) {
      if (options.size === 3) break
      options.add(id)
    }

    round.push({
      sequence,
      answer,
      options: shuffle([...options]),
    })
  }

  return round
}

export function makeEnglishRound(level: number, size = 5): EnglishQuestion[] {
  const pool = englishPools[Math.min(Math.max(level, 1), englishPools.length) - 1]!
  const choiceCount = level <= 1 ? 2 : 3
  const order: AnimalId[] = []

  while (order.length < size) {
    let moved = false
    for (const id of shuffle(pool)) {
      if (order.length >= size) break
      if (order[order.length - 1] === id) continue
      order.push(id)
      moved = true
    }
    if (!moved) break
  }

  return order.slice(0, size).map((animalId) => {
    const options = [animalId]
    for (const id of shuffle(pool.filter(id => id !== animalId))) {
      if (options.length >= choiceCount) break
      options.push(id)
    }
    return { animalId, options: shuffle(options) }
  })
}

export interface MoreQuestion {
  left: number
  right: number
  answer: 'left' | 'right'
}

export interface MissingQuestion {
  sequence: Array<number | null>
  answer: number
  options: number[]
}

export interface LetterQuestion {
  animalId: AnimalId
  answer: string
  options: string[]
}

export interface SizeQuestion {
  left: AnimalId
  right: AnimalId
  answer: AnimalId
}

const letterPools: AnimalId[][] = [
  ['bear', 'owl', 'bunny', 'cat'],
  ['bear', 'owl', 'bunny', 'cat', 'fox', 'dog', 'hedgehog'],
  ['squirrel', 'deer', 'turtle', 'wolf', 'duck', 'mouse'],
  animals.map(animal => animal.id),
]

const sizeRank: Record<AnimalId, number> = {
  mouse: 1,
  frog: 2,
  hedgehog: 3,
  squirrel: 4,
  bunny: 5,
  duck: 6,
  owl: 7,
  turtle: 8,
  cat: 9,
  raccoon: 10,
  fox: 11,
  wolf: 12,
  panda: 13,
  deer: 14,
  dog: 15,
  bear: 16,
}

function firstLetter(id: AnimalId): string {
  return animals.find(animal => animal.id === id)!.ru[0]!.toLocaleUpperCase('ru-RU')
}

function oneMore(level: number): MoreQuestion {
  const max = [5, 7, 9][Math.min(Math.max(level, 1), 3) - 1]!
  const gap = level <= 1 ? 2 : 1
  let left = randInt(1, max)
  let right = randInt(1, max)
  for (let attempt = 0; attempt < 24 && Math.abs(left - right) < gap; attempt += 1) {
    right = randInt(1, max)
  }
  if (Math.abs(left - right) < gap) {
    right = left + gap <= max ? left + gap : left - gap
  }
  return { left, right, answer: left > right ? 'left' : 'right' }
}

export function makeMoreRound(level: number, size = 5): MoreQuestion[] {
  const used = new Set<string>()
  const round: MoreQuestion[] = []
  let guard = 0
  while (round.length < size && guard < 40) {
    guard += 1
    const question = oneMore(level)
    const key = `${question.left}:${question.right}`
    if (used.has(key)) continue
    used.add(key)
    round.push(question)
  }
  while (round.length < size) round.push(oneMore(level))
  return round
}

function oneMissing(level: number): MissingQuestion {
  const step = level >= 4 ? 2 : level === 3 ? -1 : 1
  const start = step === -1
    ? randInt(5, 8)
    : step === 2
      ? randInt(1, 3) * 2
      : level <= 1
        ? randInt(1, 2)
        : randInt(1, 6)
  const blank = randInt(1, 2)
  const sequence = Array.from({ length: 4 }, (_, index) => index === blank ? null : start + step * index)
  const answer = start + step * blank
  return { sequence, answer, options: numberOptions(answer, Math.max(12, answer + 2)) }
}

export function makeMissingRound(level: number, size = 5): MissingQuestion[] {
  const used = new Set<string>()
  const round: MissingQuestion[] = []
  let guard = 0
  while (round.length < size && guard < 40) {
    guard += 1
    const question = oneMissing(level)
    const key = question.sequence.map(value => value ?? '_').join('.')
    if (used.has(key)) continue
    used.add(key)
    round.push(question)
  }
  while (round.length < size) round.push(oneMissing(level))
  return round
}

export function makeLetterRound(level: number, size = 5): LetterQuestion[] {
  const pool = letterPools[Math.min(Math.max(level, 1), letterPools.length) - 1]!
  const choiceCount = level <= 1 ? 2 : 3
  const letters = [...new Set(pool.map(firstLetter))]
  const order: AnimalId[] = []

  while (order.length < size) {
    let moved = false
    for (const id of shuffle(pool)) {
      if (order.length >= size) break
      if (order[order.length - 1] === id) continue
      order.push(id)
      moved = true
    }
    if (!moved) break
  }

  return order.slice(0, size).map((animalId) => {
    const answer = firstLetter(animalId)
    const options = [answer]
    for (const letter of shuffle(letters.filter(letter => letter !== answer))) {
      if (options.length >= choiceCount) break
      options.push(letter)
    }
    return { animalId, answer, options: shuffle(options) }
  })
}

function oneSize(level: number): SizeQuestion {
  const gap = level <= 1 ? 3 : level === 2 ? 2 : 1
  const ids = animals.map(animal => animal.id)
  let left = ids[randInt(0, ids.length - 1)]!
  let right = ids[randInt(0, ids.length - 1)]!
  for (let attempt = 0; attempt < 24 && (left === right || Math.abs(sizeRank[left] - sizeRank[right]) < gap); attempt += 1) {
    right = ids[randInt(0, ids.length - 1)]!
  }
  if (left === right || Math.abs(sizeRank[left] - sizeRank[right]) < gap) {
    right = ids.find(id => id !== left && Math.abs(sizeRank[id] - sizeRank[left]) >= gap) ?? ids.find(id => id !== left)!
  }
  const answer = sizeRank[left] > sizeRank[right] ? left : right
  return { left, right, answer }
}

export function makeSizeRound(level: number, size = 5): SizeQuestion[] {
  const used = new Set<string>()
  const round: SizeQuestion[] = []
  let guard = 0
  while (round.length < size && guard < 40) {
    guard += 1
    const question = oneSize(level)
    const key = [question.left, question.right].sort().join('.')
    if (used.has(key)) continue
    used.add(key)
    round.push(question)
  }
  while (round.length < size) round.push(oneSize(level))
  return round
}

export interface ThinkQuestion {
  prompt: string
  hint: string
  display: string
  answer: number
  options: number[]
}

function apples(count: number): string {
  const tail = count % 10
  const hundred = count % 100
  if (tail === 1 && hundred !== 11) return `${count} яблоко`
  if (tail >= 2 && tail <= 4 && (hundred < 12 || hundred > 14)) return `${count} яблока`
  return `${count} яблок`
}

function choiceTrio(answer: number, trap: number): number[] {
  const options = new Set<number>([answer])
  if (trap > 0 && trap !== answer) options.add(trap)
  for (const next of [answer + 1, answer - 1, answer + 2, answer - 2, trap + 1, trap - 1]) {
    if (next > 0 && !options.has(next)) options.add(next)
    if (options.size === 3) break
  }
  return shuffle([...options])
}

function oneOrder(level: number): ThinkQuestion {
  if (level <= 1) {
    const a = randInt(2, 9)
    const b = randInt(2, 9)
    const c = randInt(2, 8)
    const answer = a * b + c
    return {
      prompt: 'Сколько получится?',
      hint: 'Сначала умножение',
      display: `${a} × ${b} + ${c}`,
      answer,
      options: choiceTrio(answer, a * (b + c)),
    }
  }
  if (level === 2) {
    const a = randInt(2, 9)
    const b = randInt(2, 8)
    const c = randInt(2, 8)
    const answer = a + b * c
    return {
      prompt: 'Сколько получится?',
      hint: 'Умножение раньше сложения',
      display: `${a} + ${b} × ${c}`,
      answer,
      options: choiceTrio(answer, (a + b) * c),
    }
  }
  if (level === 3) {
    const a = randInt(2, 8)
    const b = randInt(2, 7)
    const c = randInt(2, 6)
    const answer = (a + b) * c
    return {
      prompt: 'Сколько получится?',
      hint: 'Сначала то, что в скобках',
      display: `(${a} + ${b}) × ${c}`,
      answer,
      options: choiceTrio(answer, a + b * c),
    }
  }
  const a = randInt(2, 6)
  const b = randInt(2, 6)
  const c = randInt(2, 6)
  const d = randInt(2, 6)
  const answer = a * b + c * d
  return {
    prompt: 'Сколько получится?',
    hint: 'Оба умножения, потом сложение',
    display: `${a} × ${b} + ${c} × ${d}`,
    answer,
    options: choiceTrio(answer, (a * b + c) * d),
  }
}

function onePuzzle(level: number): ThinkQuestion {
  if (level <= 1) {
    const baskets = randInt(2, 4)
    const each = randInt(4, 8)
    const eaten = randInt(2, each - 1)
    const total = baskets * each
    const answer = total - eaten
    return {
      prompt: `В ${baskets} корзинах по ${apples(each)}. Потом съели ${apples(eaten)}. Сколько осталось?`,
      hint: 'Сначала все яблоки, потом отними съеденные',
      display: '',
      answer,
      options: choiceTrio(answer, baskets * (each - eaten)),
    }
  }
  if (level === 2) {
    const small = randInt(3, 8)
    const times = randInt(2, 4)
    const answer = small * times + small
    return {
      prompt: `У лисёнка в ${times} раза больше яблок, чем у зайчика. У зайчика ${apples(small)}. Сколько яблок у обоих?`,
      hint: 'Сначала яблоки лисёнка, потом прибавь яблоки зайчика',
      display: '',
      answer,
      options: choiceTrio(answer, small * times),
    }
  }
  if (level === 3) {
    const hidden = randInt(3, 9)
    const times = randInt(2, 6)
    const extra = randInt(2, 8)
    const result = hidden * times + extra
    return {
      prompt: `Рики задумал число, умножил на ${times} и прибавил ${extra}. Получилось ${result}. Какое число он задумал?`,
      hint: 'Сначала отними, потом раздели',
      display: '',
      answer: hidden,
      options: choiceTrio(hidden, result - extra),
    }
  }
  const friends = randInt(3, 4)
  const each = randInt(5, 9)
  const given = randInt(2, 4)
  const answer = friends * each - 2 * given
  return {
    prompt: `${friends} зверя взяли по ${apples(each)}. Двое потом отдали по ${apples(given)}. Сколько яблок осталось у всех?`,
    hint: 'Сначала сколько взяли, потом отними то, что отдали двое',
    display: '',
    answer,
    options: choiceTrio(answer, friends * each - given),
  }
}

function makeThinkRound(make: (level: number) => ThinkQuestion, level: number, size: number): ThinkQuestion[] {
  const used = new Set<string>()
  const round: ThinkQuestion[] = []
  let guard = 0
  while (round.length < size && guard < 40) {
    guard += 1
    const question = make(level)
    const key = question.display || question.prompt
    if (used.has(key)) continue
    used.add(key)
    round.push(question)
  }
  while (round.length < size) round.push(make(level))
  return round
}

export function makeOrderRound(level: number, size = 5): ThinkQuestion[] {
  return makeThinkRound(oneOrder, level, size)
}

export function makePuzzleRound(level: number, size = 5): ThinkQuestion[] {
  return makeThinkRound(onePuzzle, level, size)
}

function oneChain(level: number): ThinkQuestion {
  const steps = level <= 2 ? 3 : 4
  const cap = level === 1 || level === 3 ? 9 : level === 2 ? 15 : 12
  for (let attempt = 0; attempt < 40; attempt += 1) {
    let value = randInt(4, cap)
    const tokens = [String(value)]
    const partials = [value]
    let pluses = 0
    let minuses = 0
    for (let index = 0; index < steps; index += 1) {
      const needMinus = minuses === 0 && index >= steps - 2 && value > 2
      const needPlus = pluses === 0 && index === steps - 1
      const minus = value > 2 && !needPlus && (needMinus || randInt(0, 1) === 0)
      const amount = minus ? randInt(1, Math.min(cap, value - 1)) : randInt(1, cap)
      if (minus) {
        value -= amount
        minuses += 1
        tokens.push('−', String(amount))
      }
      else {
        value += amount
        pluses += 1
        tokens.push('+', String(amount))
      }
      partials.push(value)
    }
    const dropped = partials[partials.length - 2] ?? -1
    if (pluses === 0 || minuses === 0 || dropped <= 0 || dropped === value) continue
    return {
      prompt: 'Сколько получится?',
      hint: steps === 3 ? 'Три действия по порядку' : 'Четыре действия по порядку',
      display: tokens.join(' '),
      answer: value,
      options: choiceTrio(value, dropped),
    }
  }
  return {
    prompt: 'Сколько получится?',
    hint: 'Три действия по порядку',
    display: '8 + 4 − 3',
    answer: 9,
    options: choiceTrio(9, 12),
  }
}

export function makeChainRound(level: number, size = 5): ThinkQuestion[] {
  return makeThinkRound(oneChain, level, size)
}

function oneTimes(level: number): ThinkQuestion {
  if (level <= 2) {
    const max = level <= 1 ? 5 : 9
    const left = randInt(2, max)
    const right = randInt(2, max)
    const answer = left * right
    const trap = right < max ? left * (right + 1) : left * (right - 1)
    return {
      prompt: 'Сколько получится?',
      hint: level <= 1 ? 'Таблица до пяти' : 'Вспомни таблицу',
      display: `${left} × ${right}`,
      answer,
      options: choiceTrio(answer, trap),
    }
  }
  if (level === 3) {
    const left = randInt(11, 19)
    const right = randInt(2, 6)
    const answer = left * right
    const trap = Math.floor(left / 10) * 10 * right + (left % 10)
    return {
      prompt: 'Сколько получится?',
      hint: 'Умножь десятки и единицы отдельно, потом сложи',
      display: `${left} × ${right}`,
      answer,
      options: choiceTrio(answer, trap),
    }
  }
  const left = randInt(2, 5)
  const middle = randInt(2, 5)
  const right = randInt(2, 5)
  return {
    prompt: 'Сколько получится?',
    hint: 'Слева направо',
    display: `${left} × ${middle} × ${right}`,
    answer: left * middle * right,
    options: choiceTrio(left * middle * right, left * middle),
  }
}

function oneDivide(level: number): ThinkQuestion {
  if (level <= 2) {
    const max = level <= 1 ? 5 : 9
    const divisor = randInt(2, max)
    const answer = randInt(2, max)
    return {
      prompt: 'Сколько получится?',
      hint: level <= 1 ? 'Сколько раз второе число входит в первое' : 'Вспомни умножение',
      display: `${divisor * answer} ÷ ${divisor}`,
      answer,
      options: choiceTrio(answer, answer === max ? answer - 1 : answer + 1),
    }
  }
  if (level === 3) {
    const divisor = randInt(2, 5)
    const answer = randInt(1, 4) * 10
    return {
      prompt: 'Сколько получится?',
      hint: 'Ноль в ответе не пропадает',
      display: `${divisor * answer} ÷ ${divisor}`,
      answer,
      options: choiceTrio(answer, answer / 10),
    }
  }
  const divisor = randInt(3, 9)
  const answer = randInt(6, 12)
  const slipped = Math.floor((divisor * answer) / (divisor + 1))
  return {
    prompt: 'Сколько получится?',
    hint: 'Сколько раз второе число входит в первое',
    display: `${divisor * answer} ÷ ${divisor}`,
    answer,
    options: choiceTrio(answer, slipped > 0 && slipped !== answer ? slipped : answer + 1),
  }
}

export function makeTimesRound(level: number, size = 5): ThinkQuestion[] {
  return makeThinkRound(oneTimes, level, size)
}

export function makeDivideRound(level: number, size = 5): ThinkQuestion[] {
  return makeThinkRound(oneDivide, level, size)
}

function tensPhrase(count: number): string {
  if (count === 1) return '1 десяток'
  if (count >= 2 && count <= 4) return `${count} десятка`
  return `${count} десятков`
}

function onesPhrase(count: number): string {
  if (count === 1) return '1 единица'
  if (count >= 2 && count <= 4) return `${count} единицы`
  return `${count} единиц`
}

function addWithinTwenty(): ThinkQuestion {
  const left = randInt(6, 14)
  const right = randInt(Math.max(2, 11 - left), 20 - left)
  const answer = left + right
  return {
    prompt: 'Сколько получится?',
    hint: 'Сложи оба числа',
    display: `${left} + ${right}`,
    answer,
    options: choiceTrio(answer, Math.abs(left - right)),
  }
}

function subWithinTwenty(): ThinkQuestion {
  const left = randInt(11, 20)
  const right = randInt(2, left - 2)
  const answer = left - right
  return {
    prompt: 'Сколько получится?',
    hint: 'Отними второе число от первого',
    display: `${left} − ${right}`,
    answer,
    options: choiceTrio(answer, left + right),
  }
}

function addWithCarry(): ThinkQuestion {
  for (let attempt = 0; attempt < 40; attempt += 1) {
    const left = randInt(16, 70)
    const right = randInt(12, Math.min(70, 99 - left))
    if ((left % 10) + (right % 10) < 10) continue
    const answer = left + right
    return {
      prompt: 'Сколько получится?',
      hint: 'Если единиц больше девяти, будет ещё десяток',
      display: `${left} + ${right}`,
      answer,
      options: choiceTrio(answer, answer - 10),
    }
  }
  return addWithinTwenty()
}

function subWithBorrow(): ThinkQuestion {
  for (let attempt = 0; attempt < 40; attempt += 1) {
    const left = randInt(31, 90)
    const leftOnes = left % 10
    if (leftOnes >= 9) continue
    const rightOnes = randInt(leftOnes + 1, 9)
    const rightTens = randInt(1, Math.floor(left / 10) - 1)
    const right = rightTens * 10 + rightOnes
    const answer = left - right
    const trap = (Math.floor(left / 10) - rightTens) * 10 + (rightOnes - leftOnes)
    if (trap <= 0 || trap === answer) continue
    return {
      prompt: 'Сколько получится?',
      hint: 'Займи десяток',
      display: `${left} − ${right}`,
      answer,
      options: choiceTrio(answer, trap),
    }
  }
  return subWithinTwenty()
}

function oneHundred(level: number): ThinkQuestion {
  if (level <= 1) return addWithinTwenty()
  if (level === 2) return subWithinTwenty()
  if (level === 3) return addWithCarry()
  if (level === 4) return subWithBorrow()
  return randInt(0, 1) === 0 ? addWithCarry() : subWithBorrow()
}

function oneTens(level: number): ThinkQuestion {
  if (level <= 1) {
    const count = randInt(2, 9)
    return {
      prompt: 'Какое это число?',
      hint: 'Десяток — это десять',
      display: tensPhrase(count),
      answer: count * 10,
      options: choiceTrio(count * 10, count),
    }
  }
  if (level === 2) {
    const tens = randInt(1, 9)
    let ones = randInt(1, 9)
    if (ones === tens) ones = ones === 9 ? 1 : ones + 1
    const answer = tens * 10 + ones
    return {
      prompt: 'Какое это число?',
      hint: 'Десятки, потом единицы',
      display: `${tensPhrase(tens)} и ${onesPhrase(ones)}`,
      answer,
      options: choiceTrio(answer, tens + ones),
    }
  }
  if (level === 3) {
    let number = randInt(21, 98)
    if (number % 10 === 0) number += 3
    const answer = Math.floor(number / 10)
    return {
      prompt: 'Сколько десятков?',
      hint: 'Смотри на первую цифру',
      display: String(number),
      answer,
      options: choiceTrio(answer, number % 10),
    }
  }
  const left = randInt(12, 89)
  let right = randInt(12, 98)
  if (right === left) right = left + 1
  const answer = Math.max(left, right)
  return {
    prompt: 'Какое больше?',
    hint: 'Сначала сравни десятки',
    display: `${left} или ${right}`,
    answer,
    options: choiceTrio(answer, Math.min(left, right)),
  }
}

export interface ParityQuestion {
  prompt: string
  hint: string
  display: string
  answer: 'even' | 'odd'
}

function parityOf(value: number): 'even' | 'odd' {
  return value % 2 === 0 ? 'even' : 'odd'
}

function oneParity(level: number): ParityQuestion {
  if (level >= 4) {
    const left = randInt(2, 20)
    const right = randInt(2, 20)
    return {
      prompt: 'Сумма чётная или нечётная?',
      hint: 'Сложи и посмотри на последнюю цифру',
      display: `${left} + ${right}`,
      answer: parityOf(left + right),
    }
  }
  const span = level <= 1 ? [1, 10] : level === 2 ? [11, 30] : [21, 99]
  const value = randInt(span[0], span[1])
  return {
    prompt: 'Это чётное или нечётное?',
    hint: 'Посмотри на последнюю цифру',
    display: String(value),
    answer: parityOf(value),
  }
}

export function makeHundredRound(level: number, size = 5): ThinkQuestion[] {
  return makeThinkRound(oneHundred, level, size)
}

export function makeTensRound(level: number, size = 5): ThinkQuestion[] {
  return makeThinkRound(oneTens, level, size)
}

export function makeParityRound(level: number, size = 5): ParityQuestion[] {
  const used = new Set<string>()
  const round: ParityQuestion[] = []
  let guard = 0
  while (round.length < size && guard < 40) {
    guard += 1
    const question = oneParity(level)
    if (used.has(question.display)) continue
    used.add(question.display)
    round.push(question)
  }
  while (round.length < size) round.push(oneParity(level))
  return round
}
