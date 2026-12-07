<template>
  <div class="mx-auto flex min-h-dvh w-full max-w-3xl flex-col px-6 pb-8 pt-6">
    <header class="flex items-center gap-4">
      <button
        type="button"
        class="press h-14 w-14 shrink-0 px-0"
        aria-label="Назад к играм"
        @click="navigateTo('/')"
      >
        <AppIcon name="back" />
      </button>
      <div class="min-w-0 flex-1">
        <p class="text-sm leading-tight text-faint">
          {{ kicker }}
        </p>
        <h1 class="font-display text-2xl leading-tight">
          {{ title }}
        </h1>
      </div>
      <StarPill />
    </header>

    <div v-if="total > 0" class="mt-6">
      <div class="flex gap-1" :aria-label="`Шаг ${step} из ${total}`">
        <span
          v-for="index in total"
          :key="index"
          class="h-2 flex-1 rounded"
          :class="index <= step ? 'bg-accent' : 'bg-line'"
        />
      </div>
      <div class="mt-4 flex flex-wrap justify-center gap-3">
        <button
          v-if="level > 1"
          type="button"
          class="press h-14 px-4 text-base"
          @click="easier"
        >
          Полегче
        </button>
        <button
          type="button"
          class="press h-14 px-4 text-base"
          :class="armed ? 'press-danger' : ''"
          @click="reset"
        >
          {{ armed ? 'Точно сбросить' : 'Сбросить' }}
        </button>
      </div>
    </div>

    <div class="mt-6 flex-1">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  title: string
  kicker: string
  step?: number
  total?: number
  level?: number
}>(), {
  step: 0,
  total: 0,
  level: 1,
})

const emit = defineEmits<{ easier: [] }>()
const { resetProgress } = useProgress()
const armed = ref(false)

function easier() {
  armed.value = false
  emit('easier')
}

function reset() {
  if (!armed.value) {
    armed.value = true
    return
  }
  resetProgress()
  navigateTo('/')
}

watch([() => props.level, () => props.step], () => {
  armed.value = false
})
</script>
