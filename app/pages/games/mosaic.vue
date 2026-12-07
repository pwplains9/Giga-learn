<template>
  <RelaxShell
    title="Пазл"
    :kicker="kicker"
    :step="placedCount"
    :total="pieces.length"
    :level="level"
    :max-level="maxLevel"
    :phase="phase"
    @easier="onEasier"
    @again="onAgain"
    @next="onNext"
  >
    <img src="/world/clearing.jpg" alt="Собранная поляна" class="story-frame mb-4 h-24 w-full object-cover object-left" />
    <div
      class="story-frame grid overflow-hidden"
      :style="{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, aspectRatio: '16 / 9' }"
    >
      <button
        v-for="slot in slots"
        :key="slot"
        type="button"
        class="relative min-h-12 border border-[#f6e7c4]"
        :data-slot="slot"
        :aria-label="placed.has(slot) ? 'Кусочек на месте' : 'Пустая клетка'"
        @click="tapSlot(slot)"
      >
        <span
          v-if="placed.has(slot)"
          class="absolute inset-0"
          :style="sliceStyle(slot)"
        />
      </button>
    </div>
    <div class="mt-4 grid grid-cols-3 gap-3">
      <button
        v-for="piece in tray"
        :key="piece"
        type="button"
        class="tile aspect-video p-0"
        :class="piece === selected ? 'ring-4 ring-accent' : ''"
        :style="sliceStyle(piece)"
        aria-label="Кусочек картинки"
        @pointerdown="startDrag($event, piece)"
        @pointermove="moveDrag"
        @pointerup="endDrag"
        @pointercancel="endDrag"
      />
    </div>
    <div
      v-if="drag"
      class="pointer-events-none fixed z-20 aspect-video w-24 rounded-lg border-[3px] border-white"
      :style="{ ...sliceStyle(drag.id), left: `${drag.x - 48}px`, top: `${drag.y - 36}px` }"
    />
  </RelaxShell>
</template>

<script setup lang="ts">
import { mosaicLevelNames } from '~/data/games'
import { shuffle } from '~/utils/random'

const { level, phase, maxLevel, boot, complete, again, next, easier } = useRelax('mosaic', 3)
const sound = useSound()
const pieces = ref<string[]>([])
const placed = ref(new Set<string>())
const selected = ref('')
const drag = ref<{ id: string, x: number, y: number } | null>(null)

const rows = computed(() => level.value >= 3 ? 3 : 2)
const cols = computed(() => level.value === 1 ? 2 : 3)
const slots = computed(() => {
  const list: string[] = []
  for (let row = 0; row < rows.value; row += 1) {
    for (let col = 0; col < cols.value; col += 1) list.push(`${row}-${col}`)
  }
  return list
})
const tray = computed(() => pieces.value.filter(id => !placed.value.has(id)))
const placedCount = computed(() => placed.value.size)
const kicker = computed(() => `Развлечение · Уровень ${level.value} · ${mosaicLevelNames[level.value - 1]}`)

function sliceStyle(id: string) {
  const [row, col] = id.split('-').map(Number)
  const x = cols.value === 1 ? 0 : (col! / (cols.value - 1)) * 100
  const y = rows.value === 1 ? 0 : (row! / (rows.value - 1)) * 100
  return {
    backgroundImage: 'url(/world/clearing.jpg)',
    backgroundSize: `${cols.value * 100}% ${rows.value * 100}%`,
    backgroundPosition: `${x}% ${y}%`,
  }
}

function setup() {
  placed.value = new Set()
  pieces.value = shuffle(slots.value)
  selected.value = ''
  drag.value = null
}

function tryPlace(pieceId: string, slotId: string) {
  if (pieceId !== slotId || placed.value.has(pieceId)) return
  placed.value = new Set([...placed.value, pieceId])
  selected.value = ''
  sound.playTap()
  if (placed.value.size === slots.value.length) complete()
}

function tapSlot(slotId: string) {
  if (selected.value) tryPlace(selected.value, slotId)
}

function startDrag(event: PointerEvent, id: string) {
  selected.value = id
  ;(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId)
  drag.value = { id, x: event.clientX, y: event.clientY }
}

function moveDrag(event: PointerEvent) {
  if (!drag.value) return
  drag.value = { id: drag.value.id, x: event.clientX, y: event.clientY }
}

function endDrag(event: PointerEvent) {
  if (!drag.value) return
  const id = drag.value.id
  drag.value = null
  const target = document.elementFromPoint(event.clientX, event.clientY)
  const slot = target?.closest('[data-slot]')?.getAttribute('data-slot')
  if (slot) tryPlace(id, slot)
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
