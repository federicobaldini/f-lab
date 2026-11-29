<script setup lang="ts">
/** Horizontal (y) or vertical (x) reference line with an optional label. */
import { computed, inject } from 'vue'
import { PLOT } from './plot'

const props = withDefaults(defineProps<{ y?: number; x?: number; label?: string; color?: string; dashed?: boolean }>(), {
  color: 'var(--ink-2)',
  dashed: true,
})
const ctx = inject(PLOT)!
const geom = computed(() => {
  const i = ctx.inner.value
  if (props.y !== undefined) {
    const y = ctx.Y(props.y)
    return { x1: i.left, x2: i.left + i.width, y1: y, y2: y, tx: i.left + i.width - 4, ty: y - 5, anchor: 'end' }
  }
  const x = ctx.X(props.x ?? 0)
  return { x1: x, x2: x, y1: i.top, y2: i.top + i.height, tx: x + 4, ty: i.top + 12, anchor: 'start' }
})
</script>

<template>
  <g class="plot-rule" :style="{ color }">
    <line :x1="geom.x1" :x2="geom.x2" :y1="geom.y1" :y2="geom.y2" stroke="currentColor" stroke-width="1.4" :stroke-dasharray="dashed ? '5 4' : undefined" />
    <text v-if="label" class="plot-rule-label" :x="geom.tx" :y="geom.ty" :text-anchor="geom.anchor" fill="currentColor">{{ label }}</text>
  </g>
</template>
