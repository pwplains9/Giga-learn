<template>
  <GameShell
    :title="title"
    :kicker="kicker"
    :step="step"
    :total="total"
    :level="level"
    @easier="emit('easier')"
  >
    <RoundSummary
      v-if="phase === 'summary'"
      passed
      :correct="step"
      :total="total"
      :bonus="2"
      :level="level"
      :max-level="maxLevel"
      headline="Готово"
      note="Можно отдыхать дальше"
      @again="emit('again')"
      @next="emit('next')"
      @home="navigateTo('/')"
    />
    <slot v-else />
  </GameShell>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  kicker: string
  step: number
  total: number
  level: number
  maxLevel: number
  phase: 'play' | 'summary'
}>()

const emit = defineEmits<{
  easier: []
  again: []
  next: []
}>()
</script>
