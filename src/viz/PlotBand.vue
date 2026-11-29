<script setup lang="ts">
/**
 * Shaded rectangle in data coordinates. Omitted bounds extend to the plotting area:
 * y0/y1 only → horizontal band; x0/x1 only → vertical band. `from` is an alias for x0.
 */
import { computed, inject } from 'vue'
import { PLOT } from './plot'

const props = withDefaults(defineProps<{ y0?: number; y1?: number; x0?: number; x1?: number; from?: number; color?: string; opacity?: number }>(), {
  color: 'var(--c3)',
  opacity: 0.15,
})
const ctx = inject(PLOT)!
const clampX = (px: number, i: { left: number; width: number }) => Math.min(i.left + i.width, Math.max(i.left, px))
const clampY = (py: number, i: { top: number; height: number }) => Math.min(i.top + i.height, Math.max(i.top, py))
const rect = computed(() => {
  const i = ctx.inner.value
  const xa = props.x0 ?? props.from
  const left = xa === undefined ? i.left : clampX(ctx.X(xa), i)
  const right = props.x1 === undefined ? i.left + i.width : clampX(ctx.X(props.x1), i)
  const hasY = props.y0 !== undefined && props.y1 !== undefined
  const top = hasY ? clampY(ctx.Y(Math.max(props.y0!, props.y1!)), i) : i.top
  const bottom = hasY ? clampY(ctx.Y(Math.min(props.y0!, props.y1!)), i) : i.top + i.height
  return { x: left, y: top, width: Math.max(0, right - left), height: Math.max(0, bottom - top) }
})
</script>

<template>
  <rect class="plot-band" v-bind="rect" :fill="color" :fill-opacity="opacity" />
</template>
