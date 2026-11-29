<script setup lang="ts">
/**
 * 2D chart with independent x/y axes (linear or log), tick labels and axis titles.
 * Children (PlotSeries, PlotBand, PlotRule or raw SVG through the scoped slot { X, Y })
 * are clipped to the plotting area.
 */
import { computed, provide, useId } from 'vue'
import { type AxisSpec, axisTicks, formatTick, makeScale } from './axis'
import { PLOT } from './plot'

const props = withDefaults(defineProps<{ x: AxisSpec; y: AxisSpec; width?: number; height?: number; grid?: boolean; label: string }>(), {
  width: 560,
  height: 320,
  grid: true,
})

const MARGIN = { left: 52, right: 14, top: 24, bottom: 40 }
const inner = computed(() => ({
  left: MARGIN.left,
  top: MARGIN.top,
  width: props.width - MARGIN.left - MARGIN.right,
  height: props.height - MARGIN.top - MARGIN.bottom,
}))
const xs = computed(() => props.x)
const ys = computed(() => props.y)
const xScale = computed(() => makeScale(props.x, inner.value.left, inner.value.left + inner.value.width))
const yScale = computed(() => makeScale(props.y, inner.value.top + inner.value.height, inner.value.top))
const X = (v: number) => xScale.value(v)
const Y = (v: number) => yScale.value(v)
provide(PLOT, { X, Y, inner, x: xs, y: ys })

const xTicks = computed(() => axisTicks(props.x))
const yTicks = computed(() => axisTicks(props.y))
const clipId = `plot-clip-${useId()}`
/** Draw the zero line when 0 lies strictly inside a linear axis. */
const zeroY = computed(() => (props.y.scale !== 'log' && props.y.min < 0 && props.y.max > 0 ? Y(0) : null))
</script>

<template>
  <svg class="plot" :viewBox="`0 0 ${width} ${height}`" role="img" :aria-label="label">
    <defs>
      <clipPath :id="clipId">
        <rect :x="inner.left" :y="inner.top" :width="inner.width" :height="inner.height" />
      </clipPath>
    </defs>
    <g v-if="grid" class="plot-grid">
      <line v-for="t in xTicks" :key="'gx' + t" :x1="X(t)" :x2="X(t)" :y1="inner.top" :y2="inner.top + inner.height" />
      <line v-for="t in yTicks" :key="'gy' + t" :x1="inner.left" :x2="inner.left + inner.width" :y1="Y(t)" :y2="Y(t)" />
    </g>
    <line v-if="zeroY !== null" class="plot-zero" :x1="inner.left" :x2="inner.left + inner.width" :y1="zeroY" :y2="zeroY" />
    <g class="plot-axes">
      <rect class="plot-frame" :x="inner.left" :y="inner.top" :width="inner.width" :height="inner.height" />
      <text v-for="t in xTicks" :key="'tx' + t" :x="X(t)" :y="inner.top + inner.height + 15" text-anchor="middle">{{ formatTick(t) }}</text>
      <text v-for="t in yTicks" :key="'ty' + t" :x="inner.left - 6" :y="Y(t) + 4" text-anchor="end">{{ formatTick(t) }}</text>
      <text v-if="x.label" class="plot-axis-title" :x="inner.left + inner.width" :y="height - 4" text-anchor="end">{{ x.label }}</text>
      <text v-if="y.label" class="plot-axis-title" :x="inner.left" :y="inner.top - 8" text-anchor="start">{{ y.label }}</text>
    </g>
    <g :clip-path="`url(#${clipId})`">
      <slot :X="X" :Y="Y" />
    </g>
  </svg>
</template>
