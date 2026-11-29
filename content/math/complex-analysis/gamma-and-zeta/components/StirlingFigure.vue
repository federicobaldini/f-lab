<script setup lang="ts">
/** Error of Stirling's series for log Γ(x) against the number of correction terms K: an asymptotic series. */
import { computed, ref } from 'vue'
import { Figure, Plot, PlotSeries, Readout, Slider } from '@/viz'
import { logGamma, stirlingErrors } from '../model'

const x = ref(1)
const KMAX = 12
const errs = computed(() => stirlingErrors(x.value, KMAX).map((e) => Math.max(e, 1e-17)))
const data = computed(() => errs.value.map((e, K) => [K, e] as const))
const best = computed(() => errs.value.indexOf(Math.min(...errs.value)))
const rows = computed(() => [
  { tex: '\\log\\Gamma(x)', value: logGamma(x.value).toPrecision(15) },
  { tex: '\\text{best } K', value: String(best.value) },
  { tex: '\\text{smallest error}', value: errs.value[best.value]!.toExponential(2), emphasis: 'good' as const },
  { tex: `\\text{error with } K = ${KMAX}`, value: errs.value[KMAX]!.toExponential(2) },
])
</script>

<template>
  <Figure>
    <Plot :x="{ min: 0, max: KMAX, label: 'K (correction terms)', integer: true }" :y="{ min: 1e-17, max: 1, scale: 'log', ticks: 6 }" :height="280" label="Stirling error against the number of terms">
      <PlotSeries :data="data" mode="both" color="var(--c2)" :radius="3.5" />
    </Plot>
    <Readout :rows="rows" style="margin-top: 0.6rem" />
    <template #controls>
      <Slider v-model="x" label="x" :min="0.5" :max="4" :step="0.05" :digits="2" />
    </template>
    <template #caption>
      For fixed x, adding terms of Stirling's series first improves the approximation, then makes it worse: the series
      diverges for every x, because the Bernoulli numbers grow factorially. The best truncation moves to the right as
      x grows, and the best error shrinks very fast. At x = 4 it is about 10⁻¹² with the twelve terms shown. The
      reference value of log Γ(x) is exact to double precision, from the recurrence and Stirling at x + 30.
    </template>
  </Figure>
</template>
