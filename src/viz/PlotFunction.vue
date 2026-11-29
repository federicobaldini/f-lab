<script setup lang="ts">
/**
 * Graph of y = f(x) over the plot's x-range (or [from, to]), sampled uniformly in the axis' scale.
 * Non-finite values break the line; with `breaks`, so do jumps larger than `jump` × (y-range),
 * so that jump discontinuities are not drawn as vertical segments.
 */
import { computed, inject } from 'vue'
import { PLOT } from './plot'

const props = withDefaults(
  defineProps<{ f: (x: number) => number; from?: number; to?: number; samples?: number; color?: string; width?: number; breaks?: boolean; jump?: number }>(),
  { samples: 800, color: 'var(--c1)', width: 2, breaks: false, jump: 0.25 },
)
const ctx = inject(PLOT)!
const d = computed(() => {
  const xs = ctx.x.value
  const a = props.from ?? xs.min
  const b = props.to ?? xs.max
  const log = xs.scale === 'log'
  const span = ctx.y.value.max - ctx.y.value.min
  let s = ''
  let pen = false
  let prev = NaN
  for (let i = 0; i <= props.samples; i++) {
    const t = i / props.samples
    const x = log ? a * (b / a) ** t : a + (b - a) * t
    const y = props.f(x)
    const px = ctx.X(x)
    const py = ctx.Y(y)
    const jumped = props.breaks && Number.isFinite(prev) && Math.abs(y - prev) > props.jump * span
    if (!Number.isFinite(px) || !Number.isFinite(py) || jumped) pen = false
    if (Number.isFinite(px) && Number.isFinite(py)) {
      s += `${pen ? 'L' : 'M'}${px.toFixed(2)},${Math.max(-1e4, Math.min(1e4, py)).toFixed(2)}`
      pen = true
    }
    prev = y
  }
  return s
})
</script>

<template>
  <path class="plot-function" :d="d" fill="none" :stroke="color" :stroke-width="width" stroke-linejoin="round" />
</template>
