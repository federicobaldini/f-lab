<script setup lang="ts">
/** Arrow from `from` to `to` in world coordinates, with a drawn (not marker-based) head. */
import { computed, inject } from 'vue'
import { c, type C } from '@/numerics/complex'
import { PLANE } from './plane'

const props = withDefaults(defineProps<{ to: C; from?: C; color?: string; width?: number; head?: number }>(), {
  from: () => c(0, 0),
  color: 'currentColor',
  width: 2,
  head: 9,
})
const ctx = inject(PLANE)!
const geom = computed(() => {
  const x0 = ctx.X(props.from.re)
  const y0 = ctx.Y(props.from.im)
  const x1 = ctx.X(props.to.re)
  const y1 = ctx.Y(props.to.im)
  const len = Math.hypot(x1 - x0, y1 - y0)
  if (len < 1e-6) return null
  const ux = (x1 - x0) / len
  const uy = (y1 - y0) / len
  const h = Math.min(props.head, len * 0.6)
  const bx = x1 - ux * h
  const by = y1 - uy * h
  const w = h * 0.45
  return {
    line: { x1: x0, y1: y0, x2: bx, y2: by },
    head: `${x1},${y1} ${bx - uy * w},${by + ux * w} ${bx + uy * w},${by - ux * w}`,
  }
})
</script>

<template>
  <g v-if="geom" class="plane-arrow" :style="{ color }">
    <line v-bind="geom.line" stroke="currentColor" :stroke-width="width" stroke-linecap="round" />
    <polygon :points="geom.head" fill="currentColor" />
  </g>
</template>
