export type GameId = 'math' | 'memory' | 'patterns' | 'english' | 'georgian' | 'more' | 'missing' | 'letters' | 'sizes' | 'stroll' | 'hundred' | 'tens' | 'parity' | 'chores' | 'order' | 'puzzle' | 'chain' | 'times' | 'divide' | 'meadow' | 'bubbles' | 'coloring' | 'stickers' | 'xylophone' | 'mosaic' | 'maze' | 'doodle' | 'outfit'
export type EnglishMode = 'word' | 'picture'
export type Tone = 'coral' | 'sky' | 'leaf' | 'sun' | 'lilac'

export interface GameStats {
  correct: number
  clears: number
  bestLevel: number
}

export interface PlayerState {
  stars: number
  correctTotal: number
  streak: number
  bestStreak: number
  played: GameId[]
  englishModes: EnglishMode[]
  georgianModes: EnglishMode[]
  stats: Record<GameId, GameStats>
  unlocked: string[]
  sound: boolean
}

export function emptyStats(): GameStats {
  return { correct: 0, clears: 0, bestLevel: 0 }
}

export function freshPlayer(): PlayerState {
  return {
    stars: 0,
    correctTotal: 0,
    streak: 0,
    bestStreak: 0,
    played: [],
    englishModes: [],
    georgianModes: [],
    stats: {
      math: emptyStats(),
      memory: emptyStats(),
      patterns: emptyStats(),
      english: emptyStats(),
      georgian: emptyStats(),
      more: emptyStats(),
      missing: emptyStats(),
      letters: emptyStats(),
      sizes: emptyStats(),
      stroll: emptyStats(),
      hundred: emptyStats(),
      tens: emptyStats(),
      parity: emptyStats(),
      chores: emptyStats(),
      order: emptyStats(),
      puzzle: emptyStats(),
      chain: emptyStats(),
      times: emptyStats(),
      divide: emptyStats(),
      meadow: emptyStats(),
      bubbles: emptyStats(),
      coloring: emptyStats(),
      stickers: emptyStats(),
      xylophone: emptyStats(),
      mosaic: emptyStats(),
      maze: emptyStats(),
      doodle: emptyStats(),
      outfit: emptyStats(),
    },
    unlocked: [],
    sound: true,
  }
}
