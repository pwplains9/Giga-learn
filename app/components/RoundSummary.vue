<template>
  <section class="panel p-6">
    <div class="flex items-center gap-4">
      <img src="/animals/riki.jpg" alt="" class="h-20 w-20 rounded-lg object-cover" />
      <div>
        <h2 class="font-display text-[2rem] leading-none">
          {{ headline }}
        </h2>
        <p class="mt-2 text-lg text-mute" :class="note ? '' : 'tabular-nums'">
          {{ note || `Верно ${correct} из ${total}` }}
        </p>
      </div>
    </div>
    <p v-if="bonus > 0" class="mt-6 text-center text-xl text-accent">
      Ещё {{ bonus }} {{ starsWord(bonus) }} за уровень
    </p>
    <p v-else class="mt-6 text-center text-lg text-mute">
      Давай ещё разочек — у тебя получится
    </p>
    <div class="mt-6 grid gap-4">
      <PressButton v-if="passed && level < maxLevel" tone="primary" class="text-xl" @click="emit('next')">
        Дальше
      </PressButton>
      <PressButton :tone="passed && level < maxLevel ? 'quiet' : 'primary'" class="text-xl" @click="emit('again')">
        Ещё раз
      </PressButton>
      <PressButton class="text-xl" @click="emit('home')">
        К играм
      </PressButton>
    </div>
  </section>
</template>

<script setup lang="ts">
import { starsWord } from '~/utils/text'

withDefaults(defineProps<{
  passed: boolean
  correct: number
  total: number
  bonus: number
  level: number
  maxLevel: number
  headline: string
  note?: string
}>(), {
  note: '',
})

const emit = defineEmits<{
  again: []
  next: []
  home: []
}>()
</script>
