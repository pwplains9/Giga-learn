<template>
  <button
    type="button"
    class="press h-14 w-14 px-0"
    :aria-pressed="state.sound"
    :aria-label="state.sound ? 'Выключить звук' : 'Включить звук'"
    @click="toggle"
  >
    <AppIcon :name="state.sound ? 'sound' : 'mute'" />
  </button>
</template>

<script setup lang="ts">
const { state, setSound } = useProgress()
const sound = useSound()

function toggle() {
  setSound(!state.value.sound)
  if (state.value.sound) sound.playTap()
}
</script>
