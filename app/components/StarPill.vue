<template>
  <span class="press h-14 min-w-14 shrink-0 px-4 text-lg tabular-nums text-ink">
    <AppIcon name="star" />
    <span>{{ state.stars }}</span>
    <span class="sr-only">звёзд</span>
  </span>
</template>

<script setup lang="ts">
const { state } = useProgress()
</script>
