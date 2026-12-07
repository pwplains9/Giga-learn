<template>
  <RelaxShell
    title="Ксилофон"
    :kicker="kicker"
    :step="cursor"
    :total="song.length"
    :level="level"
    :max-level="maxLevel"
    :phase="phase"
    @easier="onEasier"
    @again="onAgain"
    @next="onNext"
  >
    <p class="mb-4 text-center text-lg text-mute">
      Нажми светящуюся планку. Любая нота всё равно звучит
    </p>
    <div class="flex h-64 items-end gap-2 sm:h-80">
      <button
        v-for="(bar, index) in bars"
        :key="bar.name + index"
        type="button"
        class="press min-w-0 flex-1 rounded-t-lg px-0"
        :class="index === song[cursor] ? 'ring-4 ring-accent ring-offset-2' : ''"
        :style="{ height: `${46 + (bars.length - index) * 6}%`, background: bar.color, '--lip': bar.lip }"
        :aria-label="bar.name"
        @click="hit(index)"
      />
    </div>
  </RelaxShell>
</template>

<script setup lang="ts">
import { xylophoneLevelNames } from '~/data/games'

const bars = [
  { name: 'до', freq: 523.25, color: '#f26b5b', lip: '#c44b3d' },
  { name: 'ре', freq: 587.33, color: '#f2a65a', lip: '#c47d3a' },
  { name: 'ми', freq: 659.25, color: '#f2c14e', lip: '#c49a32' },
  { name: 'фа', freq: 698.46, color: '#7bc47f', lip: '#4f9a54' },
  { name: 'соль', freq: 783.99, color: '#7eb6e0', lip: '#4e86b0' },
  { name: 'ля', freq: 880, color: '#6f8fe0', lip: '#4a68b0' },
  { name: 'си', freq: 987.77, color: '#c58ad4', lip: '#9464a8' },
  { name: 'до', freq: 1046.5, color: '#e7a0c4', lip: '#b87498' },
]
const songs = [
  [0, 2, 4, 2],
  [4, 2, 0, 2, 4, 4],
  [0, 4, 5, 4, 2, 0, 2, 4],
]

const { level, phase, maxLevel, boot, complete, again, next, easier } = useRelax('xylophone', 3)
const sound = useSound()
const cursor = ref(0)

const song = computed(() => songs[level.value - 1] ?? songs[0]!)
const kicker = computed(() => `Развлечение · Уровень ${level.value} · ${xylophoneLevelNames[level.value - 1]}`)

function setup() {
  cursor.value = 0
}

function hit(index: number) {
  const bar = bars[index]
  if (!bar) return
  sound.playNote(bar.freq)
  if (index !== song.value[cursor.value]) return
  cursor.value += 1
  if (cursor.value >= song.value.length) complete()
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
