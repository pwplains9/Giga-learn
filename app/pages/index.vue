<template>
  <div class="home-drift" aria-hidden="true">
    <span class="home-fireflies" />
    <span class="drift-leaf leaf-a" />
    <span class="drift-leaf leaf-b" />
    <span class="drift-leaf leaf-c" />
    <span class="drift-leaf leaf-d" />
    <span class="drift-leaf leaf-e" />
    <span class="drift-leaf leaf-f" />
  </div>
  <div class="relative z-10 mx-auto min-h-dvh w-full max-w-3xl px-6 pb-32 pt-6">
    <AppHeader />

    <section class="mt-8 flex flex-col gap-6 sm:story-frame sm:relative sm:block sm:min-h-80 sm:overflow-hidden">
      <img
        src="/world/clearing.jpg"
        alt="Енот Рики на солнечной поляне"
        class="story-frame order-2 h-64 w-full object-cover object-[18%_center] sm:absolute sm:inset-0 sm:order-none sm:h-full sm:rounded-none sm:border-0 sm:shadow-none"
      />
      <div class="order-1 sm:absolute sm:inset-y-0 sm:right-0 sm:z-10 sm:flex sm:w-1/2 sm:items-center sm:p-8">
        <div class="max-w-xs">
          <h1 class="font-display text-[2rem] leading-tight sm:text-[2.5rem]">
            Игры для 1–4 класса
          </h1>
          <p class="mt-2 text-lg leading-snug text-mute sm:text-ink">
            Лёгкие тропинки и старшие, где надо подумать
          </p>
        </div>
      </div>
    </section>

    <h2 class="mt-8 text-xl">
      Тропинки
    </h2>
    <div class="mt-4 grid gap-4 sm:grid-cols-2">
      <NuxtLink
        v-for="(game, index) in visibleGames"
        :key="game.id"
        :to="game.href"
        class="panel enter flex items-center gap-4 p-6"
        :style="{ animationDelay: `${index * 40}ms` }"
      >
        <img
          :src="animalById(game.animal).src"
          :alt="animalById(game.animal).alt"
          class="h-20 w-20 shrink-0 rounded-lg object-cover"
        />
        <span class="flex min-w-0 flex-1 flex-col self-stretch">
          <span class="block text-sm text-faint">{{ game.subject }}</span>
          <span class="mt-1 block text-2xl leading-tight">{{ game.title }}</span>
          <span class="mt-1 block text-mute">{{ game.blurb }}</span>
          <span class="mt-auto pt-4 text-sm tabular-nums text-faint">
            {{ levelLabel(state.stats[game.id].bestLevel, game.maxLevel) }}
          </span>
        </span>
      </NuxtLink>
    </div>

    <p class="mt-8 text-center text-base font-normal leading-snug text-mute">
      Есть тропинки для 1–2, для 2–3 и для 3–4 класса. Можно ошибаться: таймеров и жизней нет.
      Прогресс хранится на этом устройстве.
    </p>
    <BottomNav />
  </div>
</template>

<script setup lang="ts">
import { animalById } from '~/data/animals'
import { levelLabel, visibleGames } from '~/data/games'

const { state } = useProgress()
</script>
