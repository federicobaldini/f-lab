<script setup lang="ts">
/** f(x) = x² sin(1/x): f′ is discontinuous at 0, yet f′(x) = c has solutions in every (0, r) for |c| < 1. */
import { computed, ref } from 'vue'
import { type Datum, Figure, Plot, PlotFunction, PlotRule, PlotSeries, Readout, Slider } from '@/viz'
import { solveOnGrid, xSquaredSinPrime } from '../model'

const c = ref(0.4)
const logR = ref(-1)
const r = computed(() => 10 ** logR.value)
const roots = computed(() => solveOnGrid(xSquaredSinPrime, c.value, r.value / 1000, r.value, 40_000))
const marks = computed<Datum[]>(() => roots.value.map((x) => [x, c.value]))
const rows = computed(() => [
  { tex: 'c', value: c.value.toFixed(2) },
  { tex: `\\text{roots of } f'(x) = c \\text{ found in } (r/1000, r)`, value: `${roots.value.length} (on a grid of 4·10⁴ points, an undercount near 0)`, emphasis: roots.value.length > 0 ? ('good' as const) : undefined },
  { tex: '\\text{smallest root found}', value: roots.value.length ? roots.value[0]!.toExponential(3) : '—' },
  { tex: "f'(0)", value: '0 (from the definition: |f(h)/h| ≤ |h|)' },
])
</script>

<template>
  <Figure>
    <Plot :x="{ min: -r, max: r, label: 'x', ticks: 4 }" :y="{ min: -1.6, max: 1.6, label: 'f′(x)' }" :height="280" label="Derivative of x² sin(1/x)">
      <PlotFunction :f="xSquaredSinPrime" :samples="6000" :width="1" />
      <PlotRule :y="c" label="y = c" color="var(--c3)" />
      <PlotSeries :data="marks.slice(0, 400)" color="var(--c2)" :radius="2.5" />
      <PlotSeries :data="[[0, 0]]" color="var(--ink)" :radius="4" />
    </Plot>
    <Readout :rows="rows" style="margin-top: 0.6rem" />
    <template #controls>
      <Slider v-model="c" label="c" :min="-1.3" :max="1.3" :step="0.01" :digits="2" />
      <Slider v-model="logR" label="window log₁₀ r" :min="-3" :max="0" :step="0.05" :digits="2" />
    </template>
    <template #caption>
      f′(x) = 2x sin(1/x) − cos(1/x) for x ≠ 0, and f′(0) = 0. Near 0, f′ oscillates between about −1 and 1, so it has
      no limit at 0: the derivative exists everywhere but is not continuous. Still, every value c ∈ (−1, 1) is taken
      (red dots), however small the window. Shrink r and the dots never run out. Values with |c| &gt; 1 are taken only
      away from 0, as Darboux's theorem allows.
    </template>
  </Figure>
</template>
