import { achievements } from '~/data/achievements'
import { freshPlayer, type EnglishMode, type GameId, type PlayerState } from '~/types/player'

export const PROGRESS_KEY = 'zverushki-v1'

function hydrate(raw: string | null): PlayerState {
  const base = freshPlayer()
  if (!raw) return base
  try {
    const parsed = JSON.parse(raw) as Partial<PlayerState>
    return {
      ...base,
      ...parsed,
      stats: {
        math: { ...base.stats.math, ...parsed.stats?.math },
        memory: { ...base.stats.memory, ...parsed.stats?.memory },
        patterns: { ...base.stats.patterns, ...parsed.stats?.patterns },
        english: { ...base.stats.english, ...parsed.stats?.english },
        georgian: { ...base.stats.georgian, ...parsed.stats?.georgian },
        more: { ...base.stats.more, ...parsed.stats?.more },
        missing: { ...base.stats.missing, ...parsed.stats?.missing },
        letters: { ...base.stats.letters, ...parsed.stats?.letters },
        sizes: { ...base.stats.sizes, ...parsed.stats?.sizes },
        stroll: { ...base.stats.stroll, ...parsed.stats?.stroll },
        hundred: { ...base.stats.hundred, ...parsed.stats?.hundred },
        tens: { ...base.stats.tens, ...parsed.stats?.tens },
        parity: { ...base.stats.parity, ...parsed.stats?.parity },
        chores: { ...base.stats.chores, ...parsed.stats?.chores },
        order: { ...base.stats.order, ...parsed.stats?.order },
        puzzle: { ...base.stats.puzzle, ...parsed.stats?.puzzle },
        chain: { ...base.stats.chain, ...parsed.stats?.chain },
        times: { ...base.stats.times, ...parsed.stats?.times },
        divide: { ...base.stats.divide, ...parsed.stats?.divide },
        meadow: { ...base.stats.meadow, ...parsed.stats?.meadow },
        bubbles: { ...base.stats.bubbles, ...parsed.stats?.bubbles },
        coloring: { ...base.stats.coloring, ...parsed.stats?.coloring },
        stickers: { ...base.stats.stickers, ...parsed.stats?.stickers },
        xylophone: { ...base.stats.xylophone, ...parsed.stats?.xylophone },
        mosaic: { ...base.stats.mosaic, ...parsed.stats?.mosaic },
        maze: { ...base.stats.maze, ...parsed.stats?.maze },
        doodle: { ...base.stats.doodle, ...parsed.stats?.doodle },
        outfit: { ...base.stats.outfit, ...parsed.stats?.outfit },
      },
      played: Array.isArray(parsed.played) ? parsed.played.filter(Boolean) : [],
      unlocked: Array.isArray(parsed.unlocked) ? parsed.unlocked : [],
      englishModes: Array.isArray(parsed.englishModes) ? parsed.englishModes : [],
      georgianModes: Array.isArray(parsed.georgianModes) ? parsed.georgianModes : [],
      sound: parsed.sound !== false,
    }
  }
  catch {
    return base
  }
}

export function useProgress() {
  const state = useState<PlayerState>('player', () => freshPlayer())
  const toastId = useState<string | null>('ach-toast', () => null)
  const toastQueue = useState<string[]>('ach-queue', () => [])

  function persist() {
    if (!import.meta.client) return
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(state.value))
    }
    catch {
      // A full or blocked storage must not stop the next question.
    }
  }

  function enqueue(id: string) {
    if (toastId.value === id || toastQueue.value.includes(id)) return
    if (!toastId.value) toastId.value = id
    else toastQueue.value = [...toastQueue.value, id]
  }

  function syncAchievements() {
    for (const achievement of achievements) {
      try {
        if (state.value.unlocked.includes(achievement.id)) continue
        if (!achievement.test(state.value)) continue
        state.value.unlocked = [...state.value.unlocked, achievement.id]
        enqueue(achievement.id)
      }
      catch {
        // One broken badge must not stop the game.
      }
    }
  }

  function dismissToast() {
    const [next, ...rest] = toastQueue.value
    toastQueue.value = rest
    toastId.value = next ?? null
  }

  function markPlayed(game: GameId) {
    if (!state.value.played.includes(game)) {
      state.value.played = [...state.value.played, game]
    }
    syncAchievements()
    persist()
  }

  function markEnglishMode(mode: EnglishMode) {
    if (!state.value.englishModes.includes(mode)) {
      state.value.englishModes = [...state.value.englishModes, mode]
    }
    persist()
  }

  function markGeorgianMode(mode: EnglishMode) {
    if (!state.value.georgianModes.includes(mode)) {
      state.value.georgianModes = [...state.value.georgianModes, mode]
    }
    persist()
  }

  function answer(game: GameId, correct: boolean) {
    const stats = state.value.stats[game]
    if (!stats) return
    if (correct) {
      state.value.correctTotal += 1
      stats.correct += 1
      state.value.streak += 1
      state.value.bestStreak = Math.max(state.value.bestStreak, state.value.streak)
      state.value.stars += 1
    }
    else {
      state.value.streak = 0
    }
    syncAchievements()
    persist()
  }

  function finishLevel(game: GameId, level: number, passed: boolean) {
    const stats = state.value.stats[game]
    if (passed && stats) {
      stats.clears += 1
      stats.bestLevel = Math.max(stats.bestLevel, level)
      state.value.stars += 2
    }
    syncAchievements()
    persist()
  }

  function setSound(on: boolean) {
    state.value.sound = on
    persist()
  }

  function resetProgress() {
    state.value = freshPlayer()
    toastId.value = null
    toastQueue.value = []
    persist()
  }

  function load() {
    if (!import.meta.client) return
    state.value = hydrate(localStorage.getItem(PROGRESS_KEY))
  }

  return {
    state,
    toastId,
    dismissToast,
    markPlayed,
    markEnglishMode,
    markGeorgianMode,
    answer,
    finishLevel,
    setSound,
    resetProgress,
    load,
  }
}
