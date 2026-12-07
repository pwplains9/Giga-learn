<template>
  <GameShell
    :title="modeTitle"
    :kicker="kicker"
    :step="mode ? (phase === 'play' ? index + 1 : roundSize) : 0"
    :total="mode ? roundSize : 0"
    :level="level"
    @easier="startLevel(level - 1)"
  >
    <div v-if="!mode" class="grid gap-4">
      <p class="text-center text-2xl">
        Как будем играть?
      </p>
      <button type="button" class="panel flex items-center gap-4 p-6 text-left" @click="begin('word')">
        <img src="/animals/cat.jpg" alt="" class="h-20 w-20 shrink-0 rounded-lg object-cover" />
        <span>
          <span class="block text-2xl leading-tight">Как сказать?</span>
          <span class="mt-1 block text-lg text-mute">Услышь слово и выбери его</span>
          <span class="mt-2 block h-5 text-sm text-faint">{{ played('word') ? 'Уже играл' : '' }}</span>
        </span>
      </button>
      <button type="button" class="panel flex items-center gap-4 p-6 text-left" @click="begin('picture')">
        <img src="/animals/fox.jpg" alt="" class="h-20 w-20 shrink-0 rounded-lg object-cover" />
        <span>
          <span class="block text-2xl leading-tight">Кто это?</span>
          <span class="mt-1 block text-lg text-mute">Услышь слово и выбери зверя</span>
          <span class="mt-2 block h-5 text-sm text-faint">{{ played('picture') ? 'Уже играл' : '' }}</span>
        </span>
      </button>
    </div>

    <RoundSummary
      v-else-if="phase === 'summary'"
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

    <template v-else-if="current && animal">
      <section class="panel p-6 text-center">
        <template v-if="mode === 'word'">
          <img :src="animal.src" :alt="animal.alt" class="mx-auto h-40 w-40 rounded-lg object-cover" />
          <p class="mt-4 text-2xl">
            {{ animal.ru }}
          </p>
        </template>
        <template v-else>
          <p class="font-display text-5xl lowercase leading-none">
            {{ animal.en }}
          </p>
        </template>
        <div class="mt-4">
          <PressButton class="text-xl" @click="sound.speak(animal.en)">
            Послушать
          </PressButton>
        </div>
      </section>

      <p class="mt-4 h-8 text-center text-xl leading-8" aria-live="polite">
        <span v-if="picked" :class="picked === current.animalId ? 'text-accent' : 'text-danger'">{{ picked === current.animalId ? 'Верно' : 'Почти' }}</span>
      </p>

      <div v-if="mode === 'word'" class="grid gap-3" :class="picked ? 'pointer-events-none' : ''">
        <PressButton
          v-for="option in current.options"
          :key="option"
          class="h-20 text-3xl lowercase"
          :class="optionClass(option)"
          @click="choose(option)"
        >
          {{ animalById(option).en }}
        </PressButton>
      </div>
      <div
        v-else
        class="mx-auto grid w-full gap-3"
        :class="[
          picked ? 'pointer-events-none' : '',
          current.options.length === 2 ? 'max-w-lg grid-cols-2' : 'grid-cols-3',
        ]"
      >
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

      <button type="button" class="mt-6 block w-full text-center text-base text-mute underline decoration-1 underline-offset-4" @click="leaveMode">
        Другой способ
      </button>
    </template>
  </GameShell>
</template>

<script setup lang="ts">
import { animalById, type AnimalId } from '~/data/animals'
import { englishLevelNames } from '~/data/games'
import type { EnglishMode } from '~/types/player'
import { makeEnglishRound, type EnglishQuestion } from '~/utils/questions'

useHead({ title: 'Зверята по-английски — Зверушки' })

const maxLevel = 6
const roundSize = 5
const { markPlayed, markEnglishMode, answer, finishLevel, state } = useProgress()
const sound = useSound()
const { celebrate } = useCelebration()
const { later, cancel } = useDelay()

const mode = ref<EnglishMode | null>(null)
const level = ref(1)
const questions = ref<EnglishQuestion[]>([])
const index = ref(0)
const picked = ref<AnimalId | null>(null)
const correctCount = ref(0)
const phase = ref<'play' | 'summary'>('play')
const passed = ref(false)

const current = computed(() => questions.value[index.value])
const animal = computed(() => current.value ? animalById(current.value.animalId) : null)
const kicker = computed(() => mode.value ? `Уровень ${level.value} · ${englishLevelNames[level.value - 1]}` : 'English')
const modeTitle = computed(() => mode.value === 'picture' ? 'Кто это?' : mode.value === 'word' ? 'Как сказать?' : 'Зверята')
const headline = computed(() => {
  if (!passed.value) return 'Почти'
  if (correctCount.value === roundSize) return 'Пять из пяти'
  return 'Верно'
})

function played(kind: EnglishMode) {
  return state.value.englishModes.includes(kind)
}

function optionClass(option: AnimalId) {
  if (!picked.value || !current.value) return ''
  if (option === current.value.animalId) return 'is-right'
  if (option === picked.value) return 'is-wrong'
  return 'opacity-50'
}

function startLevel(nextLevel: number) {
  cancel()
  level.value = Math.min(maxLevel, Math.max(1, nextLevel))
  questions.value = makeEnglishRound(level.value, roundSize)
  index.value = 0
  picked.value = null
  correctCount.value = 0
  passed.value = false
  phase.value = 'play'
  const word = animal.value?.en
  if (word) sound.speak(word)
}

function leaveMode() {
  cancel()
  mode.value = null
}

function begin(kind: EnglishMode) {
  mode.value = kind
  markEnglishMode(kind)
  const best = state.value.stats.english.bestLevel
  startLevel(best >= maxLevel ? maxLevel : Math.max(best + 1, 1))
}

function choose(option: AnimalId) {
  if (!current.value || picked.value) return
  picked.value = option
  const ok = option === current.value.animalId
  if (ok) {
    correctCount.value += 1
    answer('english', true)
    sound.playCorrect()
    sound.speak(animalById(option).en)
  }
  else {
    answer('english', false)
    sound.playWrong()
    sound.speak(animalById(current.value.animalId).en)
  }
  later(ok ? 1100 : 1700, () => {
    if (index.value + 1 >= questions.value.length) {
      passed.value = correctCount.value >= 4
      finishLevel('english', level.value, passed.value)
      if (passed.value) {
        sound.playWin()
        celebrate('win')
      }
      phase.value = 'summary'
      return
    }
    index.value += 1
    picked.value = null
    const word = animal.value?.en
    if (word) sound.speak(word)
  })
}

onMounted(() => {
  markPlayed('english')
})
</script>
