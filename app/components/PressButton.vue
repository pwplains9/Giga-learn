<template>
  <button type="button" class="press w-full" :class="toneClass">
    <slot />
  </button>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  tone?: 'primary' | 'quiet' | 'danger'
}>(), {
  tone: 'quiet',
})

const toneClass = computed(() => {
  if (props.tone === 'primary') return 'press-primary'
  if (props.tone === 'danger') return 'press-danger'
  return ''
})
</script>
