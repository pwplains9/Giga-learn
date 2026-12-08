<template>
  <GameShell
    title="Найди пару"
    :kicker="kicker"
    :step="matchedPairs"
    :total="pairCount"
    :level="level"
    @easier="startLevel(level - 1)"
  >
    <RoundSummary
      v-if="phase === 'summary'"
      :passed="true"
      :correct="pairCount"
      :total="pairCount"
      :bonus="2"
      :level="level"
      :max-level="maxLevel"
      headline="Все пары собраны"
      @again="startLevel(level)"
      @next="startLevel(level + 1)"
      @home="navigateTo('/')"
    />

    <template v-else>
      <p class="mb-4 text-center text-2xl">
        Найди двух одинаковых зверей
      </p>
      <div
        class="grid gap-3"
        :class="pairCount > 4 ? 'grid-cols-4' : 'grid-cols-3'"
      >
        <button
          v-for="card in deck"
          :key="card.uid"
          type="button"
          class="card3d aspect-square"
          :class="{ 'is-flipped': card.open || card.matched }"
          :aria-label="card.open || card.matched ? animalById(card.animalId).alt : 'Закрытая карточка'"
          @click="flip(card)"
        >
          <span class="card3d-inner">
            <span class="card-face card-back">
              <AppIcon name="paw" :size="32" />
            </span>
            <span class="card-face card-front">
              <img :src="animalById(card.animalId).src" alt="" class="h-full w-full object-cover" />
            </span>
          </span>
        </button>
      </div>
    </template>
  </GameShell>
</template>

<script setup lang="ts">
import { animalById, animals, type AnimalId } from '~/data/animals'
import { memoryLevelNames } from '~/data/games'
import { shuffle } from '~/utils/random'

interface MemoryCard {
  uid: string
  animalId: AnimalId
  open: boolean
  matched: boolean
}

const pairCounts = [3, 4, 6, 8]
const maxLevel = 4
const { markPlayed, answer, finishLevel, state } = useProgress()
const sound = useSound()
const { celebrate } = useCelebration()
const { later, cancel, flush } = useDelay()

const level = ref(1)
const round = ref(0)
const deck = ref<MemoryCard[]>([])
const busy = ref(false)
const phase = ref<'play' | 'summary'>('play')

const pairCount = computed(() => pairCounts[level.value - 1] ?? 3)
const matchedPairs = computed(() => deck.value.filter(card => card.matched).length / 2)
const kicker = computed(() => `Уровень ${level.value} · ${memoryLevelNames[level.value - 1]}`)

function startLevel(nextLevel: number) {
  cancel()
  busy.value = false
  level.value = Math.min(maxLevel, Math.max(1, nextLevel))
  round.value += 1
  const picks = shuffle(animals).slice(0, pairCounts[level.value - 1])
  const stamp = round.value
  deck.value = shuffle(picks.flatMap(animal => ([
    { uid: `${stamp}-${animal.id}-a`, animalId: animal.id, open: false, matched: false },
    { uid: `${stamp}-${animal.id}-b`, animalId: animal.id, open: false, matched: false },
  ])))
  phase.value = 'play'
}

function closeUnmatched() {
  for (const item of deck.value) {
    if (item.open && !item.matched) item.open = false
  }
  busy.value = false
}

function flip(card: MemoryCard) {
  if (phase.value !== 'play' || card.matched) return
  if (busy.value) {
    if (!flush()) closeUnmatched()
    return
  }
  if (card.open) return
  sound.playTap()
  card.open = true
  const opened = deck.value.filter(item => item.open && !item.matched)
  if (opened.length < 2) return
  const [first, second] = opened
  if (!first || !second) return
  busy.value = true
  if (first.animalId === second.animalId) {
    first.matched = true
    second.matched = true
    answer('memory', true)
    sound.playCorrect()
    busy.value = false
    if (deck.value.every(item => item.matched)) {
      finishLevel('memory', level.value, true)
      sound.playWin()
      celebrate('win')
      later(500, () => {
        phase.value = 'summary'
      })
    }
    return
  }
  later(750, () => {
    first.open = false
    second.open = false
    busy.value = false
  })
}

onMounted(() => {
  markPlayed('memory')
  const best = state.value.stats.memory.bestLevel
  startLevel(best >= maxLevel ? maxLevel : best + 1)
})
</script>
