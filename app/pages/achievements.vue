<template>
  <div class="mx-auto min-h-dvh w-full max-w-3xl px-6 pb-32 pt-6">
    <AppHeader />
    <h1 class="mt-8 font-display text-[2rem] leading-none">
      Награды
    </h1>
    <p class="mt-2 text-lg tabular-nums text-mute">
      Собрано {{ unlockedCount }} из {{ achievements.length }}
    </p>
    <div class="mt-4 h-2 overflow-hidden rounded bg-line">
      <div
        class="h-full rounded bg-accent"
        :style="{ width: `${(unlockedCount / achievements.length) * 100}%` }"
      />
    </div>

    <ul class="mt-6 grid gap-4 sm:grid-cols-2">
      <li
        v-for="item in achievements"
        :key="item.id"
        class="panel p-6"
      >
        <div class="flex items-start gap-4">
          <AchievementMark :id="item.id" :unlocked="isOn(item.id)" />
          <div>
            <p class="text-lg leading-tight" :class="isOn(item.id) ? '' : 'text-mute'">
              {{ item.title }}
            </p>
            <p class="text-base" :class="isOn(item.id) ? 'text-accent' : 'text-faint'">
              {{ isOn(item.id) ? 'Получено' : item.hint }}
            </p>
          </div>
        </div>
      </li>
    </ul>

    <div class="panel mt-8 p-6">
      <template v-if="!armed">
        <button type="button" class="text-base text-mute underline decoration-1 underline-offset-4" @click="armed = true">
          Начать заново
        </button>
      </template>
      <template v-else>
        <p class="text-lg">
          Стереть звёзды и награды на этом устройстве?
        </p>
        <div class="mt-4 grid grid-cols-2 gap-4">
          <PressButton @click="armed = false">
            Оставить
          </PressButton>
          <PressButton tone="danger" @click="wipe">
            Стереть
          </PressButton>
        </div>
      </template>
    </div>
    <BottomNav />
  </div>
</template>

<script setup lang="ts">
import { achievements } from '~/data/achievements'

useHead({ title: 'Награды — Зверушки' })

const { state, resetProgress } = useProgress()
const armed = ref(false)
const unlockedCount = computed(() => state.value.unlocked.length)

function isOn(id: string) {
  return state.value.unlocked.includes(id)
}

function wipe() {
  resetProgress()
  armed.value = false
}
</script>
