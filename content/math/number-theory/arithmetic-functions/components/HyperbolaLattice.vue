<script setup lang="ts">
/**
 * The Dirichlet hyperbola method. Left: the lattice points (a, b) with ab ≤ N, which number D(N) = Σ_{n ≤ N} d(n),
 * split by the lines a = √N and b = √N into two strips and the square counted by both. Right: the error
 * Δ(x) = D(x) − x log x − (2γ − 1)x for x ≤ 10⁴, inside the band ±√x.
 */
import { computed, ref } from 'vue'
import { Figure, Plot, PlotFunction, PlotSeries, Readout, Slider } from '@/viz'
import { divisorCount, divisorMainTerm, divisorSummatory, hyperbolaPoints, summatory } from '../model'

const XMAX = 10000
const D = summatory(divisorCount(XMAX))
const N = ref(36)
const r = computed(() => Math.floor(Math.sqrt(N.value)))
const pts = computed(() => hyperbolaPoints(N.value))
const byRegion = (reg: string) => pts.value.filter((p) => p.region === reg).map((p) => [p.a, p.b] as const)
const left = computed(() => byRegion('left'))
const bottom = computed(() => byRegion('bottom'))
const square = computed(() => byRegion('square'))
const lim = computed(() => N.value + 1)
const dN = computed(() => divisorSummatory(N.value))
const stripSum = computed(() => {
  let s = 0
  for (let a = 1; a <= r.value; a++) s += Math.floor(N.value / a)
  return s
})
const err = computed(() => {
  const out: [number, number][] = []
  for (let x = 1; x <= XMAX; x += x < 200 ? 1 : 5) out.push([x, D[x]! - divisorMainTerm(x)])
  return out
})
const delta = computed(() => dN.value - divisorMainTerm(N.value))
const rows = computed(() => [
  { tex: 'D(N) = \\#\\{(a,b) : ab \\le N\\}', value: String(dN.value) },
  { tex: '\\sum_{a \\le \\sqrt N} \\lfloor N/a \\rfloor', value: `${stripSum.value} (points with a ≤ ${r.value})` },
  { tex: '2\\sum_{a \\le \\sqrt N}\\lfloor N/a\\rfloor - \\lfloor\\sqrt N\\rfloor^2', value: `${2 * stripSum.value} − ${r.value * r.value} = ${2 * stripSum.value - r.value * r.value}`, emphasis: 'good' as const },
  { tex: 'N\\log N + (2\\gamma - 1)N', value: divisorMainTerm(N.value).toFixed(2) },
  { tex: '\\Delta(N)/\\sqrt N', value: (delta.value / Math.sqrt(N.value)).toFixed(3) },
])
</script>

<template>
  <Figure wide>
    <div class="two">
      <div>
        <p class="pane-title">lattice points under ab = N; blue: a ≤ √N, orange: b ≤ √N, green: both</p>
        <Plot :x="{ min: 0, max: lim, label: 'a', integer: true }" :y="{ min: 0, max: lim, label: 'b', integer: true }" :width="420" :height="420" :label="`Lattice points under the hyperbola ab = ${N}`">
          <template #default="{ X, Y }">
            <rect :x="X(0)" :y="Y(r + 0.5)" :width="X(r + 0.5) - X(0)" :height="Y(0) - Y(r + 0.5)" class="sq" />
            <PlotFunction :f="(x: number) => N / x" :from="N / lim" :to="lim" color="var(--ink-2)" :width="1.4" />
            <PlotSeries :data="left" color="var(--c1)" :radius="N > 60 ? 1.8 : 3" />
            <PlotSeries :data="bottom" color="var(--c4)" :radius="N > 60 ? 1.8 : 3" />
            <PlotSeries :data="square" color="var(--c3)" :radius="N > 60 ? 1.8 : 3" />
          </template>
        </Plot>
      </div>
      <div>
        <p class="pane-title">Δ(x) = D(x) − x log x − (2γ − 1)x for x ≤ 10⁴, with ±√x</p>
        <Plot :x="{ min: 0, max: XMAX, label: 'x' }" :y="{ min: -110, max: 110, label: 'Δ(x)' }" :width="420" :height="420" label="Error term of the divisor problem against x, with the curves plus and minus square root of x">
          <PlotFunction :f="(x: number) => Math.sqrt(x)" color="var(--c2)" :width="1.2" />
          <PlotFunction :f="(x: number) => -Math.sqrt(x)" color="var(--c2)" :width="1.2" />
          <PlotSeries :data="err" mode="line" color="var(--c1)" :width="0.8" />
        </Plot>
      </div>
    </div>
    <Readout :rows="rows" style="margin-top: 0.6rem" />
    <template #controls>
      <Slider v-model="N" label="N" :min="2" :max="120" />
    </template>
    <template #caption>
      Each lattice point (a, b) under the hyperbola is a factorisation n = ab with n ≤ N, so there are D(N) = d(1) + ⋯ + d(N) of
      them. Counting column by column needs N columns. The hyperbola method counts only the columns a ≤ √N (blue and green)
      and the rows b ≤ √N (orange and green), and subtracts the green square, which both counts include. On the right, the
      error left after the two main terms stays within ±√x over this whole range, consistent with the bound O(√x) of the theorem, and is usually much smaller.
    </template>
  </Figure>
</template>

<style scoped>
.pane-title {
  margin: 0 0 0.3rem;
  font-size: 0.8rem;
  color: var(--muted);
}
.sq {
  fill: var(--c3);
  opacity: 0.12;
}
</style>
