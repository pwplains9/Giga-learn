<template>
  <SceneTrail
    title="Поляна задач"
    game="meadow"
    grade="3–4 класс"
    scene="meadow"
    :level-names="meadowLevelNames"
    :make-round="makeMeadowRound"
  />
</template>

<script setup lang="ts">
import { meadowLevelNames } from '~/data/games'
import { makeMeadowRound } from '~/utils/scenes'
</script>
