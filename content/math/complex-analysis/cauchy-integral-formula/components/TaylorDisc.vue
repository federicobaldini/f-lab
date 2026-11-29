<script setup lang="ts">
/**
 * Taylor coefficients at a of f(z) = 1/((z − p₁)(z − p₂)), computed from samples on the circle
 * |z − a| = d/2. Their decay rate |c_n| ≈ C d^{−n} reveals d, the distance to the nearest pole.
 */
import { computed, ref } from 'vue'
import { abs, c, type C, sub } from '@/numerics/complex'
import { laurentCoefficients } from '@/numerics/circle'
import { arcPoints, Figure, Plane, PlanePath, PlanePoint, Plot, PlotSeries, Readout, square } from '@/viz'
import { rootEstimate, twoPoles, twoPoleTaylor } from '../model'

const a = ref<C>(c(-0.3, -0.2))
const p1 = ref<C>(c(0.9, 0.9))
const p2 = ref<C>(c(-1.6, 1.4))
const COUNT = 40

const d = computed(() => Math.min(abs(sub(p1.value, a.value)), abs(sub(p2.value, a.value))))
const degenerate = computed(() => d.value < 0.05 || abs(sub(p1.value, p2.value)) < 1e-6)
const numeric = computed(() => (degenerate.value ? [] : laurentCoefficients(twoPoles(p1.value, p2.value), a.value, d.value / 2, 0, COUNT, 128)))
const exact = computed(() => (degenerate.value ? [] : twoPoleTaylor(p1.value, p2.value, a.value, COUNT + 1)))

const numData = computed(() => numeric.value.map((v, n) => [n, abs(v)] as const))
const exData = computed(() => exact.value.map((v, n) => [n, abs(v)] as const))
const guide = computed(() => {
  if (!exact.value.length) return []
  const c0 = abs(exact.value[COUNT]!) * d.value ** COUNT
  return Array.from({ length: COUNT + 1 }, (_, n) => [n, c0 * d.value ** -n] as const)
})
const yRange = computed(() => {
  const vals = exData.value.map(([, v]) => v).filter((v) => v > 0)
  if (!vals.length) return { min: 1e-6, max: 1e6 }
  const lo = Math.min(...vals)
  const hi = Math.max(...vals)
  return { min: 10 ** Math.floor(Math.log10(lo) - 0.5), max: 10 ** Math.ceil(Math.log10(hi) + 0.5) }
})

const disc = computed(() => arcPoints(a.value, d.value, 0, 2 * Math.PI, 160))
const sampleCircle = computed(() => arcPoints(a.value, d.value / 2, 0, 2 * Math.PI, 80))
const nearest = computed(() => (abs(sub(p1.value, a.value)) <= abs(sub(p2.value, a.value)) ? 1 : 2))

const rows = computed(() => {
  if (degenerate.value) return [{ tex: '\\text{status}', value: 'move a away from the poles (and the poles apart)' }]
  const relErr = Math.max(...numeric.value.map((v, n) => abs(sub(v, exact.value[n]!)) / abs(exact.value[n]!)))
  return [
    { tex: 'd = \\min_k |p_k - a|', value: d.value.toFixed(4) },
    { tex: `|c_{${COUNT}}|^{-1/${COUNT}}`, value: rootEstimate(exact.value[COUNT]!, COUNT).toFixed(4), emphasis: 'good' as const },
    { tex: '\\max_n |c_n^{\\text{trap}} - c_n| / |c_n|', value: relErr.toExponential(1) },
  ]
})
</script>

<template>
  <Figure wide>
    <div class="two">
      <div>
        <p class="pane-title">drag the centre a and the poles p₁, p₂ of f(z) = 1/((z − p₁)(z − p₂))</p>
        <Plane imag-unit="i" :view="square(2.4)" :grid="0.5" :ticks="1" label="Centre, poles and the disc of convergence">
          <PlanePath :points="disc" style="stroke: var(--c1); stroke-width: 1.8; stroke-dasharray: 6 4; fill: var(--c1); fill-opacity: 0.08" />
          <PlanePath :points="sampleCircle" style="stroke: var(--c3); stroke-width: 1.2; stroke-dasharray: 2 3; fill: none" />
          <PlanePoint v-model="p1" :radius="6.5" :color="nearest === 1 ? 'var(--c2)' : 'var(--c5)'" label="p₁" />
          <PlanePoint v-model="p2" :radius="6.5" :color="nearest === 2 ? 'var(--c2)' : 'var(--c5)'" label="p₂" />
          <PlanePoint v-model="a" :radius="7" color="var(--c4)" label="a" />
        </Plane>
      </div>
      <div>
        <p class="pane-title">|cₙ| against n (log scale): dots from samples, line exact, dashed C·d⁻ⁿ</p>
        <Plot :x="{ min: 0, max: COUNT, label: 'n', integer: true }" :y="{ ...yRange, scale: 'log', ticks: 6 }" :height="380" :width="480" label="Size of the Taylor coefficients">
          <PlotSeries :data="guide" mode="line" color="var(--ink-2)" :width="1" />
          <PlotSeries :data="exData" mode="line" color="var(--c1)" :width="1.6" />
          <PlotSeries :data="numData" mode="points" color="var(--c3)" :radius="2.6" />
        </Plot>
        <Readout :rows="rows" style="margin-top: 0.6rem" />
      </div>
    </div>
    <template #caption>
      The coefficients are computed only from values of f on the small dotted circle, by the Cauchy formula for
      derivatives. Their decay rate still knows where the nearest pole is: |cₙ|<sup>−1/n</sup> approaches d, the radius
      of the largest disc around a (dashed) free of poles. Drag the far pole: the coefficients change, but their decay rate does not, until it becomes
      the nearer one.
    </template>
  </Figure>
</template>

<style scoped>
.pane-title {
  margin: 0 0 0.4rem;
  font-size: 0.8rem;
  color: var(--muted);
}
</style>
