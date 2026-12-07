<template>
  <RelaxShell
    title="Наряды"
    :kicker="kicker"
    :step="worn.length > 0 ? 1 : 0"
    :total="1"
    :level="level"
    :max-level="maxLevel"
    :phase="phase"
    @easier="onEasier"
    @again="onAgain"
    @next="onNext"
  >
    <section class="panel flex justify-center p-4">
      <svg viewBox="0 0 240 280" class="h-64 sm:h-80" role="img" aria-label="Енот Рики">
        <ellipse v-if="on('cape')" cx="128" cy="188" rx="96" ry="70" fill="#7eb6e0" />
        <rect v-if="on('backpack')" x="36" y="150" width="46" height="72" rx="16" fill="#c47a4a" />
        <ellipse cx="52" cy="176" rx="36" ry="18" fill="#6b5144" transform="rotate(-48 52 176)" />
        <ellipse cx="46" cy="168" rx="22" ry="8" fill="#3d342e" transform="rotate(-48 46 168)" />
        <ellipse cx="58" cy="186" rx="22" ry="8" fill="#d8c3ae" transform="rotate(-48 58 186)" />
        <ellipse cx="128" cy="196" rx="74" ry="58" fill="#a08470" />
        <ellipse cx="128" cy="210" rx="44" ry="34" fill="#f6ead8" />
        <circle cx="128" cy="108" r="64" fill="#a08470" />
        <ellipse cx="78" cy="56" rx="18" ry="24" fill="#6b5144" />
        <ellipse cx="178" cy="56" rx="18" ry="24" fill="#6b5144" />
        <ellipse cx="78" cy="60" rx="9" ry="12" fill="#f6ead8" />
        <ellipse cx="178" cy="60" rx="9" ry="12" fill="#f6ead8" />
        <ellipse cx="104" cy="112" rx="22" ry="18" fill="#241f1c" />
        <ellipse cx="152" cy="112" rx="22" ry="18" fill="#241f1c" />
        <circle cx="104" cy="112" r="8" fill="#fffdf8" />
        <circle cx="152" cy="112" r="8" fill="#fffdf8" />
        <circle cx="106" cy="113" r="4" fill="#241f1c" />
        <circle cx="154" cy="113" r="4" fill="#241f1c" />
        <ellipse cx="128" cy="128" rx="8" ry="6" fill="#241f1c" />
        <path d="M116 138 Q128 148 140 138" fill="none" stroke="#241f1c" stroke-width="3" stroke-linecap="round" />
        <path d="M74 132 Q128 176 182 132 L172 150 Q128 184 84 150 Z" fill="#f2c14e" />
        <path v-if="on('hat')" d="M78 78 Q128 8 178 78 Q128 58 78 78 Z" fill="#1b6b3a" />
        <g v-if="on('flower')">
          <circle cx="92" cy="62" r="8" fill="#f26b5b" />
          <circle cx="114" cy="46" r="8" fill="#f2c14e" />
          <circle cx="142" cy="46" r="8" fill="#c58ad4" />
          <circle cx="164" cy="62" r="8" fill="#7eb6e0" />
        </g>
        <path v-if="on('bow')" d="M168 70 L196 54 L196 86 Z M168 70 L150 54 L150 86 Z" fill="#f26b5b" />
        <g v-if="on('glasses')" fill="none" stroke="#241f1c" stroke-width="4">
          <circle cx="104" cy="112" r="16" />
          <circle cx="152" cy="112" r="16" />
          <path d="M120 112 H136" />
        </g>
        <polygon v-if="on('star')" points="128,156 133,168 146,168 136,176 140,188 128,180 116,188 120,176 110,168 123,168" fill="#f2c14e" stroke="#c49a32" stroke-width="2" />
      </svg>
    </section>
    <div class="mt-4 grid grid-cols-2 gap-3">
      <button
        v-for="item in available"
        :key="item.id"
        type="button"
        class="press h-14 text-lg"
        :class="on(item.id) ? 'press-primary' : ''"
        :aria-pressed="on(item.id)"
        @click="toggle(item.id)"
      >
        {{ item.label }}
      </button>
    </div>
    <button
      type="button"
      class="press press-primary mt-4 h-14 w-full text-xl"
      :disabled="worn.length === 0"
      :class="worn.length === 0 ? 'opacity-50' : ''"
      @click="complete()"
    >
      Готово
    </button>
  </RelaxShell>
</template>

<script setup lang="ts">
import { outfitLevelNames } from '~/data/games'

const catalog = [
  { id: 'hat', label: 'Шапка', min: 1 },
  { id: 'flower', label: 'Венок', min: 1 },
  { id: 'bow', label: 'Бант', min: 1 },
  { id: 'glasses', label: 'Очки', min: 2 },
  { id: 'star', label: 'Звезда', min: 2 },
  { id: 'backpack', label: 'Рюкзак', min: 3 },
  { id: 'cape', label: 'Плащ', min: 3 },
]

const { level, phase, maxLevel, boot, complete, again, next, easier } = useRelax('outfit', 3)
const sound = useSound()
const worn = ref<string[]>([])

const available = computed(() => catalog.filter(item => item.min <= level.value))
const kicker = computed(() => `Развлечение · Уровень ${level.value} · ${outfitLevelNames[level.value - 1]}`)

function on(id: string) {
  return worn.value.includes(id)
}

function toggle(id: string) {
  worn.value = on(id) ? worn.value.filter(item => item !== id) : [...worn.value, id]
  sound.playTap()
}

function setup() {
  const allowed = new Set(available.value.map(item => item.id))
  worn.value = worn.value.filter(id => allowed.has(id))
}

function onEasier() {
  easier()
  setup()
}

function onAgain() {
  again()
  worn.value = []
}

function onNext() {
  next()
  worn.value = []
}

onMounted(() => {
  boot()
  setup()
})
</script>
