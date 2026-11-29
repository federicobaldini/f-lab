<script setup lang="ts">
/** S_N = Σ n^{−p} on a log N axis, bracketed by the integral-test bounds. */
import { computed, ref } from 'vue'
import { type Datum, Figure, Plot, PlotRule, PlotSeries, Readout, Slider } from '@/viz'
import { integralBounds, pSeriesPartialSums } from '../model'

const p = ref(1)
const NMAX = 10_000
const Ns = Array.from(new Set(Array.from({ length: 140 }, (_, j) => Math.round(10 ** ((j / 139) * 4))))).sort((a, b) => a - b)
const S = computed(() => pSeriesPartialSums(p.value, Ns))
const series = computed<Datum[]>(() => Ns.map((N, k) => [N, S.value[k]!]))
const lower = computed<Datum[]>(() => Ns.map((N) => [N, integralBounds(p.value, N).lower]))
const upper = computed<Datum[]>(() => Ns.map((N) => [N, integralBounds(p.value, N).upper]))
const yMax = computed(() => integralBounds(p.value, NMAX).upper * 1.08)
const SN = computed(() => S.value.at(-1)!)
const converges = computed(() => p.value > 1)
const zetaEstimate = computed(() => SN.value + NMAX ** (1 - p.value) / (p.value - 1) - NMAX ** -p.value / 2)
const known: Record<string, [number, string]> = { '2.00': [Math.PI ** 2 / 6, 'π²/6'], '4.00': [Math.PI ** 4 / 90, 'π⁴/90'] }
const rows = computed(() => {
  const b = integralBounds(p.value, NMAX)
  const out = [
    { tex: 'S_{10^4}', value: SN.value.toFixed(6) },
    { tex: '\\int_1^{N+1} x^{-p}\\,\\d x \\le S_N \\le 1 + \\int_1^{N} x^{-p}\\,\\d x', value: `${b.lower.toFixed(4)} ≤ ${SN.value.toFixed(4)} ≤ ${b.upper.toFixed(4)}` },
    { tex: '\\text{verdict}', value: converges.value ? `bounded by 1 + 1/(p − 1) = ${(1 + 1 / (p.value - 1)).toFixed(4)}: converges` : 'lower bound → ∞: diverges', emphasis: converges.value ? ('good' as const) : ('bad' as const) },
  ]
  if (converges.value) {
    const k = known[p.value.toFixed(2)]
    out.push({ tex: '\\zeta(p) \\approx S_N + \\frac{N^{1-p}}{p-1} - \\frac{N^{-p}}{2}', value: `${zetaEstimate.value.toFixed(10)}${k ? `   (${k[1]} = ${k[0].toFixed(10)})` : ''}` })
  }
  return out
})
</script>

<template>
  <Figure>
    <Plot :x="{ min: 1, max: NMAX, scale: 'log', label: 'N' }" :y="{ min: 0, max: yMax, label: 'S_N' }" :height="300" label="Partial sums of the p-series with integral bounds">
      <PlotRule v-if="converges" :y="1 + 1 / (p - 1)" label="1 + 1/(p − 1)" color="var(--c3)" />
      <PlotSeries :data="upper" mode="line" color="var(--c4)" :width="1.2" />
      <PlotSeries :data="lower" mode="line" color="var(--c4)" :width="1.2" />
      <PlotSeries :data="series" mode="line" color="var(--c1)" :width="2.4" />
    </Plot>
    <Readout :rows="rows" style="margin-top: 0.6rem" />
    <template #controls>
      <Slider v-model="p" label="p" :min="0.3" :max="4" :step="0.05" :digits="2" />
    </template>
    <template #caption>
      The blue curve is S<sub>N</sub> = Σ<sub>n≤N</sub> n<sup>−p</sup>, with the horizontal axis on a log scale. It is
      trapped between the two orange integral bounds, which are proved in the Riemann integral module. For p = 1 the
      bounds are log(N + 1) and 1 + log N: straight lines on this axis, so the harmonic series diverges, but only
      logarithmically. For p &gt; 1 the upper bound is capped by 1 + 1/(p − 1).
    </template>
  </Figure>
</template>
