<script setup lang="ts">
/** π(x) against x/log x and Li(x), and θ(x)/x, for x up to two million (sieve of Eratosthenes). */
import { computed, shallowRef } from 'vue'
import { Figure, Plot, PlotRule, PlotSeries, Readout } from '@/viz'
import { Li, primeCounts, primesUpTo } from '@/numerics/primes'

const XMAX = 2_000_000
const primes = shallowRef(primesUpTo(XMAX))
const xs = Array.from({ length: 160 }, (_, j) => Math.round(10 * (XMAX / 10) ** (j / 159)))
const counts = computed(() => primeCounts(primes.value, xs))
const theta = computed(() => {
  const out: number[] = []
  let s = 0
  let i = 0
  for (const x of xs) {
    while (i < primes.value.length && primes.value[i]! <= x) s += Math.log(primes.value[i++]!)
    out.push(s / x)
  }
  return out
})
const rLog = computed(() => xs.map((x, j) => [x, counts.value[j]! / (x / Math.log(x))] as const))
const rLi = computed(() => xs.map((x, j) => [x, counts.value[j]! / Li(x)] as const))
const rTheta = computed(() => xs.map((x, j) => [x, theta.value[j]!] as const))
const last = xs.length - 1
const rows = computed(() => [
  { tex: `\\pi(${XMAX.toLocaleString('en')})`, value: String(counts.value[last]) },
  { tex: '\\pi(x)\\big/\\tfrac{x}{\\log x}', value: rLog.value[last]![1].toFixed(5) },
  { tex: '\\pi(x)/\\mathrm{Li}(x)', value: rLi.value[last]![1].toFixed(5), emphasis: 'good' as const },
  { tex: '\\theta(x)/x', value: rTheta.value[last]![1].toFixed(5) },
])
</script>

<template>
  <Figure>
    <Plot :x="{ min: 10, max: XMAX, scale: 'log', label: 'x' }" :y="{ min: 0.6, max: 1.4 }" :height="300" label="Prime counting ratios">
      <PlotRule :y="1" color="var(--ink-2)" />
      <PlotSeries :data="rLog" mode="line" color="var(--c2)" :width="2" />
      <PlotSeries :data="rLi" mode="line" color="var(--c3)" :width="2" />
      <PlotSeries :data="rTheta" mode="line" color="var(--c1)" :width="2" />
    </Plot>
    <p class="legend muted">
      <span class="key" style="background: var(--c2)" /> π(x)/(x/log x) · <span class="key" style="background: var(--c3)" /> π(x)/Li(x) ·
      <span class="key" style="background: var(--c1)" /> θ(x)/x
    </p>
    <Readout :rows="rows" />
    <template #caption>
      All three ratios tend to 1: this is the prime number theorem, in three equivalent forms. The ratio with x/log x
      approaches 1 very slowly, roughly like 1 + 1/log x. The ratio with Li(x) = ∫₂<sup>x</sup> dt/log t is already
      within a fraction of a percent. Primes from a sieve of Eratosthenes up to 2·10⁶, computed in your browser.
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
