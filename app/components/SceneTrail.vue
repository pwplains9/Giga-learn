<template>
  <GameShell
    :title="title"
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
      <section class="panel overflow-hidden p-4 text-center sm:p-6">
        <img
          :src="`/scenes/${scene}-${level}.jpg`"
          alt=""
          class="h-40 w-full rounded-lg object-cover object-left sm:h-52"
        >
        <h2 class="mt-4 font-display text-2xl leading-snug">
          {{ current.prompt }}
        </h2>
        <p v-if="current.display" class="mt-3 text-3xl tabular-nums leading-none">
          {{ current.display }}
        </p>
        <p class="mt-3 h-8 text-lg leading-8 text-mute">
          {{ current.hint }}
        </p>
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
import type { GameId } from '~/types/player'
import type { SceneQuestion } from '~/utils/scenes'

const props = defineProps<{
  title: string
  game: GameId
  grade: string
  scene: string
  levelNames: string[]
  makeRound: (level: number, size: number) => SceneQuestion[]
}>()

useHead({ title: () => `${props.title} — Зверушки` })

const roundSize = 5
const maxLevel = computed(() => props.levelNames.length)
const { markPlayed, answer, finishLevel, state } = useProgress()
const sound = useSound()
const { celebrate } = useCelebration()
const { later, cancel } = useDelay()

const level = ref(1)
const questions = ref<SceneQuestion[]>([])
const index = ref(0)
const picked = ref<number | null>(null)
const correctCount = ref(0)
const phase = ref<'play' | 'summary'>('play')
const passed = ref(false)

const current = computed(() => questions.value[index.value])
const kicker = computed(() => `${props.grade} · Уровень ${level.value} · ${props.levelNames[level.value - 1]}`)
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
  level.value = Math.min(maxLevel.value, Math.max(1, nextLevel))
  questions.value = props.makeRound(level.value, roundSize)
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
    answer(props.game, true)
    sound.playCorrect()
  }
  else {
    answer(props.game, false)
    sound.playWrong()
  }
  later(ok ? 900 : 1500, () => {
    if (index.value + 1 >= questions.value.length) {
      passed.value = correctCount.value >= 4
      finishLevel(props.game, level.value, passed.value)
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
  markPlayed(props.game)
  const best = state.value.stats[props.game].bestLevel
  startLevel(best >= maxLevel.value ? maxLevel.value : best + 1)
})
</script>
