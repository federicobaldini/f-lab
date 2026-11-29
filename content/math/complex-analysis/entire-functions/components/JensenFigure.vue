<script setup lang="ts">
/**
 * Jensen's formula for f(z) = e^{cz} Π (z − a_k): drag the zeros and the radius r and compare
 * (1/2π)∫ log|f(re^{iθ})| dθ with log|f(0)| + Σ_{|a_k|<r} log(r/|a_k|).
 */
import { computed, ref } from 'vue'
import { abs, c, type C } from '@/numerics/complex'
import { arcPoints, Figure, Plane, PlanePath, PlanePoint, Plot, PlotRule, PlotSeries, Readout, Slider, square } from '@/viz'
import { jensenF, jensenRHS, meanLogModulus } from '../model'

const zeros = ref<C[]>([c(0.5, 0.3), c(-0.8, 0.6), c(0.2, -1.3), c(1.9, 0.4)])
const r = ref(1.2)
const cc = ref(0.5)
const f = computed(() => jensenF(zeros.value, cc.value))
const lhs = computed(() => meanLogModulus(f.value, r.value))
const rhs = computed(() => jensenRHS(f.value, zeros.value, r.value))
const onCircle = computed(() => zeros.value.some((a) => Math.abs(abs(a) - r.value) < 0.01))
const profile = computed(() =>
  Array.from({ length: 721 }, (_, j) => {
    const t = (2 * Math.PI * j) / 720
    return [t, Math.log(abs(f.value(c(r.value * Math.cos(t), r.value * Math.sin(t)))))] as const
  }),
)
const yRange = computed(() => {
  const ys = profile.value.map(([, y]) => y).filter(Number.isFinite)
  return { min: Math.floor(Math.min(...ys, lhs.value) - 0.5), max: Math.ceil(Math.max(...ys, lhs.value) + 0.5) }
})
const circle = computed(() => arcPoints(c(), r.value, 0, 2 * Math.PI, 160))
const setZero = (k: number, z: C) => (zeros.value = zeros.value.map((a, j) => (j === k ? z : a)))
const rows = computed(() => [
  { tex: '\\frac1{2\\pi}\\int_0^{2\\pi}\\log|f(re^{i\\theta})|\\,\\d\\theta', value: onCircle.value ? 'a zero lies on the circle' : lhs.value.toFixed(8) },
  { tex: '\\log|f(0)| + \\sum_{|a_k|<r}\\log\\frac{r}{|a_k|}', value: rhs.value.toFixed(8), emphasis: !onCircle.value && Math.abs(lhs.value - rhs.value) < 1e-6 ? ('good' as const) : ('bad' as const) },
  { tex: 'n(r) = \\#\\{|a_k| < r\\}', value: String(zeros.value.filter((a) => abs(a) < r.value).length) },
])
</script>

<template>
  <Figure wide>
    <div class="two">
      <div>
        <p class="pane-title">drag the zeros a<sub>k</sub>; circle |z| = r</p>
        <Plane imag-unit="i" :view="square(2.4)" :grid="0.5" :ticks="1" label="Zeros and the circle of radius r">
          <PlanePath :points="circle" style="stroke: var(--c1); stroke-width: 2; fill: var(--c1); fill-opacity: 0.07" />
          <PlanePoint v-for="(a, k) in zeros" :key="k" :model-value="a" :radius="6" :color="abs(a) < r ? 'var(--c3)' : 'var(--muted)'" :label="`a${'₁₂₃₄'[k]}`" @update:model-value="setZero(k, $event)" />
        </Plane>
      </div>
      <div>
        <p class="pane-title">log|f(re<sup>iθ</sup>)| against θ; dashed: its mean</p>
        <Plot :x="{ min: 0, max: 2 * Math.PI, label: 'θ' }" :y="yRange" :width="480" :height="300" label="Log-modulus on the circle">
          <PlotRule :y="lhs" color="var(--c1)" />
          <PlotSeries :data="profile" mode="line" color="var(--c2)" :width="2" />
        </Plot>
        <Readout :rows="rows" style="margin-top: 0.6rem" />
      </div>
    </div>
    <template #controls>
      <Slider v-model="r" label="r" :min="0.2" :max="2.3" :step="0.01" :digits="2" />
      <Slider v-model="cc" label="c" :min="-2" :max="2" :step="0.1" :digits="1" />
    </template>
    <template #caption>
      f(z) = e<sup>cz</sup>(z − a₁)⋯(z − a₄). The mean of log|f| over the circle does not see the factor e<sup>cz</sup>
      (its log-modulus c·Re z averages to 0). A zero outside the circle enters only through log|f(0)|, and each zero
      inside adds log(r/|aₖ|) &gt; 0 on top.
      Move r across a zero: the mean has a kink there but stays continuous, because log(r/|a|) vanishes at r = |a|.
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
