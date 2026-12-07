<template>
  <GameShell
    title="Что дальше?"
    :kicker="kicker"
    :step="phase === 'play' ? index + 1 : roundSize"
    :total="roundSize"
    :level="level"
    @easier="startLevel(level - 1)"
  >
    <RoundSummary
      v-if="phase === 'summary'"
      :passed="passed"
      :correct="correctCount"
      :total="roundSize"
      :bonus="passed ? 2 : 0"
      :level="level"
      :max-level="maxLevel"
      :headline="headline"
      @again="startLevel(level)"
      @next="startLevel(level + 1)"
      @home="navigateTo('/')"
    />

    <template v-else-if="current">
      <p class="text-center text-2xl">
        Кто следующий?
      </p>
      <div class="mx-auto mt-4 grid max-w-xl grid-cols-5 gap-2">
        <div
          v-for="(animalId, slot) in current.sequence"
          :key="`${animalId}-${slot}`"
          class="tile aspect-square overflow-hidden"
        >
          <img :src="animalById(animalId).src" :alt="animalById(animalId).alt" class="h-full w-full object-cover" />
        </div>
        <div class="tile grid aspect-square place-items-center border-dashed text-2xl">
          ?
        </div>
      </div>

      <p class="mt-4 h-8 text-center text-xl leading-8" aria-live="polite">
        <span v-if="picked" :class="picked === current.answer ? 'text-accent' : 'text-danger'">{{ picked === current.answer ? 'Верно' : 'Почти' }}</span>
      </p>

      <div class="mt-4 grid grid-cols-3 gap-3" :class="picked ? 'pointer-events-none' : ''">
        <button
          v-for="option in current.options"
          :key="option"
          type="button"
          class="tile overflow-hidden"
          :class="optionClass(option)"
          :aria-label="animalById(option).alt"
          @click="choose(option)"
        >
          <img :src="animalById(option).src" alt="" class="aspect-square w-full object-cover" />
        </button>
      </div>
    </template>
  </GameShell>
</template>

<script setup lang="ts">
import { animalById, type AnimalId } from '~/data/animals'
import { patternLevelNames } from '~/data/games'
import { makePatternRound, type PatternQuestion } from '~/utils/questions'

useHead({ title: 'Что дальше? — Зверушки' })

const maxLevel = 4
const roundSize = 5
const { markPlayed, answer, finishLevel, state } = useProgress()
const sound = useSound()
const { celebrate } = useCelebration()
const { later, cancel } = useDelay()

const level = ref(1)
const questions = ref<PatternQuestion[]>([])
const index = ref(0)
const picked = ref<AnimalId | null>(null)
const correctCount = ref(0)
const phase = ref<'play' | 'summary'>('play')
const passed = ref(false)

const current = computed(() => questions.value[index.value])
const kicker = computed(() => `Уровень ${level.value} · ${patternLevelNames[level.value - 1]}`)
const headline = computed(() => {
  if (!passed.value) return 'Почти'
  if (correctCount.value === roundSize) return 'Пять из пяти'
  return 'Верно'
})

function optionClass(option: AnimalId) {
  if (!picked.value || !current.value) return ''
  if (option === current.value.answer) return 'is-right'
  if (option === picked.value) return 'is-wrong'
  return 'opacity-50'
}

function startLevel(nextLevel: number) {
  cancel()
  level.value = Math.min(maxLevel, Math.max(1, nextLevel))
  questions.value = makePatternRound(level.value, roundSize)
  index.value = 0
  picked.value = null
  correctCount.value = 0
  passed.value = false
  phase.value = 'play'
}

function choose(option: AnimalId) {
  if (!current.value || picked.value) return
  picked.value = option
  const ok = option === current.value.answer
  if (ok) {
    correctCount.value += 1
    answer('patterns', true)
    sound.playCorrect()
  }
  else {
    answer('patterns', false)
    sound.playWrong()
  }
  later(ok ? 900 : 1500, () => {
    if (index.value + 1 >= questions.value.length) {
      passed.value = correctCount.value >= 4
      finishLevel('patterns', level.value, passed.value)
      if (passed.value) {
        sound.playWin()
        celebrate('win')
      }
      phase.value = 'summary'
      return
    }
    index.value += 1
    picked.value = null
  })
}

onMounted(() => {
  markPlayed('patterns')
  const best = state.value.stats.patterns.bestLevel
  startLevel(best >= maxLevel ? maxLevel : best + 1)
})
</script>
