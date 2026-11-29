<script setup lang="ts">
/** Thomae's function T(p/q) = 1/q, T(irrational) = 0: only finitely many points stick out above any ε. */
import { computed, ref } from 'vue'
import { type Datum, Figure, Plot, PlotBand, PlotRule, PlotSeries, Readout, Slider } from '@/viz'
import { thomaeDelta, thomaePoints } from '../model'

const irrationals: [number, string][] = [
  [Math.SQRT1_2, '1/√2'],
  [Math.SQRT2 - 1, '√2 − 1'],
  [Math.PI - 3, 'π − 3'],
  [Math.E - 2, 'e − 2'],
  [(Math.sqrt(5) - 1) / 2, '(√5 − 1)/2'],
]
const choice = ref(0)
const x0 = computed(() => irrationals[choice.value]![0])
const logEps = ref(-1)
const eps = computed(() => 10 ** logEps.value)
const points = thomaePoints(60)
const above = computed<Datum[]>(() => points.filter(([, y]) => y >= eps.value))
const below = computed<Datum[]>(() => points.filter(([, y]) => y < eps.value))
const win = computed(() => thomaeDelta(x0.value, eps.value))
const rows = computed(() => [
  { tex: 'x_0', value: `${irrationals[choice.value]![1]} = ${x0.value.toFixed(8)} (irrational, T(x₀) = 0)` },
  { tex: '\\#\\{x \\in [0,1] : T(x) \\ge \\varepsilon\\}', value: String(thomaePoints(Math.floor(1 / eps.value + 1e-12)).length) },
  { tex: '\\text{nearest such point}', value: `${win.value.nearest[0]}/${win.value.nearest[1]}` },
  { tex: '\\delta = \\text{its distance to } x_0', value: win.value.delta.toExponential(3), emphasis: 'good' as const },
])
</script>

<template>
  <Figure>
    <Plot :x="{ min: 0, max: 1, label: 'x' }" :y="{ min: 0, max: 0.55, label: 'T(x)' }" :height="280" label="Thomae's function">
      <PlotBand :x0="x0 - win.delta" :x1="x0 + win.delta" color="var(--c1)" :opacity="0.14" />
      <PlotRule :y="eps" label="ε" color="var(--c3)" />
      <PlotRule :x="x0" color="var(--ink-2)" />
      <PlotSeries :data="below" color="var(--muted)" :radius="1.6" />
      <PlotSeries :data="above" color="var(--c2)" :radius="3" />
    </Plot>
    <div class="chips" style="margin: 0.6rem 0">
      <button v-for="([, label], k) in irrationals" :key="label" class="chip" :class="{ active: choice === k }" type="button" @click="choice = k">x₀ = {{ label }}</button>
    </div>
    <Readout :rows="rows" />
    <template #controls>
      <Slider v-model="logEps" label="log₁₀ ε" :min="-1.7" :max="-0.35" :step="0.01" :digits="2" />
    </template>
    <template #caption>
      T(p/q) = 1/q in lowest terms, and T = 0 at irrational points (points with q ≤ 60 are drawn). Only the finitely many
      red points, those with q ≤ 1/ε, reach height ε. Around an irrational x₀ the window up to the nearest red point
      contains no point at height ε or more, so T is continuous at x₀. At a rational point T jumps from 1/q down to
      values arbitrarily close to 0, so it is discontinuous there.
    </template>
  </Figure>
</template>
