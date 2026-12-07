<template>
  <div class="flex flex-wrap justify-center gap-2" aria-hidden="true">
    <span
      v-for="index in count"
      :key="index"
      class="relative block shrink-0"
      :class="sizeClass"
    >
      <svg viewBox="0 0 48 48" class="block h-full w-full">
        <circle cx="24" cy="28" r="13" :fill="isEaten(index) ? '#F3D4CC' : '#E15B3A'" />
        <path
          d="M24 15.2c-1.5 2-1.5 3.6 0 5 1.5-1.4 1.5-3 0-5Z"
          :fill="isEaten(index) ? '#E7C4BA' : '#C44530'"
        />
        <path d="M24 15V9.5" fill="none" stroke="#2F7D48" stroke-width="2" stroke-linecap="round" />
        <ellipse cx="30.5" cy="9.2" rx="5.5" ry="2.6" fill="#2F7D48" transform="rotate(-32 30.5 9.2)" />
        <ellipse v-if="!isEaten(index)" cx="19.2" cy="24" rx="2.4" ry="1.5" fill="#fff" fill-opacity="0.45" />
        <path
          v-if="isEaten(index)"
          d="M18 22.5 30 34.5M30 22.5 18 34.5"
          fill="none"
          stroke="#8E3B2A"
          stroke-width="2.25"
          stroke-linecap="round"
        />
      </svg>
    </span>
  </div>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  count: number
  eaten?: number
  box?: 'sm' | 'md' | 'lg'
}>(), {
  eaten: 0,
})

const sizeClass = computed(() => {
  const box = props.box ?? (props.count > 8 ? 'sm' : props.count > 5 ? 'md' : 'lg')
  if (box === 'sm') return 'h-8 w-8'
  if (box === 'md') return 'h-10 w-10'
  return 'h-12 w-12'
})

function isEaten(index: number) {
  return index > props.count - props.eaten
}
</script>
