<template>
  <SceneTrail
    title="Лесные дела"
    game="chores"
    grade="2–3 класс"
    scene="chores"
    :level-names="choresLevelNames"
    :make-round="makeChoresRound"
  />
</template>

<script setup lang="ts">
import { choresLevelNames } from '~/data/games'
import { makeChoresRound } from '~/utils/scenes'
</script>
