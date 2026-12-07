<template>
  <RelaxShell
    title="Рисовалка"
    :kicker="kicker"
    :step="drawn ? 1 : 0"
    :total="1"
    :level="level"
    :max-level="maxLevel"
    :phase="phase"
    @easier="onEasier"
    @again="onAgain"
    @next="onNext"
  >
    <canvas
      ref="board"
      class="story-frame h-64 w-full touch-none sm:h-80"
      @pointerdown="down"
      @pointermove="move"
      @pointerup="up"
      @pointerleave="up"
    />
    <div class="mt-4 flex items-center gap-3">
      <button
        v-for="swatch in paints"
        :key="swatch.hex"
        type="button"
        class="h-12 w-12 shrink-0 rounded-full border-[3px]"
        :style="{ background: swatch.hex }"
        :class="swatch.hex === color && !eraser ? 'border-ink' : 'border-[#e7c98a]'"
        :aria-label="swatch.name"
        @click="pick(swatch.hex)"
      />
      <button
        type="button"
        class="press h-12 shrink-0 px-4 text-base"
        :class="eraser ? 'press-primary' : ''"
        @click="eraser = true"
      >
        Ластик
      </button>
    </div>
    <div class="mt-3 flex gap-3">
      <button
        v-for="brush in brushes"
        :key="brush.size"
        type="button"
        class="press h-12 flex-1"
        :class="brush.size === size ? 'press-primary' : ''"
        :aria-label="brush.name"
        @click="size = brush.size"
      >
        <span class="rounded-full bg-ink" :style="{ width: `${brush.size}px`, height: `${brush.size}px` }" />
      </button>
      <button type="button" class="press h-12 px-4" @click="clearBoard">
        Чистый лист
      </button>
    </div>
    <button
      type="button"
      class="press press-primary mt-4 h-14 w-full text-xl"
      :disabled="!drawn"
      :class="drawn ? '' : 'opacity-50'"
      @click="complete()"
    >
      Готово
    </button>
  </RelaxShell>
</template>

<script setup lang="ts">
import { doodleLevelNames } from '~/data/games'

const papers = ['#fff8ee', '#e7f3ec', '#d7ebf7']
const paints = [
  { hex: '#241f1c', name: 'Чёрный' },
  { hex: '#f26b5b', name: 'Красный' },
  { hex: '#f2c14e', name: 'Жёлтый' },
  { hex: '#1b6b3a', name: 'Зелёный' },
  { hex: '#3d7ea6', name: 'Синий' },
  { hex: '#7a5c3c', name: 'Коричневый' },
]
const brushes = [
  { size: 8, name: 'Тонкая линия' },
  { size: 16, name: 'Средняя линия' },
  { size: 28, name: 'Толстая линия' },
]

const { level, phase, maxLevel, boot, complete, again, next, easier } = useRelax('doodle', 3)
const board = ref<HTMLCanvasElement | null>(null)
const color = ref(paints[1]!.hex)
const eraser = ref(false)
const size = ref(16)
const drawn = ref(false)
const drawing = ref(false)
const last = ref({ x: 0, y: 0 })

const paper = computed(() => papers[level.value - 1] ?? papers[0]!)
const kicker = computed(() => `Развлечение · Уровень ${level.value} · ${doodleLevelNames[level.value - 1]}`)

function context() {
  const canvas = board.value
  if (!canvas) return null
  return canvas.getContext('2d')
}

function resize() {
  const canvas = board.value
  const ctx = context()
  if (!canvas || !ctx) return
  const rect = canvas.getBoundingClientRect()
  const ratio = window.devicePixelRatio || 1
  canvas.width = Math.max(1, Math.floor(rect.width * ratio))
  canvas.height = Math.max(1, Math.floor(rect.height * ratio))
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
  ctx.fillStyle = paper.value
  ctx.fillRect(0, 0, rect.width, rect.height)
  drawn.value = false
}

function point(event: PointerEvent) {
  const rect = board.value!.getBoundingClientRect()
  return { x: event.clientX - rect.left, y: event.clientY - rect.top }
}

function down(event: PointerEvent) {
  drawing.value = true
  last.value = point(event)
  const ctx = context()
  if (!ctx) return
  ctx.beginPath()
  ctx.fillStyle = eraser.value ? paper.value : color.value
  ctx.arc(last.value.x, last.value.y, size.value / 2, 0, Math.PI * 2)
  ctx.fill()
  drawn.value = true
}

function move(event: PointerEvent) {
  if (!drawing.value) return
  const ctx = context()
  if (!ctx) return
  const nextPoint = point(event)
  ctx.strokeStyle = eraser.value ? paper.value : color.value
  ctx.lineWidth = size.value
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.beginPath()
  ctx.moveTo(last.value.x, last.value.y)
  ctx.lineTo(nextPoint.x, nextPoint.y)
  ctx.stroke()
  last.value = nextPoint
  drawn.value = true
}

function up() {
  drawing.value = false
}

function pick(swatch: string) {
  color.value = swatch
  eraser.value = false
}

function clearBoard() {
  resize()
}

function prepare() {
  nextTick(() => resize())
}

function onEasier() {
  easier()
  prepare()
}

function onAgain() {
  again()
  prepare()
}

function onNext() {
  next()
  prepare()
}

watch(phase, (value) => {
  if (value === 'play') prepare()
})

onMounted(() => {
  boot()
  prepare()
})
</script>
