<template>
  <div class="pointer-events-none fixed inset-0 z-20 overflow-hidden" aria-hidden="true">
    <span
      v-for="ring in rings"
      :key="ring.id"
      class="salute-ring"
      :style="{ left: `${ring.x}%`, top: `${ring.y}%`, animationDelay: `${ring.delay}s` }"
    />
    <span
      v-for="spark in sparks"
      :key="spark.id"
      class="spark"
      :class="`spark-${spark.shape}`"
      :style="{
        left: `${spark.x}%`,
        top: `${spark.y}%`,
        '--dx': `${spark.dx}px`,
        '--dy': `${spark.dy}px`,
        '--c': spark.color,
        '--s': `${spark.size}px`,
        '--delay': `${spark.delay}s`,
        '--dur': `${spark.dur}s`,
        '--rot': `${spark.rot}deg`,
      }"
    />
  </div>
</template>

<script setup lang="ts">
const { bursts } = useCelebration()
const sparks = computed(() => bursts.value.flatMap(burst => burst.sparks))
const rings = computed(() => bursts.value.flatMap(burst => burst.rings))
</script>
