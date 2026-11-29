<script setup lang="ts">
/**
 * Drag zeros, poles and a circle γ. The image curve f(γ) (radially compressed) winds around 0
 * exactly (zeros − poles inside γ) times; the unwrapped argument along γ rises by 2π times that.
 */
import { computed, ref } from 'vue'
import { c, type C } from '@/numerics/complex'
import { arcPoints, Figure, Plane, PlanePath, PlanePoint, Plot, PlotRule, PlotSeries, Readout, Slider, square } from '@/viz'
import { clearance, compress, countInside, type Divisor, imageCurve, rational, unwrappedArg, windingAroundZero } from '../model'

const divisors = ref<Divisor[]>([
  { a: c(0.4, 0.3), order: 2 },
  { a: c(-0.6, -0.2), order: 1 },
  { a: c(1.5, -0.9), order: 1 },
  { a: c(-0.3, 0.8), order: -1 },
  { a: c(-1.5, 1.4), order: -1 },
])
const center = ref<C>(c(0, 0))
const r = ref(1.2)
const N = 1440

const f = computed(() => rational(divisors.value))
const curve = computed(() => imageCurve(f.value, center.value, r.value, N))
const winding = computed(() => windingAroundZero(curve.value))
const count = computed(() => countInside(divisors.value, center.value, r.value))
const zerosIn = computed(() => divisors.value.filter((d) => d.order > 0 && Math.hypot(d.a.re - center.value.re, d.a.im - center.value.im) < r.value).reduce((s, d) => s + d.order, 0))
const tooClose = computed(() => clearance(divisors.value, center.value, r.value) < 0.02)
const compressed = computed(() => curve.value.map(compress))
const argData = computed(() => unwrappedArg(curve.value).map((t, j) => [j / N, t / (2 * Math.PI)] as const))
const argRange = computed(() => {
  const ys = argData.value.map(([, y]) => y)
  return { min: Math.floor(Math.min(...ys)) - 0.5, max: Math.ceil(Math.max(...ys)) + 0.5 }
})
const circle = computed(() => arcPoints(center.value, r.value, 0, 2 * Math.PI, 160))
const wView = computed(() => {
  let m = 1
  for (const w of compressed.value) if (Number.isFinite(w.re)) m = Math.max(m, Math.abs(w.re), Math.abs(w.im))
  return square(m * 1.1)
})

const label = (d: Divisor) => (d.order > 0 ? `zero${d.order > 1 ? ` ×${d.order}` : ''}` : `pole${d.order < -1 ? ` ×${-d.order}` : ''}`)
const rows = computed(() => [
  { tex: 'Z - P\\ \\text{inside } \\gamma', value: `${count.value}  (Z = ${zerosIn.value}, P = ${zerosIn.value - count.value})` },
  {
    tex: 'n(f\\circ\\gamma, 0)',
    value: tooClose.value ? 'γ passes (almost) through a zero or pole' : String(winding.value),
    emphasis: tooClose.value ? ('bad' as const) : winding.value === count.value ? ('good' as const) : ('bad' as const),
  },
])
const cycleOrder = (k: number) => {
  const order = [2, 1, -1, -2, 3]
  const d = divisors.value[k]!
  d.order = order[(order.indexOf(d.order) + 1) % order.length]!
}
</script>

<template>
  <Figure wide>
    <div class="two">
      <div>
        <p class="pane-title">z-plane: drag zeros (green), poles (red), the centre of γ; click a chip below to change an order</p>
        <Plane imag-unit="i" :view="square(2.2)" :grid="0.5" :ticks="1" label="Zeros, poles and the circle γ">
          <PlanePath :points="circle" style="stroke: var(--c1); stroke-width: 2; fill: var(--c1); fill-opacity: 0.08" />
          <PlanePoint v-model="center" :radius="4" color="var(--c1)" aria-label="centre of γ" />
          <PlanePoint v-for="(d, k) in divisors" :key="k" v-model="d.a" :radius="d.order > 0 ? 6 : 6.5" :color="d.order > 0 ? 'var(--c3)' : 'var(--c2)'" :label="label(d)" />
        </Plane>
      </div>
      <div>
        <p class="pane-title">w-plane: the image curve f(γ), radially compressed (|w| ↦ log(1 + |w|)); dot = 0</p>
        <Plane imag-unit="i" :view="wView" :grid="1" :ticks="false" label="Image curve of γ under f">
          <PlanePath :points="compressed" closed style="stroke: var(--c3); stroke-width: 1.4; fill: none" />
          <PlanePoint :model-value="c()" fixed :radius="4.5" color="var(--ink)" />
        </Plane>
      </div>
    </div>
    <Plot :x="{ min: 0, max: 1, label: 't (fraction of γ)' }" :y="{ ...argRange, label: 'arg f(γ(t)) / 2π', integer: true }" :width="760" :height="200" label="Unwrapped argument along γ" style="margin-top: 0.6rem">
      <PlotRule :y="argData[0]![1] + count" :label="`start + (Z − P) = ${count}`" color="var(--c1)" />
      <PlotSeries :data="argData" mode="line" color="var(--c3)" :width="2" />
    </Plot>
    <Readout :rows="rows" style="margin-top: 0.6rem" />
    <div class="chips" style="margin-top: 0.6rem">
      <button v-for="(d, k) in divisors" :key="k" class="chip" type="button" @click="cycleOrder(k)">{{ k + 1 }}: {{ label(d) }}</button>
    </div>
    <template #controls>
      <Slider v-model="r" label="radius of γ" :min="0.2" :max="2.1" :step="0.01" :digits="2" />
    </template>
    <template #caption>
      f(z) = Π (z − aₖ)<sup>mₖ</sup>. Every zero inside γ adds its order to the number of times f(γ) winds around 0, and every
      pole subtracts. Drag a point across γ and the winding number jumps by its order. The compression changes
      lengths but not arguments, so it does not change the winding number. Numerics: 1440 samples on γ.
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
