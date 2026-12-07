<template>
  <GameShell
    title="Чёт и нечёт"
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
          {{ current.prompt }}
        </h2>
        <p class="mt-4 text-4xl tabular-nums leading-none">
          {{ current.display }}
        </p>
        <p class="mt-4 h-8 text-lg leading-8 text-mute">
          {{ current.hint }}
        </p>
      </section>

      <p class="mt-4 h-8 text-center text-xl leading-8" aria-live="polite">
        <span v-if="picked" :class="picked === current.answer ? 'text-accent' : 'text-danger'">{{ picked === current.answer ? 'Верно' : 'Почти' }}</span>
      </p>

      <div class="mx-auto grid max-w-lg grid-cols-2 gap-3" :class="picked ? 'pointer-events-none' : ''">
        <PressButton
          v-for="option in choices"
          :key="option.id"
          class="h-20 text-2xl"
          :class="optionClass(option.id)"
          @click="choose(option.id)"
        >
          {{ option.label }}
        </PressButton>
      </div>
    </template>
  </GameShell>
</template>

<script setup lang="ts">
import { parityLevelNames } from '~/data/games'
import { makeParityRound, type ParityQuestion } from '~/utils/questions'

useHead({ title: 'Чёт и нечёт — Зверушки' })

const maxLevel = 4
const roundSize = 5
const choices = [
  { id: 'even' as const, label: 'Чётное' },
  { id: 'odd' as const, label: 'Нечётное' },
]
const { markPlayed, answer, finishLevel, state } = useProgress()
const sound = useSound()
const { celebrate } = useCelebration()
const { later, cancel } = useDelay()

const level = ref(1)
const questions = ref<ParityQuestion[]>([])
const index = ref(0)
const picked = ref<'even' | 'odd' | null>(null)
const correctCount = ref(0)
const phase = ref<'play' | 'summary'>('play')
const passed = ref(false)

const current = computed(() => questions.value[index.value])
const kicker = computed(() => `2–3 класс · Уровень ${level.value} · ${parityLevelNames[level.value - 1]}`)
const headline = computed(() => {
  if (!passed.value) return 'Почти'
  if (correctCount.value === roundSize) return 'Пять из пяти'
  return 'Верно'
})

function optionClass(option: 'even' | 'odd') {
  if (!picked.value || !current.value) return ''
  if (option === current.value.answer) return 'is-right'
  if (option === picked.value) return 'is-wrong'
  return 'opacity-50'
}

function startLevel(nextLevel: number) {
  cancel()
  level.value = Math.min(maxLevel, Math.max(1, nextLevel))
  questions.value = makeParityRound(level.value, roundSize)
  index.value = 0
  picked.value = null
  correctCount.value = 0
  passed.value = false
  phase.value = 'play'
}

function choose(option: 'even' | 'odd') {
  if (!current.value || picked.value) return
  picked.value = option
  const ok = option === current.value.answer
  if (ok) {
    correctCount.value += 1
    answer('parity', true)
    sound.playCorrect()
  }
  else {
    answer('parity', false)
    sound.playWrong()
  }
  later(ok ? 900 : 1500, () => {
    if (index.value + 1 >= questions.value.length) {
      passed.value = correctCount.value >= 4
      finishLevel('parity', level.value, passed.value)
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
  markPlayed('parity')
  const best = state.value.stats.parity.bestLevel
  startLevel(best >= maxLevel ? maxLevel : best + 1)
})
</script>
