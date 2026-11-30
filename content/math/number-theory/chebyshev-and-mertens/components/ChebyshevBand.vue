<script setup lang="ts">
/**
 * π(x) log x / x, θ(x)/x and ψ(x)/x on a logarithmic x-axis up to 10⁷, inside the band [log 2, log 4]
 * proved in the module, with Chebyshev's sharper constants and the prime number theorem's value 1.
 */
import { computed, ref } from 'vue'
import { Figure, Plot, PlotBand, PlotRule, PlotSeries, Readout } from '@/viz'
import { CHEBYSHEV_A, logSpaced, primeFunctions, sievedPrimes } from '../model'

const XMAX = 10_000_000
const f = primeFunctions(sievedPrimes(XMAX))
const xs = logSpaced(10, XMAX, 500)
const ratioPi = xs.map((x) => [x, (f.pi(x) * Math.log(x)) / x] as const)
const ratioTheta = xs.map((x) => [x, f.theta(x) / x] as const)
const ratioPsi = xs.map((x) => [x, f.psi(x) / x] as const)

const DECADES = [2, 3, 4, 5, 6, 7]
const k = ref(7)
const X = computed(() => 10 ** k.value)
const fmt = (v: number) => v.toLocaleString('en')
const rows = computed(() => {
  const x = X.value
  const inBand = (r: number) => (r > Math.LN2 && r < Math.log(4) ? ('good' as const) : ('bad' as const))
  const rp = (f.pi(x) * Math.log(x)) / x
  const rt = f.theta(x) / x
  const rs = f.psi(x) / x
  return [
    { tex: `\\pi(10^{${k.value}})`, value: fmt(f.pi(x)) },
    { tex: '\\pi(X)\\log X / X', value: rp.toFixed(5), emphasis: inBand(rp) },
    { tex: '\\theta(X)/X', value: rt.toFixed(5), emphasis: inBand(rt) },
    { tex: '\\psi(X)/X', value: rs.toFixed(5), emphasis: inBand(rs) },
    { tex: '(\\psi(X) - \\theta(X))/\\sqrt X', value: ((f.psi(x) - f.theta(x)) / Math.sqrt(x)).toFixed(4) },
  ]
})
</script>

<template>
  <Figure>
    <Plot :x="{ min: 10, max: XMAX, scale: 'log', label: 'x' }" :y="{ min: 0.5, max: 1.5 }" :height="330" label="Three normalised prime-counting functions inside the band between log 2 and log 4">
      <PlotBand :y0="Math.LN2" :y1="Math.log(4)" color="var(--c3)" :opacity="0.12" />
      <PlotRule :y="CHEBYSHEV_A" color="var(--c5)" label="Chebyshev 0.921" />
      <PlotRule :y="(6 * CHEBYSHEV_A) / 5" color="var(--c5)" label="Chebyshev 1.106" />
      <PlotRule :y="1" color="var(--ink-2)" :dashed="false" />
      <PlotRule :x="X" color="var(--muted)" />
      <PlotSeries :data="ratioTheta" mode="line" color="var(--c1)" :width="1.6" />
      <PlotSeries :data="ratioPsi" mode="line" color="var(--c2)" :width="1.6" />
      <PlotSeries :data="ratioPi" mode="line" color="var(--ink)" :width="1.8" />
    </Plot>
    <p class="legend muted">
      <span class="key" style="background: var(--ink)" /> π(x) log x / x · <span class="key" style="background: var(--c1)" /> θ(x)/x ·
      <span class="key" style="background: var(--c2)" /> ψ(x)/x · shaded: [log 2, log 4], proved here
    </p>
    <Readout :rows="rows" />
    <template #controls>
      <div class="chips">
        <button v-for="d in DECADES" :key="d" class="chip" :class="{ active: k === d }" type="button" @click="k = d">X = 10<sup>{{ d }}</sup></button>
      </div>
    </template>
    <template #caption>
      The shaded band is what the central binomial coefficient proves: from some point on, all three ratios stay between
      log 2 ≈ 0.693 and log 4 ≈ 1.386. Chebyshev’s finer method narrowed it to [0.921, 1.106] (dashed). The ratios do tend to
      1, but that is the prime number theorem, which no estimate in this module reaches. Note how slowly π(x) log x / x
      comes down: it is still about 1.07 at 10⁷, while θ(x)/x and ψ(x)/x are within 0.2 %. The gap between ψ and θ is of
      order √x (last readout). Choose X to read the values. Primes from a sieve up to 10⁷, computed in your browser.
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
