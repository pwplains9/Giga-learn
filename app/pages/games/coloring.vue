<template>
  <RelaxShell
    title="Раскраска"
    :kicker="kicker"
    :step="filled"
    :total="regions.length"
    :level="level"
    :max-level="maxLevel"
    :phase="phase"
    @easier="onEasier"
    @again="onAgain"
    @next="onNext"
  >
    <section class="panel p-4 sm:p-6">
      <svg viewBox="0 0 200 220" class="mx-auto h-64 w-full sm:h-80" role="img" :aria-label="pictureName">
        <template v-if="level === 1">
          <rect data-part="grass" x="0" y="168" width="200" height="52" @click="paint('grass')" />
          <rect data-part="stem" x="94" y="108" width="14" height="68" rx="7" @click="paint('stem')" />
          <ellipse data-part="leaf" cx="78" cy="142" rx="28" ry="14" transform="rotate(-30 78 142)" @click="paint('leaf')" />
          <ellipse data-part="petal1" cx="100" cy="78" rx="22" ry="34" @click="paint('petal1')" />
          <ellipse data-part="petal2" cx="100" cy="78" rx="22" ry="34" transform="rotate(72 100 78)" @click="paint('petal2')" />
          <ellipse data-part="petal3" cx="100" cy="78" rx="22" ry="34" transform="rotate(144 100 78)" @click="paint('petal3')" />
          <ellipse data-part="petal4" cx="100" cy="78" rx="22" ry="34" transform="rotate(216 100 78)" @click="paint('petal4')" />
          <ellipse data-part="petal5" cx="100" cy="78" rx="22" ry="34" transform="rotate(288 100 78)" @click="paint('petal5')" />
          <circle data-part="center" cx="100" cy="78" r="16" @click="paint('center')" />
        </template>
        <template v-else-if="level === 2">
          <ellipse data-part="tail" cx="46" cy="150" rx="34" ry="16" transform="rotate(-40 46 150)" @click="paint('tail')" />
          <ellipse data-part="body" cx="108" cy="158" rx="58" ry="46" @click="paint('body')" />
          <ellipse data-part="belly" cx="112" cy="170" rx="32" ry="26" @click="paint('belly')" />
          <circle data-part="head" cx="118" cy="86" r="48" @click="paint('head')" />
          <ellipse data-part="ear" cx="82" cy="48" rx="14" ry="20" @click="paint('ear')" />
          <ellipse data-part="ear" cx="154" cy="48" rx="14" ry="20" @click="paint('ear')" />
          <ellipse data-part="mask" cx="100" cy="92" rx="16" ry="14" @click="paint('mask')" />
          <ellipse data-part="mask" cx="136" cy="92" rx="16" ry="14" @click="paint('mask')" />
          <path data-part="scarf" d="M78 118 Q118 150 158 118 L150 132 Q118 158 86 132 Z" @click="paint('scarf')" />
        </template>
        <template v-else>
          <ellipse data-part="wing1" cx="62" cy="78" rx="48" ry="32" transform="rotate(-24 62 78)" @click="paint('wing1')" />
          <ellipse data-part="wing2" cx="138" cy="78" rx="48" ry="32" transform="rotate(24 138 78)" @click="paint('wing2')" />
          <ellipse data-part="wing3" cx="70" cy="128" rx="40" ry="26" transform="rotate(20 70 128)" @click="paint('wing3')" />
          <ellipse data-part="wing4" cx="130" cy="128" rx="40" ry="26" transform="rotate(-20 130 128)" @click="paint('wing4')" />
          <ellipse data-part="body" cx="100" cy="110" rx="12" ry="42" @click="paint('body')" />
          <circle data-part="spot" cx="100" cy="64" r="10" @click="paint('spot')" />
        </template>
      </svg>
    </section>

    <div class="mt-4 grid grid-cols-6 gap-3">
      <button
        v-for="swatch in paints"
        :key="swatch"
        type="button"
        class="h-14 rounded-lg border-[3px]"
        :style="{ background: swatch }"
        :class="swatch === color ? 'border-ink' : 'border-[#e7c98a]'"
        :aria-label="`Краска ${swatch}`"
        @click="color = swatch"
      />
    </div>
    <button
      type="button"
      class="press press-primary mt-4 h-14 w-full text-xl"
      :disabled="filled < regions.length"
      :class="filled < regions.length ? 'opacity-50' : ''"
      @click="complete()"
    >
      Готово
    </button>
  </RelaxShell>
</template>

<script setup lang="ts">
import { coloringLevelNames } from '~/data/games'

const paints = ['#f26b5b', '#f2c14e', '#7bc47f', '#7eb6e0', '#c58ad4', '#8d5a3c']
const pictures = [
  ['grass', 'stem', 'leaf', 'petal1', 'petal2', 'petal3', 'petal4', 'petal5', 'center'],
  ['tail', 'body', 'belly', 'head', 'ear', 'mask', 'scarf'],
  ['wing1', 'wing2', 'wing3', 'wing4', 'body', 'spot'],
]
const names = ['Цветок', 'Рики', 'Бабочка']

const { level, phase, maxLevel, boot, complete, again, next, easier } = useRelax('coloring', 3)
const color = ref(paints[0]!)
const fills = ref<Record<string, string>>({})

const regions = computed(() => pictures[level.value - 1] ?? pictures[0]!)
const filled = computed(() => regions.value.filter(id => fills.value[id]).length)
const pictureName = computed(() => names[level.value - 1] ?? 'Картинка')
const kicker = computed(() => `Развлечение · Уровень ${level.value} · ${coloringLevelNames[level.value - 1]}`)

function paint(id: string) {
  fills.value = { ...fills.value, [id]: color.value }
  paintNodes()
}

function paintNodes() {
  const nodes = document.querySelectorAll('[data-part]')
  nodes.forEach((node) => {
    const id = node.getAttribute('data-part')
    const svg = node as SVGElement
    svg.style.fill = (id && fills.value[id]) || '#fffdf8'
    svg.style.stroke = '#c4a574'
    svg.style.strokeWidth = '3'
    svg.style.cursor = 'pointer'
  })
}

function setup() {
  fills.value = {}
  nextTick(() => paintNodes())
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

watch(level, () => nextTick(() => paintNodes()))

onMounted(() => {
  boot()
  setup()
})
</script>

<style scoped>
svg :deep([data-part]) {
  fill: #fffdf8;
  stroke: #c4a574;
  stroke-width: 3;
  cursor: pointer;
}
</style>
