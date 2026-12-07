import type { GameId } from '~/types/player'

export function useRelax(game: GameId, maxLevel: number) {
  const level = ref(1)
  const phase = ref<'play' | 'summary'>('play')
  const { markPlayed, finishLevel, state } = useProgress()
  const sound = useSound()
  const { celebrate } = useCelebration()

  function boot() {
    markPlayed(game)
    const best = state.value.stats[game].bestLevel
    level.value = Math.min(maxLevel, best >= maxLevel ? maxLevel : best + 1)
    phase.value = 'play'
  }

  function complete() {
    if (phase.value !== 'play') return
    finishLevel(game, level.value, true)
    sound.playWin()
    celebrate('win')
    phase.value = 'summary'
  }

  function again() {
    phase.value = 'play'
  }

  function next() {
    level.value = Math.min(maxLevel, level.value + 1)
    phase.value = 'play'
  }

  function easier() {
    level.value = Math.max(1, level.value - 1)
    phase.value = 'play'
  }

  return { level, phase, maxLevel, boot, complete, again, next, easier }
}
