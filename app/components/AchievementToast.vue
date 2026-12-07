<template>
  <div
    v-if="item"
    class="pointer-events-none fixed inset-x-0 top-4 z-40 flex justify-center px-6"
  >
    <button
      type="button"
      class="panel enter pointer-events-auto flex w-full max-w-md items-center gap-4 px-4 py-4 text-left"
      @click="dismissToast"
    >
      <AchievementMark :id="item.id" />
      <span>
        <span class="block text-sm text-faint">Новая награда</span>
        <span class="text-xl leading-tight">{{ item.title }}</span>
      </span>
    </button>
  </div>
</template>

<script setup lang="ts">
import { achievementById } from '~/data/achievements'

const { toastId, dismissToast } = useProgress()
const item = computed(() => toastId.value ? achievementById(toastId.value) : undefined)

let timer = 0
watch(toastId, (id) => {
  if (!import.meta.client) return
  window.clearTimeout(timer)
  if (!id) return
  timer = window.setTimeout(() => dismissToast(), 3200)
})

onUnmounted(() => {
  if (import.meta.client) window.clearTimeout(timer)
})
</script>
