<script setup lang="ts">
/**
 * The prime factorisation of C(2n, n): each prime p ≤ 2n plotted at height v_p log p, coloured by the four
 * groups of Erdős's proof of Bertrand's postulate, with the bound p^{v_p} ≤ 2n and the empty zone (2n/3, n].
 */
import { computed, ref } from 'vue'
import { Figure, Plot, PlotBand, PlotFunction, PlotRule, PlotSeries, Readout, Slider } from '@/viz'
import { bertrandPrime, type BinomialGroup, centralBinomialFactors, erdosSides, groupLogs, logCentralBinomial } from '../model'

const n = ref(50)
const PRESETS = [10, 50, 200, 467, 468, 1000]
const factors = computed(() => centralBinomialFactors(n.value))
const series = (g: BinomialGroup) => computed(() => factors.value.filter((f) => f.group === g).map((f) => [f.p, f.v * Math.log(f.p)] as const))
const small = series('small')
const middle = series('middle')
const gap = series('gap')
const large = series('large')
const logs = computed(() => groupLogs(factors.value))
const L = computed(() => Math.log(2 * n.value))
const sides = computed(() => erdosSides(n.value))
const fmt = (v: number) => v.toFixed(1)
const rows = computed(() => {
  const g = logs.value
  const m = n.value
  const p = bertrandPrime(m)
  return [
    { tex: `\\log\\binom{${2 * m}}{${m}}\\ \\ge\\ n\\log4-\\log 2n`, value: `${fmt(logCentralBinomial(m))} ≥ ${fmt(sides.value.lhs)}` },
    { tex: 'p\\le\\sqrt{2n}:\\ \\le\\sqrt{2n}\\,\\log 2n', value: `${fmt(g.small)} ≤ ${fmt(Math.sqrt(2 * m) * L.value)}` },
    { tex: '\\sqrt{2n}<p\\le\\tfrac{2n}3:\\ \\le\\tfrac{2n}3\\log 4', value: `${fmt(g.middle)} ≤ ${fmt(((2 * m) / 3) * Math.log(4))}` },
    { tex: '\\tfrac{2n}3<p\\le n', value: fmt(g.gap), emphasis: g.gap === 0 ? ('good' as const) : undefined },
    { tex: 'n<p\\le 2n', value: `${fmt(g.large)} (smallest such p: ${p ?? 'none'})` },
    {
      tex: '\\text{without } n<p\\le2n:\\ \\ n\\log4-\\log2n \\le \\sqrt{2n}\\log2n+\\tfrac{2n}3\\log4\\ ?',
      value: sides.value.lhs > sides.value.rhs ? `false (${fmt(sides.value.lhs)} > ${fmt(sides.value.rhs)}): a prime is forced` : `true (${fmt(sides.value.lhs)} ≤ ${fmt(sides.value.rhs)}): no contradiction yet`,
      emphasis: sides.value.lhs > sides.value.rhs ? ('good' as const) : ('bad' as const),
    },
  ]
})
const radius = computed(() => (n.value > 300 ? 2 : 3))
</script>

<template>
  <Figure>
    <Plot :x="{ min: 0, max: 2 * n + 1, label: 'p' }" :y="{ min: 0, max: L * 1.12, label: 'vₚ log p' }" :height="320" :label="`Exponent times log p of each prime in the central binomial coefficient for n = ${n}`">
      <PlotBand :x0="(2 * n) / 3" :x1="n" color="var(--muted)" :opacity="0.14" />
      <PlotRule :y="L" color="var(--ink-2)" label="log 2n" />
      <PlotRule :x="Math.sqrt(2 * n)" color="var(--c1)" label="√2n" />
      <PlotFunction :f="Math.log" :from="2" :to="2 * n" color="var(--muted)" :width="1" />
      <PlotSeries :data="small" color="var(--c1)" :radius="radius" />
      <PlotSeries :data="middle" color="var(--c3)" :radius="radius" />
      <PlotSeries :data="gap" color="var(--c4)" :radius="radius" />
      <PlotSeries :data="large" color="var(--c2)" :radius="radius" />
    </Plot>
    <p class="legend muted">
      <span class="key" style="background: var(--c1)" /> p ≤ √2n · <span class="key" style="background: var(--c3)" /> √2n &lt; p ≤ 2n/3 ·
      <span class="key" style="background: var(--c4)" /> 2n/3 &lt; p ≤ n (shaded) · <span class="key" style="background: var(--c2)" /> n &lt; p ≤ 2n · thin curve: log p
    </p>
    <Readout :rows="rows" />
    <template #controls>
      <Slider v-model="n" label="n" :min="2" :max="1000" />
      <div class="chips">
        <button v-for="m in PRESETS" :key="m" class="chip" :class="{ active: n === m }" type="button" @click="n = m">n = {{ m }}</button>
      </div>
    </template>
    <template #caption>
      Each prime p ≤ 2n sits at height v<sub>p</sub> log p, where v<sub>p</sub> is its exponent in C(2n, n), so the heights add
      up to log C(2n, n). Check the three facts of the proof: no point rises above log 2n (p<sup>v</sup> ≤ 2n); right of √2n
      every point is on the curve log p or on the axis (v ≤ 1); and for n ≥ 3 every prime in the shaded zone (2n/3, n] has
      exponent 0. The primes in (n, 2n] always lie on the curve. The last readout asks whether C(2n, n) could be that large
      without them. From n = 468 on, it cannot.
    </template>
  </Figure>
</template>

<style scoped>
.legend {
  font-size: 0.8rem;
  margin: 0.2rem 0 0.6rem;
}
.key {
  display: inline-block;
  width: 0.7rem;
  height: 0.7rem;
  border-radius: 50%;
  vertical-align: -0.05rem;
}
</style>
