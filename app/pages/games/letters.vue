<template>
  <GameShell
    title="Первая буква"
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
      <section class="panel mx-auto flex max-w-xs flex-col items-center p-6 text-center">
        <h2 class="font-display text-[2rem] leading-none">
          С какой буквы?
        </h2>
        <p class="mt-2 h-8 text-lg leading-8 text-mute">
          Первая буква имени
        </p>
        <img
          :src="animal.src"
          :alt="animal.alt"
          class="mt-4 h-40 w-40 rounded-lg object-cover"
        />
      </section>

      <p class="mt-4 h-8 text-center text-xl leading-8" aria-live="polite">
        <span v-if="picked" :class="picked === current.answer ? 'text-accent' : 'text-danger'">{{ picked === current.answer ? 'Верно' : 'Почти' }}</span>
      </p>

      <div
        class="grid gap-3"
        :class="[current.options.length === 2 ? 'mx-auto max-w-lg grid-cols-2' : 'grid-cols-3', picked ? 'pointer-events-none' : '']"
      >
        <PressButton
          v-for="option in current.options"
          :key="option"
          class="h-20 text-4xl"
          :class="optionClass(option)"
          @click="choose(option)"
        >
          {{ option }}
        </PressButton>
      </div>
    </template>
  </GameShell>
</template>

<script setup lang="ts">
import { animalById } from '~/data/animals'
import { letterLevelNames } from '~/data/games'
import { makeLetterRound, type LetterQuestion } from '~/utils/questions'

useHead({ title: 'Первая буква — Зверушки' })

const maxLevel = 4
const roundSize = 5
const { markPlayed, answer, finishLevel, state } = useProgress()
const sound = useSound()
const { celebrate } = useCelebration()
const { later, cancel } = useDelay()

const level = ref(1)
const questions = ref<LetterQuestion[]>([])
const index = ref(0)
const picked = ref<string | null>(null)
const correctCount = ref(0)
const phase = ref<'play' | 'summary'>('play')
const passed = ref(false)

const current = computed(() => questions.value[index.value])
const animal = computed(() => animalById(current.value?.animalId ?? 'bunny'))
const kicker = computed(() => `Уровень ${level.value} · ${letterLevelNames[level.value - 1]}`)
const headline = computed(() => {
  if (!passed.value) return 'Почти'
  if (correctCount.value === roundSize) return 'Пять из пяти'
  return 'Верно'
})

function optionClass(option: string) {
  if (!picked.value || !current.value) return ''
  if (option === current.value.answer) return 'is-right'
  if (option === picked.value) return 'is-wrong'
  return 'opacity-50'
}

function startLevel(nextLevel: number) {
  cancel()
  level.value = Math.min(maxLevel, Math.max(1, nextLevel))
  questions.value = makeLetterRound(level.value, roundSize)
  index.value = 0
  picked.value = null
  correctCount.value = 0
  passed.value = false
  phase.value = 'play'
}

function choose(option: string) {
  if (!current.value || picked.value) return
  picked.value = option
  const ok = option === current.value.answer
  if (ok) {
    correctCount.value += 1
    answer('letters', true)
    sound.playCorrect()
  }
  else {
    answer('letters', false)
    sound.playWrong()
  }
  later(ok ? 900 : 1500, () => {
    if (index.value + 1 >= questions.value.length) {
      passed.value = correctCount.value >= 4
      finishLevel('letters', level.value, passed.value)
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
  markPlayed('letters')
  const best = state.value.stats.letters.bestLevel
  startLevel(best >= maxLevel ? maxLevel : best + 1)
})
</script>
