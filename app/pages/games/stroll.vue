<template>
  <SceneTrail
    title="Прогулка"
    game="stroll"
    grade="1–2 класс"
    scene="stroll"
    :level-names="strollLevelNames"
    :make-round="makeStrollRound"
  />
</template>

<script setup lang="ts">
import { strollLevelNames } from '~/data/games'
import { makeStrollRound } from '~/utils/scenes'
</script>
