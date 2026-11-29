<script setup lang="ts">
/**
 * Taylor polynomials of the real function 1/(1 + x²) at a: they converge exactly on the interval
 * |x − a| < √(1 + a²), whose radius is the distance from a to the complex poles ±i.
 */
import { computed, ref } from 'vue'
import { c } from '@/numerics/complex'
import { arcPoints, Figure, Plane, PlanePath, PlanePoint, Plot, PlotBand, PlotFunction, Readout, Slider, square } from '@/viz'
import { lorentzian, radius, taylorCoefficients, taylorPolynomial } from '../model'

const a = ref(0)
const N = ref(12)
const R = computed(() => radius(a.value))
const coeffs = computed(() => taylorCoefficients(a.value, N.value))
const T = computed(() => (x: number) => taylorPolynomial(coeffs.value, a.value, x))
const centre = computed({ get: () => c(a.value, 0), set: () => {} })
const pole1 = ref(c(0, 1))
const pole2 = ref(c(0, -1))
const disc = computed(() => arcPoints(c(a.value, 0), R.value, 0, 2 * Math.PI, 160))
const diameter = computed(() => [c(a.value - R.value, 0), c(a.value + R.value, 0)])
const rows = computed(() => [
  { tex: 'R=|a-i|=\\sqrt{1+a^2}', value: R.value.toFixed(4) },
  { tex: '\\text{interval of convergence}', value: `(${(a.value - R.value).toFixed(3)}, ${(a.value + R.value).toFixed(3)})` },
  { tex: 'f(x)', value: 'smooth and bounded on all of ℝ', emphasis: 'good' as const },
])
</script>

<template>
  <Figure wide>
    <div class="two">
      <div>
        <p class="pane-title">the real line: f(x) = 1/(1 + x²) (black) and its Taylor polynomial of degree N at a (blue)</p>
        <Plot :x="{ min: -4, max: 4, label: 'x' }" :y="{ min: -0.6, max: 1.6 }" :width="480" :height="480" label="A real function and its Taylor polynomial">
          <PlotBand :x0="a - R" :x1="a + R" color="var(--c3)" :opacity="0.12" />
          <PlotFunction :f="lorentzian" color="var(--ink)" :width="2.4" />
          <PlotFunction :f="T" :samples="1200" color="var(--c1)" :width="2" />
        </Plot>
      </div>
      <div>
        <p class="pane-title">the complex plane: the poles ±i decide the radius</p>
        <Plane imag-unit="i" :view="square(3)" :grid="0.5" :ticks="1" label="Centre a, the poles ±i and the disc of convergence">
          <PlanePath :points="disc" style="stroke: var(--c3); stroke-width: 1.8; stroke-dasharray: 6 4; fill: var(--c3); fill-opacity: 0.1" />
          <PlanePath :points="diameter" style="stroke: var(--c3); stroke-width: 3" />
          <PlanePoint v-model="pole1" fixed color="var(--c2)" label="i" />
          <PlanePoint v-model="pole2" fixed color="var(--c2)" label="−i" />
          <PlanePoint v-model="centre" fixed color="var(--c1)" label="a" />
        </Plane>
      </div>
    </div>
    <Readout :rows="rows" style="margin-top: 0.6rem" />
    <template #controls>
      <Slider v-model="a" label="a" :min="-2" :max="2" :step="0.1" :digits="1" />
      <Slider v-model="N" label="N" :min="1" :max="60" />
    </template>
    <template #caption>
      Raise N: inside the shaded interval the Taylor polynomial hugs f, outside it swings away more and more wildly,
      although nothing happens to f at the ends of the interval. Move a: the interval is always the real diameter of the
      disc around a that passes through ±i, where 1 + z² = 0. The real function cannot explain its own Taylor series; the
      complex plane can.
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
