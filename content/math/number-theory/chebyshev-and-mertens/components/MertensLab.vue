<script setup lang="ts">
/**
 * The residuals of Mertens' three theorems on a logarithmic x-axis up to 10⁷, and, as a counter-case, the
 * sieve heuristic π(x) ≈ x Π_{p ≤ √x}(1 − 1/p), whose ratio tends to e^γ/2 and not to 1.
 */
import { computed, ref } from 'vue'
import { Figure, Plot, PlotBand, PlotFunction, PlotRule, PlotSeries, Readout } from '@/viz'
import { EULER_GAMMA, logSpaced, MEISSEL_MERTENS, mertensResiduals, primeFunctions, sievedPrimes } from '../model'

type Key = 'first' | 'second' | 'third' | 'sieve'
const XMAX = 10_000_000
const f = primeFunctions(sievedPrimes(XMAX))
const xs = logSpaced(2, XMAX, 700)
const residuals = xs.map((x) => mertensResiduals(f, x))
const curve = (k: Key, from = 2) => xs.flatMap((x, j) => (x >= from ? [[x, residuals[j]![k]] as const] : []))
const data: Record<Key, readonly (readonly [number, number])[]> = { first: curve('first'), second: curve('second'), third: curve('third'), sieve: curve('sieve', 4) }

const HALF_EG = Math.exp(EULER_GAMMA) / 2
const VIEWS: Record<Key, { chip: string; tex: string; y: [number, number]; limit: number; limitLabel: string; envelope?: boolean }> = {
  first: { chip: 'Mertens 1', tex: '\\sum_{p\\le x}\\frac{\\log p}{p}-\\log x', y: [-2.2, 0.4], limit: 0, limitLabel: '0' },
  second: { chip: 'Mertens 2', tex: '\\sum_{p\\le x}\\frac1p-\\log\\log x-M', y: [-0.6, 0.8], limit: 0, limitLabel: '0', envelope: true },
  third: { chip: 'Mertens 3', tex: 'e^{\\gamma}\\log x\\prod_{p\\le x}\\Big(1-\\frac1p\\Big)', y: [0.4, 1.4], limit: 1, limitLabel: '1', envelope: true },
  sieve: { chip: 'Sieve heuristic', tex: '\\pi(x)\\Big/ x\\prod_{p\\le\\sqrt x}\\Big(1-\\frac1p\\Big)', y: [0.7, 1.5], limit: HALF_EG, limitLabel: 'e^γ/2 ≈ 0.891' },
}
const view = ref<Key>('third')
const v = computed(() => VIEWS[view.value])
const envelope = (x: number) => v.value.limit + 1 / Math.log(x)
const envelopeLow = (x: number) => v.value.limit - 1 / Math.log(x)
const rows = computed(() => [
  ...[3, 5, 7].map((e) => ({ tex: `${v.value.tex}\\ \\text{at } x=10^{${e}}`, value: mertensResiduals(f, 10 ** e)[view.value].toFixed(5) })),
  { tex: 'M', value: MEISSEL_MERTENS.toFixed(10) },
  { tex: 'e^{-\\gamma}', value: Math.exp(-EULER_GAMMA).toFixed(10) },
])
</script>

<template>
  <Figure>
    <Plot :x="{ min: 2, max: XMAX, scale: 'log', label: 'x' }" :y="{ min: v.y[0], max: v.y[1] }" :height="320" :label="`${v.chip}: residual against x on a logarithmic axis`">
      <PlotBand v-if="view === 'first'" :y0="-2" :y1="0" color="var(--c3)" :opacity="0.1" />
      <template v-if="v.envelope">
        <PlotFunction :f="envelope" :from="2.5" color="var(--c3)" :width="1.1" />
        <PlotFunction :f="envelopeLow" :from="2.5" color="var(--c3)" :width="1.1" />
      </template>
      <PlotRule v-if="view === 'sieve'" :y="1" color="var(--c4)" label="heuristic: 1" />
      <PlotRule :y="v.limit" color="var(--ink-2)" :label="v.limitLabel" />
      <PlotSeries :data="data[view]" mode="line" color="var(--c1)" :width="1.6" />
    </Plot>
    <Readout :rows="rows" />
    <template #controls>
      <div class="chips">
        <button v-for="(w, key) in VIEWS" :key="key" class="chip" :class="{ active: view === key }" type="button" @click="view = key">{{ w.chip }}</button>
      </div>
    </template>
    <template #caption>
      <b>Mertens 1:</b> the difference Σ log p/p − log x stays bounded (shaded: between −2 and 0 on this range). It does not
      tend to 0: it settles near −1.33. <b>Mertens 2</b> and <b>3:</b> the residuals shrink inside the envelope ±1/log x (green). The theorems
      give an error O(1/log x), and on this range the constant 1 suffices. The product tends to e<sup>−γ</sup>/log x, with Euler’s constant γ.
      <b>Sieve heuristic:</b> if “p does not divide n” were independent events for the primes p ≤ √x, π(x) would be about
      x Π<sub>p ≤ √x</sub>(1 − 1/p). The ratio drifts below 1, towards e<sup>γ</sup>/2 ≈ 0.891. Sums over the primes up to 10⁷,
      computed in your browser.
    </template>
  </Figure>
</template>
