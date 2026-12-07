<template>
  <header class="flex items-center justify-between gap-4">
    <NuxtLink to="/" class="leading-none">
      <span class="block text-sm text-faint">Лесная школа</span>
      <span class="font-display text-[2rem] leading-none">Зверушки</span>
    </NuxtLink>
    <div class="flex items-center gap-2">
      <SoundToggle />
      <StarPill />
    </div>
  </header>
</template>
