<template>
  <RelaxShell
    title="Лабиринт"
    :kicker="kicker"
    :step="reached ? 1 : 0"
    :total="1"
    :level="level"
    :max-level="maxLevel"
    :phase="phase"
    @easier="onEasier"
    @again="onAgain"
    @next="onNext"
  >
    <div class="panel p-3">
      <div
        class="grid gap-1"
        :style="{ gridTemplateColumns: `repeat(${width}, minmax(0, 1fr))` }"
      >
        <div
          v-for="cell in cells"
          :key="`${cell.x}-${cell.y}`"
          class="aspect-square rounded"
          :class="cell.wall ? 'bg-[#e7d7b0]' : 'bg-[#fffdf8]'"
        >
          <img
            v-if="cell.x === player.x && cell.y === player.y"
            src="/animals/riki.jpg"
            alt=""
            class="h-full w-full rounded object-cover"
          />
          <span
            v-else-if="cell.goal"
            class="grid h-full w-full place-items-center"
            aria-label="Цветок"
          >
            <span class="h-2/3 w-2/3 rounded-full bg-[#f26b5b]" />
          </span>
        </div>
      </div>
    </div>
    <div class="mx-auto mt-4 grid w-56 grid-cols-3 gap-3">
      <span />
      <button type="button" class="press h-16" aria-label="Вверх" @click="move(0, -1)">
        <AppIcon name="up" />
      </button>
      <span />
      <button type="button" class="press h-16" aria-label="Влево" @click="move(-1, 0)">
        <AppIcon name="left" />
      </button>
      <button type="button" class="press h-16" aria-label="Вниз" @click="move(0, 1)">
        <AppIcon name="down" />
      </button>
      <button type="button" class="press h-16" aria-label="Вправо" @click="move(1, 0)">
        <AppIcon name="right" />
      </button>
    </div>
  </RelaxShell>
</template>

<script setup lang="ts">
import { mazeLevelNames } from '~/data/games'
import { mazeRows, mazeStart } from '~/data/mazes'

const { level, phase, maxLevel, boot, complete, again, next, easier } = useRelax('maze', 3)
const rows = ref(mazeRows(1))
const player = ref({ x: 1, y: 1 })
const reached = ref(false)

const cells = computed(() => rows.value.flat())
const width = computed(() => rows.value[0]?.length ?? 1)
const kicker = computed(() => `Развлечение · Уровень ${level.value} · ${mazeLevelNames[level.value - 1]}`)

function setup() {
  rows.value = mazeRows(level.value)
  player.value = mazeStart(rows.value)
  reached.value = false
}

function cellAt(x: number, y: number) {
  return rows.value[y]?.[x]
}

function move(dx: number, dy: number) {
  if (phase.value !== 'play' || reached.value) return
  const nextCell = cellAt(player.value.x + dx, player.value.y + dy)
  if (!nextCell || nextCell.wall) return
  player.value = { x: nextCell.x, y: nextCell.y }
  if (nextCell.goal) {
    reached.value = true
    complete()
  }
}

function onKey(event: KeyboardEvent) {
  const step: Record<string, [number, number]> = {
    ArrowUp: [0, -1],
    ArrowDown: [0, 1],
    ArrowLeft: [-1, 0],
    ArrowRight: [1, 0],
  }
  const delta = step[event.key]
  if (!delta) return
  event.preventDefault()
  move(delta[0], delta[1])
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
  window.addEventListener('keydown', onKey)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
})
</script>
