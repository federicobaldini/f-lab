<script setup lang="ts">
/**
 * An SVG coordinate plane with equal x/y scale. Children draw in world coordinates
 * through the scoped slot ({ X, Y }) or via injected context (PlanePoint, PlanePath, …).
 */
import { computed, provide, ref, useId } from 'vue'
import { c } from '@/numerics/complex'
import { formatTick, multiplesIn } from './axis'
import { PLANE, type View } from './plane'

const props = withDefaults(
  defineProps<{
    view: View
    /** Width of the viewBox in SVG units; height follows from the view's aspect ratio. */
    width?: number
    /** Grid spacing in world units (false = no grid). */
    grid?: number | false
    /** Tick-label spacing in world units (false = none). */
    ticks?: number | false
    axes?: boolean
    unitCircle?: boolean
    /** Suffix for imaginary-axis tick labels. */
    imagUnit?: string
    /** Clip the slot content to the plane (for curves that run off to infinity). */
    clip?: boolean
    label: string
  }>(),
  { width: 480, grid: 1, ticks: 1, axes: true, unitCircle: false, imagUnit: 'i', clip: false },
)

const v = computed(() => props.view)
const height = computed(() => (props.width * (v.value.yMax - v.value.yMin)) / (v.value.xMax - v.value.xMin))
const scale = computed(() => props.width / (v.value.xMax - v.value.xMin))
const X = (x: number) => (x - v.value.xMin) * scale.value
const Y = (y: number) => (v.value.yMax - y) * scale.value

const svg = ref<SVGSVGElement | null>(null)
function toWorld(clientX: number, clientY: number) {
  const m = svg.value?.getScreenCTM()
  if (!m) return c()
  const p = new DOMPoint(clientX, clientY).matrixTransform(m.inverse())
  return c(v.value.xMin + p.x / scale.value, v.value.yMax - p.y / scale.value)
}

provide(PLANE, { X, Y, toWorld, scale, view: v })

const gridX = computed(() => (props.grid ? multiplesIn(v.value.xMin, v.value.xMax, props.grid) : []))
const gridY = computed(() => (props.grid ? multiplesIn(v.value.yMin, v.value.yMax, props.grid) : []))
const tickX = computed(() => (props.ticks ? multiplesIn(v.value.xMin, v.value.xMax, props.ticks).filter((x) => x !== 0) : []))
const tickY = computed(() => (props.ticks ? multiplesIn(v.value.yMin, v.value.yMax, props.ticks).filter((y) => y !== 0) : []))
const clamp = (t: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, t))
const axisY = computed(() => clamp(Y(0), 0, height.value))
const axisX = computed(() => clamp(X(0), 0, props.width))
const clipId = `plane-clip-${useId()}`
</script>

<template>
  <svg ref="svg" class="plane" :viewBox="`0 0 ${width} ${height}`" role="img" :aria-label="label">
    <g class="plane-grid">
      <line v-for="x in gridX" :key="'gx' + x" :x1="X(x)" :x2="X(x)" y1="0" :y2="height" />
      <line v-for="y in gridY" :key="'gy' + y" x1="0" :x2="width" :y1="Y(y)" :y2="Y(y)" />
    </g>
    <circle v-if="unitCircle" class="plane-unit-circle" :cx="X(0)" :cy="Y(0)" :r="scale" />
    <g v-if="axes" class="plane-axes">
      <line x1="0" :x2="width" :y1="axisY" :y2="axisY" />
      <line :x1="axisX" :x2="axisX" y1="0" :y2="height" />
      <text v-for="x in tickX" :key="'tx' + x" :x="X(x)" :y="axisY + 14" text-anchor="middle">{{ formatTick(x) }}</text>
      <text v-for="y in tickY" :key="'ty' + y" :x="axisX - 5" :y="Y(y) + 4" text-anchor="end">{{ formatTick(y) }}{{ imagUnit }}</text>
    </g>
    <defs v-if="clip">
      <clipPath :id="clipId"><rect x="0" y="0" :width="width" :height="height" /></clipPath>
    </defs>
    <g :clip-path="clip ? `url(#${clipId})` : undefined">
      <slot :X="X" :Y="Y" :scale="scale" />
    </g>
  </svg>
</template>
