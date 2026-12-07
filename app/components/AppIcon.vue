<template>
  <component :is="icon" :size="size" weight="duotone" aria-hidden="true" />
</template>

<script setup lang="ts">
import {
  PhBookOpenText,
  PhBracketsCurly,
  PhAsterisk,
  PhCards,
  PhCaretLeft,
  PhCirclesThree,
  PhCircleHalf,
  PhClock,
  PhDivide,
  PhEquals,
  PhHouse,
  PhListNumbers,
  PhNumberCircleFive,
  PhOrange,
  PhPath,
  PhPawPrint,
  PhPlusMinus,
  PhRuler,
  PhScales,
  PhSpeakerHigh,
  PhSpeakerSlash,
  PhSquaresFour,
  PhStack,
  PhStar,
  PhTextAa,
  PhTextT,
  PhTranslate,
  PhTree,
  PhTrophy,
} from '@phosphor-icons/vue'

const icons = {
  asterisk: PhAsterisk,
  book: PhBookOpenText,
  brackets: PhBracketsCurly,
  cards: PhCards,
  back: PhCaretLeft,
  circles: PhCirclesThree,
  clock: PhClock,
  half: PhCircleHalf,
  equals: PhEquals,
  divide: PhDivide,
  house: PhHouse,
  five: PhNumberCircleFive,
  numbers: PhListNumbers,
  orange: PhOrange,
  path: PhPath,
  paw: PhPawPrint,
  plusminus: PhPlusMinus,
  ruler: PhRuler,
  scales: PhScales,
  sound: PhSpeakerHigh,
  mute: PhSpeakerSlash,
  squares: PhSquaresFour,
  stack: PhStack,
  star: PhStar,
  letters: PhTextAa,
  translate: PhTranslate,
  letter: PhTextT,
  tree: PhTree,
  trophy: PhTrophy,
}

const props = withDefaults(defineProps<{
  name: keyof typeof icons
  size?: number
}>(), {
  size: 24,
})

const icon = computed(() => icons[props.name])
</script>
