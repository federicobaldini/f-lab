<script setup lang="ts">
/** The real line on [min, max] with ticks. Children draw through the scoped slot { X, y } (y = axis baseline). */
import { computed } from 'vue'
import { type AxisSpec, axisTicks, formatTick, makeScale } from './axis'

const props = withDefaults(defineProps<{ min: number; max: number; ticks?: number; width?: number; height?: number; labels?: boolean; label: string }>(), {
  ticks: 8,
  labels: true,
  width: 560,
  height: 72,
})
const PAD = 18
const spec = computed<AxisSpec>(() => ({ min: props.min, max: props.max, ticks: props.ticks }))
const scale = computed(() => makeScale(spec.value, PAD, props.width - PAD))
const X = (v: number) => scale.value(v)
const baseline = computed(() => props.height - 26)
const tickValues = computed(() => axisTicks(spec.value))
</script>

<template>
  <svg class="number-line" :viewBox="`0 0 ${width} ${height}`" role="img" :aria-label="label">
    <line class="number-line-axis" :x1="PAD - 8" :x2="width - PAD + 8" :y1="baseline" :y2="baseline" />
    <g class="number-line-ticks">
      <g v-for="t in tickValues" :key="t">
        <line :x1="X(t)" :x2="X(t)" :y1="baseline - 4" :y2="baseline + 4" />
        <text v-if="labels" :x="X(t)" :y="baseline + 18" text-anchor="middle">{{ formatTick(t) }}</text>
      </g>
    </g>
    <slot :X="X" :y="baseline" />
  </svg>
</template>
