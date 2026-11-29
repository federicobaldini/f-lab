<script setup lang="ts">
/** Data series: points, a polyline, or both. Non-finite values break the line. */
import { computed, inject } from 'vue'
import { type Datum, PLOT } from './plot'

const props = withDefaults(defineProps<{ data: readonly Datum[]; mode?: 'points' | 'line' | 'both'; color?: string; radius?: number; width?: number }>(), {
  mode: 'points',
  color: 'var(--c1)',
  radius: 3,
  width: 1.6,
})
const ctx = inject(PLOT)!
const projected = computed(() => props.data.map(([x, y]) => [ctx.X(x), ctx.Y(y)] as const))
const d = computed(() => {
  let s = ''
  let pen = false
  for (const [x, y] of projected.value) {
    if (!Number.isFinite(x) || !Number.isFinite(y)) {
      pen = false
      continue
    }
    s += `${pen ? 'L' : 'M'}${x.toFixed(2)},${y.toFixed(2)}`
    pen = true
  }
  return s
})
const dots = computed(() => (props.mode === 'line' ? [] : projected.value.filter(([x, y]) => Number.isFinite(x) && Number.isFinite(y))))
</script>

<template>
  <g class="plot-series" :style="{ color }">
    <path v-if="mode !== 'points'" :d="d" fill="none" stroke="currentColor" :stroke-width="width" stroke-linejoin="round" />
    <circle v-for="([x, y], k) in dots" :key="k" :cx="x" :cy="y" :r="radius" fill="currentColor" />
  </g>
</template>
