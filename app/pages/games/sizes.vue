<template>
  <GameShell
    title="Кто больше?"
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
          Кто больше?
        </h2>
        <p class="mt-2 h-8 text-lg leading-8 text-mute">
          Кто из них крупнее
        </p>
      </section>

      <p class="mt-4 h-8 text-center text-xl leading-8" aria-live="polite">
        <span v-if="picked" :class="picked === current.answer ? 'text-accent' : 'text-danger'">{{ picked === current.answer ? 'Верно' : 'Почти' }}</span>
      </p>

      <div class="grid grid-cols-2 gap-3" :class="picked ? 'pointer-events-none' : ''">
        <button
          v-for="side in sides"
          :key="side"
          type="button"
          class="tile overflow-hidden"
          :class="sideClass(side)"
          :aria-label="animalById(side).alt"
          @click="choose(side)"
        >
          <img :src="animalById(side).src" alt="" class="aspect-square w-full object-cover" />
        </button>
      </div>
    </template>
  </GameShell>
</template>

<script setup lang="ts">
import { animalById, type AnimalId } from '~/data/animals'
import { sizeLevelNames } from '~/data/games'
import { makeSizeRound, type SizeQuestion } from '~/utils/questions'

useHead({ title: 'Кто больше? — Зверушки' })

const maxLevel = 3
const roundSize = 5
const { markPlayed, answer, finishLevel, state } = useProgress()
const sound = useSound()
const { celebrate } = useCelebration()
const { later, cancel } = useDelay()

const level = ref(1)
const questions = ref<SizeQuestion[]>([])
const index = ref(0)
const picked = ref<AnimalId | null>(null)
const correctCount = ref(0)
const phase = ref<'play' | 'summary'>('play')
const passed = ref(false)

const current = computed(() => questions.value[index.value])
const sides = computed(() => current.value ? [current.value.left, current.value.right] : [])
const kicker = computed(() => `Уровень ${level.value} · ${sizeLevelNames[level.value - 1]}`)
const headline = computed(() => {
  if (!passed.value) return 'Почти'
  if (correctCount.value === roundSize) return 'Пять из пяти'
  return 'Верно'
})

function sideClass(side: AnimalId) {
  if (!picked.value || !current.value) return ''
  if (side === current.value.answer) return 'is-right'
  if (side === picked.value) return 'is-wrong'
  return 'opacity-50'
}

function startLevel(nextLevel: number) {
  cancel()
  level.value = Math.min(maxLevel, Math.max(1, nextLevel))
  questions.value = makeSizeRound(level.value, roundSize)
  index.value = 0
  picked.value = null
  correctCount.value = 0
  passed.value = false
  phase.value = 'play'
}

function choose(side: AnimalId) {
  if (!current.value || picked.value) return
  picked.value = side
  const ok = side === current.value.answer
  if (ok) {
    correctCount.value += 1
    answer('sizes', true)
    sound.playCorrect()
  }
  else {
    answer('sizes', false)
    sound.playWrong()
  }
  later(ok ? 900 : 1500, () => {
    if (index.value + 1 >= questions.value.length) {
      passed.value = correctCount.value >= 4
      finishLevel('sizes', level.value, passed.value)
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
  markPlayed('sizes')
  const best = state.value.stats.sizes.bestLevel
  startLevel(best >= maxLevel ? maxLevel : best + 1)
})
</script>
