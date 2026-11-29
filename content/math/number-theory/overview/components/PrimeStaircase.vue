<script setup lang="ts">
/**
 * π(x) at six scales: an irregular staircase up close, a smooth curve close to Li(x) from far away.
 */
import { computed, ref, shallowRef } from 'vue'
import { Li, primeCounts, primesUpTo } from '@/numerics/primes'
import { Figure, Plot, PlotFunction, PlotSeries, Readout } from '@/viz'
import { maxGap, staircase, twinPairs } from '../model'

const SCALES = [30, 100, 1000, 10_000, 100_000, 1_000_000]
const primes = shallowRef(primesUpTo(SCALES.at(-1)!))
const X = ref(100)
const fmt = (n: number) => n.toLocaleString('en')
const pi = computed(() => primeCounts(primes.value, [X.value])[0]!)
const steps = computed(() => staircase(primes.value, X.value))
const xOverLog = (x: number) => (x < 2 ? NaN : x / Math.log(x))
const gap = computed(() => maxGap(primes.value, X.value))
const rows = computed(() => [
  { tex: `\\pi(${fmt(X.value)})`, value: fmt(pi.value) },
  { tex: '\\pi(X)\\,/\\,\\mathrm{Li}(X)', value: (pi.value / Li(X.value)).toFixed(4), emphasis: 'good' as const },
  { tex: '\\pi(X)\\,/\\,(X/\\log X)', value: (pi.value / xOverLog(X.value)).toFixed(4) },
  { tex: '\\text{largest gap } \\le X', value: `${gap.value.gap}, after ${fmt(gap.value.p)}` },
  { tex: '\\text{twin pairs } (p,p+2) \\le X', value: fmt(twinPairs(primes.value, X.value)) },
])
</script>

<template>
  <Figure wide>
    <div class="chips" style="margin-bottom: 0.8rem">
      <button v-for="s in SCALES" :key="s" class="chip" :class="{ active: X === s }" type="button" @click="X = s">X = {{ fmt(s) }}</button>
    </div>
    <Plot :x="{ min: 0, max: X, label: 'x' }" :y="{ min: 0, max: Math.max(pi, Li(X)) * 1.08 }" :height="320" label="The prime-counting function and two approximations">
      <PlotFunction :f="xOverLog" :from="2" color="var(--c2)" :width="1.6" />
      <PlotFunction :f="Li" :from="2" :samples="200" color="var(--c3)" :width="1.6" />
      <PlotSeries :data="steps" mode="line" color="var(--ink)" :width="1.8" />
    </Plot>
    <p class="legend muted">
      <span class="key" style="background: var(--ink)" /> π(x) · <span class="key" style="background: var(--c3)" /> Li(x) ·
      <span class="key" style="background: var(--c2)" /> x/log x
    </p>
    <Readout :rows="rows" />
    <template #caption>
      π(x) counts the primes up to x. At X = 30 or 100 it is a staircase with uneven steps: no formula predicts where
      the next one is. Zoom out: at X = 10⁶ the same staircase is a smooth curve lying almost on Li(x) = ∫₂<sup>x</sup>
      dt/log t. Meanwhile the largest gap keeps growing and twin primes keep appearing. Primes from a sieve of Eratosthenes
      up to 10⁶, computed in your browser.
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
