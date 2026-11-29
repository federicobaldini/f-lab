<script setup lang="ts">
/**
 * Reconstruct f^{(k)}(a) from N samples of f on the circle |w| = r. Each sample contributes the
 * vector (k!/N) f(w_j) w_j/(w_j − a)^{k+1}; the chain of these vectors ends at the trapezoidal value.
 */
import { computed, ref } from 'vue'
import { abs, c, type C, format, sub } from '@/numerics/complex'
import { arcPoints, Figure, Plane, PlanePath, PlanePoint, Plot, PlotSeries, Readout, Slider, square, Tex } from '@/viz'
import { niceStep } from '@/viz/axis'
import { chain, derivativeAt, errorCurve, exactIntegral, type LabFunction, labTex, sumTerms, trapezoidTerms } from '../model'

const fn = ref<LabFunction>('exp')
const a = ref<C>(c(0.45, 0.35))
const p = ref<C>(c(1.7, -0.9))
const r = ref(1.2)
const N = ref(12)
const k = ref(0)

const setup = computed(() => ({ fn: fn.value, p: p.value, r: r.value, a: a.value, k: k.value }))
const trap = computed(() => trapezoidTerms(setup.value, N.value))
const links = computed(() => chain(trap.value.terms))
const value = computed(() => sumTerms(trap.value.terms))
const exact = computed(() => exactIntegral(setup.value))
const fk = computed(() => derivativeAt(setup.value))
const aInside = computed(() => abs(a.value) < r.value)
const pInside = computed(() => fn.value === 'pole' && abs(p.value) < r.value)
const curve = computed(() => errorCurve(setup.value, 64).map(([n, e]) => [n, Math.max(e, 1e-17)] as const))
const circle = computed(() => arcPoints(c(), r.value, 0, 2 * Math.PI, 160))

const sizes = computed(() => {
  const m = Math.max(...trap.value.terms.map(abs), 1e-300)
  return trap.value.terms.map((t) => 1.8 + 4.5 * Math.sqrt(abs(t) / m))
})

const wView = computed(() => {
  const pts = [...links.value, exact.value, fk.value].filter((z) => Number.isFinite(z.re) && Number.isFinite(z.im) && abs(z) < 1e4)
  const xs = pts.map((z) => z.re)
  const ys = pts.map((z) => z.im)
  const half = Math.max(0.6, (Math.max(...xs) - Math.min(...xs)) * 0.6, (Math.max(...ys) - Math.min(...ys)) * 0.6)
  return square(half, (Math.max(...xs) + Math.min(...xs)) / 2, (Math.max(...ys) + Math.min(...ys)) / 2)
})
const wStep = computed(() => niceStep(wView.value.xMax - wView.value.xMin, 6))

const fkTex = computed(() => (k.value === 0 ? 'f(a)' : `f^{(${k.value})}(a)`))
const verdict = computed(() => {
  if (pInside.value) return aInside.value ? 'pole inside: the formula’s hypothesis fails, integral = 0' : 'pole inside, a outside: integral = −f⁽ᵏ⁾(a)'
  return aInside.value ? 'a inside: integral = f⁽ᵏ⁾(a)' : 'a outside: integral = 0'
})
const rows = computed(() => [
  { tex: `\\text{trapezoid, } N = ${N.value}`, value: format(value.value, 6) },
  { tex: '\\text{exact integral}', value: `${format(exact.value, 6)} · ${verdict.value}` },
  { tex: fkTex.value, value: format(fk.value, 6), emphasis: abs(sub(exact.value, fk.value)) < 1e-12 ? ('good' as const) : ('bad' as const) },
  { tex: '|\\text{trapezoid} - \\text{exact}|', value: abs(sub(value.value, exact.value)).toExponential(2) },
])
</script>

<template>
  <Figure wide>
    <div class="chips" style="margin-bottom: 0.7rem">
      <button v-for="(t, id) in labTex" :key="id" class="chip" :class="{ active: fn === id }" type="button" @click="fn = id">
        <Tex :tex="`f(z) = ${t}`" />
      </button>
    </div>
    <div class="two">
      <div>
        <p class="pane-title">z-plane: drag a<template v-if="fn === 'pole'"> and the pole p</template>; dots are the N samples, sized by their contribution</p>
        <Plane imag-unit="i" :view="square(2.2)" :grid="0.5" :ticks="1" label="Circle, sample points and the point a">
          <PlanePath :points="circle" style="stroke: var(--c1); stroke-width: 1.8; fill: var(--c1); fill-opacity: 0.07" />
          <PlanePoint v-for="(w, j) in trap.nodes" :key="'n' + j" :model-value="w" fixed :radius="sizes[j]" color="var(--c3)" />
          <PlanePoint v-if="fn === 'pole'" v-model="p" :radius="6" color="var(--c2)" label="p" />
          <PlanePoint v-model="a" :radius="7" color="var(--c4)" label="a" />
        </Plane>
      </div>
      <div>
        <p class="pane-title">w-plane: the N contributions added tip to tail; ring = exact value of the integral</p>
        <Plane imag-unit="i" :view="wView" :grid="wStep" :ticks="wStep * 2" label="Sum of the trapezoidal contributions">
          <PlanePath :points="links" style="stroke: var(--c3); stroke-width: 1.6; fill: none" />
          <PlanePoint :model-value="value" fixed :radius="4.5" color="var(--c3)" />
          <PlanePoint :model-value="exact" fixed :radius="9" color="transparent" style="stroke: var(--ink); stroke-width: 1.6" label="integral" />
          <PlanePoint v-if="abs(sub(exact, fk)) > 1e-9" :model-value="fk" fixed :radius="9" color="transparent" style="stroke: var(--c2); stroke-width: 1.6; stroke-dasharray: 3 3" :label="k === 0 ? 'f(a)' : 'f⁽ᵏ⁾(a)'" />
        </Plane>
      </div>
    </div>
    <Readout :rows="rows" style="margin-top: 0.8rem" />
    <Plot :x="{ min: 4, max: 64, label: 'N', integer: true }" :y="{ min: 1e-17, max: 10, scale: 'log', ticks: 6 }" :width="760" :height="220" label="Error of the trapezoidal rule against N" style="margin-top: 0.6rem">
      <PlotSeries :data="curve" mode="both" color="var(--c3)" :radius="1.8" />
    </Plot>
    <template #controls>
      <Slider v-model="r" label="radius r" :min="0.4" :max="2" :step="0.05" :digits="2" />
      <Slider v-model="N" label="samples N" :min="3" :max="64" />
      <Slider v-model="k" label="derivative k" :min="0" :max="3" />
      <button class="btn" type="button" @click="a = c()">a → centre</button>
    </template>
    <template #caption>
      With a inside the circle, the chain of contributions ends on f⁽ᵏ⁾(a), and the bottom plot shows the error of the
      N-point rule falling geometrically. Drag a outside: the same samples now add up to 0. With f = 1/(z − p), drag the
      pole inside the circle: the hypothesis “holomorphic on the closed disc” fails, and the integral no longer equals
      f(a). It is 0 if a is inside too, and −f⁽ᵏ⁾(a) if a is outside.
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
