<template>
  <span
    class="grid h-10 w-10 shrink-0 place-items-center rounded-lg"
    :class="unlocked ? 'bg-accent-soft text-accent' : 'bg-line text-faint'"
    aria-hidden="true"
  >
    <AppIcon :name="icon" />
  </span>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  id: string
  unlocked?: boolean
}>(), {
  unlocked: true,
})

const icon = computed(() => {
  if (props.id === 'math-clear' || props.id === 'math-15') return 'orange'
  if (props.id === 'memory-clear' || props.id === 'memory-3') return 'cards'
  if (props.id === 'pattern-clear') return 'circles'
  if (props.id === 'hello' || props.id === 'english-10') return 'letters'
  if (props.id === 'gamarjoba' || props.id === 'georgian-10') return 'translate'
  if (props.id === 'streak-5') return 'five'
  if (props.id === 'all-games') return 'squares'
  if (props.id === 'first-step') return 'paw'
  if (props.id === 'more-clear') return 'scales'
  if (props.id === 'missing-clear') return 'numbers'
  if (props.id === 'letters-clear') return 'letter'
  if (props.id === 'sizes-clear') return 'ruler'
  if (props.id === 'stroll-clear') return 'path'
  if (props.id === 'chores-clear') return 'clock'
  if (props.id === 'meadow-clear') return 'tree'
  if (props.id === 'bubbles-clear') return 'balloon'
  if (props.id === 'coloring-clear') return 'paint'
  if (props.id === 'stickers-clear') return 'sticker'
  if (props.id === 'xylophone-clear') return 'music'
  if (props.id === 'mosaic-clear') return 'puzzle'
  if (props.id === 'maze-clear') return 'footprints'
  if (props.id === 'doodle-clear') return 'pencil'
  if (props.id === 'outfit-clear') return 'shirt'
  if (props.id === 'hundred-clear') return 'equals'
  if (props.id === 'tens-clear') return 'stack'
  if (props.id === 'parity-clear') return 'half'
  if (props.id === 'order-clear') return 'brackets'
  if (props.id === 'puzzle-clear') return 'book'
  if (props.id === 'chain-clear') return 'plusminus'
  if (props.id === 'times-clear') return 'asterisk'
  if (props.id === 'divide-clear') return 'divide'
  return 'star'
})
</script>
