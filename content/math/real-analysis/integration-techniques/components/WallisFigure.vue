<script setup lang="ts">
/** The Wallis products W_n against π/2 on log–log axes: the gap and the proved bound W_n/(2n). */
import { computed, ref } from 'vue'
import { Figure, Plot, PlotRule, PlotSeries, Readout, Slider } from '@/viz'
import { wallisProduct } from '../model'

const N_MAX = 10000
const ns = Array.from({ length: 81 }, (_, i) => Math.round(10 ** ((4 * i) / 80))).filter((n, i, arr) => i === 0 || n !== arr[i - 1])
const gap = ns.map((n) => [n, Math.PI / 2 - wallisProduct(n)] as const)
const bound = ns.map((n) => [n, wallisProduct(n) / (2 * n)] as const)
const logN = ref(1)
const n = computed(() => Math.round(10 ** logN.value))
const w = computed(() => wallisProduct(n.value))
const rows = computed(() => [
  { tex: 'W_n', value: w.value.toFixed(12) },
  { tex: '\\pi/2', value: (Math.PI / 2).toFixed(12) },
  { tex: 'W_n\\,(1 + 1/(2n))', value: (w.value * (1 + 1 / (2 * n.value))).toFixed(12) },
  {
    tex: 'W_n \\le \\pi/2 \\le W_n(1+\\tfrac1{2n})',
    value: w.value <= Math.PI / 2 && Math.PI / 2 <= w.value * (1 + 1 / (2 * n.value)) ? 'holds' : 'fails',
    emphasis: w.value <= Math.PI / 2 && Math.PI / 2 <= w.value * (1 + 1 / (2 * n.value)) ? ('good' as const) : ('bad' as const),
  },
  { tex: '(\\pi/2 - W_n)\\cdot 8n/\\pi', value: (((Math.PI / 2 - w.value) * 8 * n.value) / Math.PI).toFixed(6) },
])
</script>

<template>
  <Figure>
    <Plot :x="{ min: 1, max: N_MAX, scale: 'log', label: 'n' }" :y="{ min: 1e-5, max: 1, scale: 'log' }" :height="300" label="Error of the Wallis product and its bound">
      <PlotRule :x="n" color="var(--ink-2)" />
      <PlotSeries :data="bound" mode="line" color="var(--c4)" />
      <PlotSeries :data="gap" mode="both" color="var(--c1)" :radius="2" />
    </Plot>
    <Readout :rows="rows" style="margin-top: 0.6rem" />
    <template #controls>
      <Slider v-model="logN" label="log₁₀ n" :min="0" :max="4" :step="0.05" :digits="2" />
      <span class="muted">n = {{ n }}</span>
    </template>
    <template #caption>
      Blue: the gap π/2 − W<sub>n</sub>. Orange: the bound W<sub>n</sub>/(2n) proved from I<sub>2n+1</sub> ≤ I<sub>2n</sub> ≤
      I<sub>2n−1</sub>. Both are straight lines of slope −1 on log–log axes: the error decays like 1/n, so each correct digit
      costs ten times more factors. The last readout shows that the gap is asymptotically π/(8n), half the bound.
    </template>
  </Figure>
</template>
