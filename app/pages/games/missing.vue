<template>
  <GameShell
    title="Какое число?"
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
      <section class="panel p-6 text-center">
        <h2 class="font-display text-[2rem] leading-none">
          Какое число?
        </h2>
        <p class="mt-2 h-8 text-lg leading-8 text-mute">
          Какое пропущено
        </p>
        <div class="mx-auto mt-4 grid max-w-md grid-cols-4 gap-3">
          <div
            v-for="(value, slot) in current.sequence"
            :key="slot"
            class="tile grid aspect-square place-items-center text-3xl tabular-nums"
          >
            {{ value === null ? '?' : value }}
          </div>
        </div>
      </section>

      <p class="mt-4 h-8 text-center text-xl leading-8" aria-live="polite">
        <span v-if="picked !== null" :class="picked === current.answer ? 'text-accent' : 'text-danger'">{{ picked === current.answer ? 'Верно' : 'Почти' }}</span>
      </p>

      <div class="grid grid-cols-3 gap-3" :class="picked !== null ? 'pointer-events-none' : ''">
        <PressButton
          v-for="option in current.options"
          :key="option"
          class="h-20 text-4xl tabular-nums"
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
import { missingLevelNames } from '~/data/games'
import { makeMissingRound, type MissingQuestion } from '~/utils/questions'

useHead({ title: 'Какое число? — Зверушки' })

const maxLevel = 4
const roundSize = 5
const { markPlayed, answer, finishLevel, state } = useProgress()
const sound = useSound()
const { celebrate } = useCelebration()
const { later, cancel } = useDelay()

const level = ref(1)
const questions = ref<MissingQuestion[]>([])
const index = ref(0)
const picked = ref<number | null>(null)
const correctCount = ref(0)
const phase = ref<'play' | 'summary'>('play')
const passed = ref(false)

const current = computed(() => questions.value[index.value])
const kicker = computed(() => `Уровень ${level.value} · ${missingLevelNames[level.value - 1]}`)
const headline = computed(() => {
  if (!passed.value) return 'Почти'
  if (correctCount.value === roundSize) return 'Пять из пяти'
  return 'Верно'
})

function optionClass(option: number) {
  if (picked.value === null || !current.value) return ''
  if (option === current.value.answer) return 'is-right'
  if (option === picked.value) return 'is-wrong'
  return 'opacity-50'
}

function startLevel(nextLevel: number) {
  cancel()
  level.value = Math.min(maxLevel, Math.max(1, nextLevel))
  questions.value = makeMissingRound(level.value, roundSize)
  index.value = 0
  picked.value = null
  correctCount.value = 0
  passed.value = false
  phase.value = 'play'
}

function choose(option: number) {
  if (!current.value || picked.value !== null) return
  picked.value = option
  const ok = option === current.value.answer
  if (ok) {
    correctCount.value += 1
    answer('missing', true)
    sound.playCorrect()
  }
  else {
    answer('missing', false)
    sound.playWrong()
  }
  later(ok ? 900 : 1500, () => {
    if (index.value + 1 >= questions.value.length) {
      passed.value = correctCount.value >= 4
      finishLevel('missing', level.value, passed.value)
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
  markPlayed('missing')
  const best = state.value.stats.missing.bestLevel
  startLevel(best >= maxLevel ? maxLevel : best + 1)
})
</script>
