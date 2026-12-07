<template>
  <nav
    class="story-frame fixed inset-x-3 bottom-3 z-30 mx-auto max-w-3xl overflow-hidden bg-surface"
    style="padding-bottom: env(safe-area-inset-bottom)"
    aria-label="Разделы"
  >
    <div class="mx-auto grid max-w-3xl grid-cols-2 px-6">
      <NuxtLink
        to="/"
        class="flex h-16 flex-col items-center justify-center gap-1 text-sm"
        :class="route.path === '/' ? 'bg-paper text-accent' : 'text-mute'"
      >
        <AppIcon name="house" />
        Игры
      </NuxtLink>
      <NuxtLink
        to="/achievements"
        class="flex h-16 flex-col items-center justify-center gap-1 text-sm"
        :class="route.path === '/achievements' ? 'bg-paper text-accent' : 'text-mute'"
      >
        <AppIcon name="trophy" />
        Награды
      </NuxtLink>
    </div>
  </nav>
</template>

<script setup lang="ts">
const route = useRoute()
</script>
