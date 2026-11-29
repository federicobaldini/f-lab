<script setup lang="ts">
/**
 * Boundary data h on the unit circle (draggable knots or presets), its Poisson extension u as a heat
 * map, and the profiles u(re^{iθ}) approaching h as r → 1 without overshoot.
 */
import { computed, ref } from 'vue'
import { c, type C } from '@/numerics/complex'
import { arcPoints, Figure, Plane, PlanePath, PlanePoint, Plot, PlotSeries, Readout, Slider, square } from '@/viz'
import { boundaryPresets, piecewiseLinear, poissonIntegral, range, sampleBoundary } from '../model'

const K = 8
const knots = ref<number[]>([0.9, 0.2, -0.4, -1, -0.2, 0.6, 1.2, 0.3])
const selected = ref('custom')
const z = ref<C>(c(0.35, 0.25))
const r = ref(0.9)
const M = 256
const CELLS = 40

const h = computed(() => boundaryPresets.find((p) => p.id === selected.value)?.h ?? piecewiseLinear(knots.value))
const samples = computed(() => sampleBoundary(h.value, M))
const [lo, hi] = [computed(() => range(samples.value)[0]), computed(() => range(samples.value)[1])]
const scaleMax = computed(() => Math.max(Math.abs(lo.value), Math.abs(hi.value), 1e-9))

const cells = computed(() => {
  const step = 2 / CELLS
  const out: { x: number; y: number; v: number }[] = []
  for (let i = 0; i < CELLS; i++) {
    for (let j = 0; j < CELLS; j++) {
      const p = c(-1 + (i + 0.5) * step, -1 + (j + 0.5) * step)
      if (p.re * p.re + p.im * p.im >= 0.93) continue
      out.push({ x: -1 + i * step, y: -1 + (j + 1) * step, v: poissonIntegral(samples.value, p) / scaleMax.value })
    }
  }
  return { list: out, step }
})
const unit = arcPoints(c(), 1, 0, 2 * Math.PI, 160)
const rCircle = computed(() => arcPoints(c(), r.value, 0, 2 * Math.PI, 120))

const hData = computed(() => Array.from({ length: 361 }, (_, k) => [(2 * Math.PI * k) / 360, h.value((2 * Math.PI * k) / 360)] as const))
const uData = computed(() => Array.from({ length: 181 }, (_, k) => {
  const t = (2 * Math.PI * k) / 180
  return [t, poissonIntegral(samples.value, c(r.value * Math.cos(t), r.value * Math.sin(t)))] as const
}))
const uRange = computed(() => range(uData.value.map(([, v]) => v)))
const knotPoints = computed(() => knots.value.map((v, k) => c((2 * Math.PI * k) / K, v)))
const setKnot = (k: number, p: C) => (knots.value = knots.value.map((v, j) => (j === k ? Math.max(-1.4, Math.min(1.4, p.im)) : v)))

const mean = computed(() => samples.value.reduce((a, b) => a + b, 0) / M)
const rows = computed(() => [
  { tex: 'u(z)', value: poissonIntegral(samples.value, z.value).toFixed(5) },
  { tex: 'u(0)\\ \\text{vs}\\ \\frac{1}{2\\pi}\\int h', value: `${poissonIntegral(samples.value, c()).toFixed(5)} vs ${mean.value.toFixed(5)}`, emphasis: 'good' as const },
  {
    tex: '\\min_\\theta u(re^{i\\theta}),\\ \\max_\\theta u(re^{i\\theta})',
    value: `${uRange.value[0].toFixed(4)}, ${uRange.value[1].toFixed(4)} (data: ${lo.value.toFixed(4)}, ${hi.value.toFixed(4)})`,
    emphasis: uRange.value[0] >= lo.value - 1e-9 && uRange.value[1] <= hi.value + 1e-9 ? ('good' as const) : ('bad' as const),
  },
])
</script>

<template>
  <Figure wide>
    <div class="chips" style="margin-bottom: 0.7rem">
      <button v-for="p in boundaryPresets" :key="p.id" class="chip" :class="{ active: selected === p.id }" type="button" @click="selected = p.id">{{ p.label }}</button>
    </div>
    <div class="two">
      <div>
        <p class="pane-title">u = P[h] on 𝔻 (red positive, blue negative); dashed: |z| = r; drag z</p>
        <Plane imag-unit="i" :view="square(1.08)" :grid="false" :ticks="false" :axes="false" label="Harmonic extension of the boundary data">
          <template #default="{ X, Y, scale }">
            <rect
              v-for="(q, k) in cells.list"
              :key="k"
              :x="X(q.x)"
              :y="Y(q.y)"
              :width="cells.step * scale + 0.5"
              :height="cells.step * scale + 0.5"
              :class="q.v >= 0 ? 'pos' : 'neg'"
              :style="{ fillOpacity: Math.min(0.9, Math.abs(q.v) * 0.85) }"
            />
            <PlanePath :points="unit" style="stroke: var(--ink); stroke-width: 1.5; fill: none" />
            <PlanePath :points="rCircle" style="stroke: var(--ink); stroke-width: 1; stroke-dasharray: 4 4; fill: none" />
            <PlanePoint v-model="z" :radius="6" color="var(--c4)" label="z" />
          </template>
        </Plane>
      </div>
      <div>
        <template v-if="selected === 'custom'">
          <p class="pane-title">boundary data h(θ): drag the knots up and down (θ from 0 to 2π)</p>
          <Plane :view="{ xMin: -0.3, xMax: 6.6, yMin: -1.6, yMax: 1.6 }" :grid="false" :ticks="1" label="Boundary data knots">
            <PlanePath :points="hData.map(([t, v]) => c(t, v))" style="stroke: var(--c2); stroke-width: 2; fill: none" />
            <PlanePoint v-for="(p, k) in knotPoints" :key="k" :model-value="p" :radius="6" color="var(--c2)" :aria-label="`knot ${k + 1}`" @update:model-value="setKnot(k, $event)" />
          </Plane>
        </template>
        <p class="pane-title">h(θ) (red) and u(re<sup>iθ</sup>) (green) for the chosen r</p>
        <Plot :x="{ min: 0, max: 2 * Math.PI, label: 'θ' }" :y="{ min: -1.6, max: 1.6 }" :width="480" :height="220" label="Boundary data and the profile on the circle of radius r">
          <PlotSeries :data="hData" mode="line" color="var(--c2)" :width="1.6" />
          <PlotSeries :data="uData" mode="line" color="var(--c3)" :width="2" />
        </Plot>
      </div>
    </div>
    <Readout :rows="rows" style="margin-top: 0.8rem" />
    <template #controls>
      <Slider v-model="r" label="r" :min="0" :max="0.99" :step="0.01" :digits="2" />
    </template>
    <template #caption>
      u is the Poisson integral of h (trapezoidal rule on 256 samples). As r → 1 the green profile approaches h,
      uniformly where h is continuous. At the jumps of the step it passes through the midpoint and never overshoots:
      by the maximum principle u stays between the minimum and maximum of h. Fourier partial sums of the same step
      overshoot near the jumps (the Gibbs phenomenon). At r = 0 the profile is flat at the mean of h.
    </template>
  </Figure>
</template>

<style scoped>
.pane-title {
  margin: 0 0 0.4rem;
  font-size: 0.8rem;
  color: var(--muted);
}
.pos {
  fill: var(--c2);
}
.neg {
  fill: var(--c1);
}
</style>
