<template>
  <RelaxShell
    title="Наклейки"
    :kicker="kicker"
    :step="Math.min(placed.length, goal)"
    :total="goal"
    :level="level"
    :max-level="maxLevel"
    :phase="phase"
    @easier="onEasier"
    @again="onAgain"
    @next="onNext"
  >
    <button
      type="button"
      class="story-frame relative block h-64 w-full overflow-hidden sm:h-80"
      aria-label="Поляна для наклеек"
      @click="place"
    >
      <img src="/world/clearing.jpg" alt="" class="h-full w-full object-cover object-left" />
      <span
        v-for="item in placed"
        :key="item.id"
        class="absolute h-14 w-14 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-[3px] border-white shadow"
        :style="{ left: `${item.x}%`, top: `${item.y}%` }"
        @click.stop="remove(item.id)"
      >
        <img :src="item.src" alt="" class="h-full w-full object-cover" />
      </span>
    </button>
    <p class="mt-4 text-center text-lg text-mute">
      Выбери зверя и нажми на поляну. Повторное нажатие снимает наклейку
    </p>
    <div class="mt-4 flex gap-3 overflow-x-auto pb-1">
      <button
        v-for="animal in tray"
        :key="animal.id"
        type="button"
        class="h-16 w-16 shrink-0 overflow-hidden rounded-full border-[3px]"
        :class="animal.id === selected ? 'border-accent' : 'border-[#e7c98a]'"
        :aria-label="animal.alt"
        @click="selected = animal.id"
      >
        <img :src="animal.src" alt="" class="h-full w-full object-cover" />
      </button>
    </div>
    <button
      type="button"
      class="press press-primary mt-4 h-14 w-full text-xl"
      :disabled="placed.length < goal"
      :class="placed.length < goal ? 'opacity-50' : ''"
      @click="complete()"
    >
      Готово
    </button>
  </RelaxShell>
</template>

<script setup lang="ts">
import { animalById } from '~/data/animals'
import { stickerLevelNames } from '~/data/games'

const sets = [
  ['fox', 'bunny', 'owl', 'duck'],
  ['fox', 'bunny', 'owl', 'duck', 'frog', 'hedgehog'],
  ['fox', 'bunny', 'owl', 'duck', 'frog', 'hedgehog', 'bear', 'squirrel'],
] as const
const goals = [3, 5, 6]

interface Sticker {
  id: number
  src: string
  x: number
  y: number
}

const { level, phase, maxLevel, boot, complete, again, next, easier } = useRelax('stickers', 3)
const selected = ref<string>('')
const placed = ref<Sticker[]>([])
let nextId = 1

const tray = computed(() => (sets[level.value - 1] ?? sets[0]).map(id => animalById(id)))
const goal = computed(() => goals[level.value - 1] ?? 3)
const kicker = computed(() => `Развлечение · Уровень ${level.value} · ${stickerLevelNames[level.value - 1]}`)

function setup() {
  placed.value = []
  selected.value = tray.value[0]?.id ?? ''
}

function place(event: MouseEvent) {
  if (!selected.value || placed.value.length >= 12) return
  const scene = event.currentTarget as HTMLElement
  const rect = scene.getBoundingClientRect()
  const animal = animalById(selected.value)
  placed.value = [...placed.value, {
    id: nextId,
    src: animal.src,
    x: ((event.clientX - rect.left) / rect.width) * 100,
    y: ((event.clientY - rect.top) / rect.height) * 100,
  }]
  nextId += 1
}

function remove(id: number) {
  placed.value = placed.value.filter(item => item.id !== id)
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
