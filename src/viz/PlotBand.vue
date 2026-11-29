<script setup lang="ts">
/** Horizontal band y ∈ [y0, y1], optionally only for x ≥ from. */
import { computed, inject } from 'vue'
import { PLOT } from './plot'

const props = withDefaults(defineProps<{ y0: number; y1: number; from?: number; color?: string; opacity?: number }>(), {
  color: 'var(--c3)',
  opacity: 0.15,
})
const ctx = inject(PLOT)!
const rect = computed(() => {
  const i = ctx.inner.value
  const left = props.from === undefined ? i.left : Math.max(i.left, ctx.X(props.from))
  const top = ctx.Y(Math.max(props.y0, props.y1))
  const bottom = ctx.Y(Math.min(props.y0, props.y1))
  return { x: left, y: top, width: Math.max(0, i.left + i.width - left), height: Math.max(0, bottom - top) }
})
</script>

<template>
  <rect class="plot-band" v-bind="rect" :fill="color" :fill-opacity="opacity" />
</template>
