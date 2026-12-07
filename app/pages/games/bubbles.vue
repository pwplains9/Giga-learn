<template>
  <RelaxShell
    title="Пузыри"
    :kicker="kicker"
    :step="popped"
    :total="bubbles.length"
    :level="level"
    :max-level="maxLevel"
    :phase="phase"
    @easier="onEasier"
    @again="onAgain"
    @next="onNext"
  >
    <section class="panel relative h-80 overflow-hidden sm:h-96">
      <button
        v-for="bubble in bubbles"
        :key="bubble.id"
        type="button"
        class="absolute"
        :style="{ left: `${bubble.x}%`, top: `${bubble.y}%`, width: `${bubble.size}px`, height: `${bubble.size}px` }"
        :class="bubble.gone ? 'pointer-events-none' : ''"
        aria-label="Лопнуть пузырь"
        @click="pop(bubble.id)"
      >
        <span
          class="bubble-float block h-full w-full rounded-full border-2 border-white/80 transition duration-200"
          :class="bubble.popping ? 'scale-0 opacity-0' : ''"
          :style="{ background: `radial-gradient(circle at 32% 28%, #fff, ${bubble.color} 46%, ${bubble.color})` }"
        />
      </button>
    </section>
    <p class="mt-4 text-center text-lg text-mute">
      Нажимай на пузыри
    </p>
  </RelaxShell>
</template>

<script setup lang="ts">
import { bubbleLevelNames } from '~/data/games'

const counts = [6, 9, 12]
const spots = [
  [8, 14], [36, 8], [62, 16], [82, 10],
  [14, 42], [42, 36], [68, 44], [86, 34],
  [6, 68], [32, 64], [56, 70], [78, 62],
]
const paints = ['#f7b7c3', '#f3d48a', '#b7e0c2', '#b9d7f2', '#d7c4f2', '#f6c9a8']

interface Bubble {
  id: number
  x: number
  y: number
  size: number
  color: string
  popping: boolean
  gone: boolean
}

const { level, phase, maxLevel, boot, complete, again, next, easier } = useRelax('bubbles', 3)
const sound = useSound()
const { later, cancel } = useDelay()
const bubbles = ref<Bubble[]>([])

const popped = computed(() => bubbles.value.filter(item => item.gone).length)
const kicker = computed(() => `Развлечение · Уровень ${level.value} · ${bubbleLevelNames[level.value - 1]}`)

function setup() {
  cancel()
  const count = counts[level.value - 1] ?? 6
  bubbles.value = spots.slice(0, count).map((spot, index) => ({
    id: index,
    x: spot[0]!,
    y: spot[1]!,
    size: 68 + (index % 3) * 12,
    color: paints[index % paints.length]!,
    popping: false,
    gone: false,
  }))
}

function pop(id: number) {
  const bubble = bubbles.value.find(item => item.id === id)
  if (!bubble || bubble.popping || bubble.gone) return
  bubble.popping = true
  sound.playPop()
  later(200, () => {
    bubble.gone = true
    if (bubbles.value.every(item => item.gone)) complete()
  })
}

function onEasier() {
  easier()
  setup()
}

function onAgain() {
  again()
  setup()
}

function onNext() {
  next()
  setup()
}

onMounted(() => {
  boot()
  setup()
})
</script>
