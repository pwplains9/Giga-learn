<template>
  <GameShell
    title="Где больше?"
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
          Где больше?
        </h2>
        <p class="mt-2 h-8 text-lg leading-8 text-mute">
          Нажми на большую кучку
        </p>
      </section>

      <p class="mt-4 h-8 text-center text-xl leading-8" aria-live="polite">
        <span v-if="picked" :class="picked === current.answer ? 'text-accent' : 'text-danger'">{{ picked === current.answer ? 'Верно' : 'Почти' }}</span>
      </p>

      <div class="grid grid-cols-2 gap-3" :class="picked ? 'pointer-events-none' : ''">
        <button
          type="button"
          class="press min-h-40 px-3 py-4"
          :class="sideClass('left')"
          aria-label="Левая кучка"
          @click="choose('left')"
        >
          <AppleBunch :count="current.left" :box="appleBox" />
        </button>
        <button
          type="button"
          class="press min-h-40 px-3 py-4"
          :class="sideClass('right')"
          aria-label="Правая кучка"
          @click="choose('right')"
        >
          <AppleBunch :count="current.right" :box="appleBox" />
        </button>
      </div>
    </template>
  </GameShell>
</template>

<script setup lang="ts">
import { moreLevelNames } from '~/data/games'
import { makeMoreRound, type MoreQuestion } from '~/utils/questions'

useHead({ title: 'Где больше? — Зверушки' })

const maxLevel = 3
const roundSize = 5
const { markPlayed, answer, finishLevel, state } = useProgress()
const sound = useSound()
const { celebrate } = useCelebration()
const { later, cancel } = useDelay()

type Side = 'left' | 'right'

const level = ref(1)
const questions = ref<MoreQuestion[]>([])
const index = ref(0)
const picked = ref<Side | null>(null)
const correctCount = ref(0)
const phase = ref<'play' | 'summary'>('play')
const passed = ref(false)

const current = computed(() => questions.value[index.value])
const appleBox = computed(() => {
  const question = current.value
  if (!question) return 'lg' as const
  const amount = Math.max(question.left, question.right)
  if (amount > 8) return 'sm' as const
  if (amount > 5) return 'md' as const
  return 'lg' as const
})
const kicker = computed(() => `Уровень ${level.value} · ${moreLevelNames[level.value - 1]}`)
const headline = computed(() => {
  if (!passed.value) return 'Почти'
  if (correctCount.value === roundSize) return 'Пять из пяти'
  return 'Верно'
})

function sideClass(side: Side) {
  if (!picked.value || !current.value) return ''
  if (side === current.value.answer) return 'is-right'
  if (side === picked.value) return 'is-wrong'
  return 'opacity-50'
}

function startLevel(nextLevel: number) {
  cancel()
  level.value = Math.min(maxLevel, Math.max(1, nextLevel))
  questions.value = makeMoreRound(level.value, roundSize)
  index.value = 0
  picked.value = null
  correctCount.value = 0
  passed.value = false
  phase.value = 'play'
}

function choose(side: Side) {
  if (!current.value || picked.value) return
  picked.value = side
  const ok = side === current.value.answer
  if (ok) {
    correctCount.value += 1
    answer('more', true)
    sound.playCorrect()
  }
  else {
    answer('more', false)
    sound.playWrong()
  }
  later(ok ? 900 : 1500, () => {
    if (index.value + 1 >= questions.value.length) {
      passed.value = correctCount.value >= 4
      finishLevel('more', level.value, passed.value)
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
  markPlayed('more')
  const best = state.value.stats.more.bestLevel
  startLevel(best >= maxLevel ? maxLevel : best + 1)
})
</script>
