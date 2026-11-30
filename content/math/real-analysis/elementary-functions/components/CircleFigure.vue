<script setup lang="ts">
/**
 * Left: the curve t ↦ (C_N(t), S_N(t)) built from the truncated series, against the unit circle.
 * Right: C_N and S_N on [0, 7], with the first positive zero of C_N.
 * As N grows, the curve closes up onto the unit circle at unit speed, and 2 × (first zero) → π.
 */
import { computed, ref } from 'vue'
import { Figure, Plane, PlanePath, PlanePoint, Plot, PlotFunction, PlotRule, Readout, Slider, square, vec2, type Vec2 } from '@/viz'
import { cosPartial, firstZero, inscribedLength, sinPartial } from '../model'

const N = ref(16)
const t = ref(2.5)
const T_MAX = 7
const c = (s: number) => cosPartial(s, N.value)
const s_ = (s: number) => sinPartial(s, N.value)
const gamma = (s: number) => [c(s), s_(s)] as const

const curve = computed<Vec2[]>(() => {
  const pts: Vec2[] = []
  for (let j = 0; j <= 400; j++) {
    const s = (t.value * j) / 400
    pts.push(vec2(c(s), s_(s)))
  }
  return pts
})
const tail = computed<Vec2[]>(() => {
  const pts: Vec2[] = []
  for (let j = 0; j <= 400; j++) {
    const s = t.value + ((T_MAX - t.value) * j) / 400
    pts.push(vec2(c(s), s_(s)))
  }
  return pts
})
const here = computed(() => vec2(c(t.value), s_(t.value)))
const zero = computed(() => firstZero(c, 0, 4))
const length = computed(() => inscribedLength(gamma, t.value, 2000))
const radius2 = computed(() => here.value.x ** 2 + here.value.y ** 2)

const fmt = (v: number, d = 10) => (Number.isFinite(v) ? (Math.abs(v) >= 1e4 ? v.toExponential(3) : v.toFixed(d)) : 'none in (0, 4]')
const rows = computed(() => [
  { tex: 'C_N(t)^2 + S_N(t)^2', value: fmt(radius2.value), emphasis: Math.abs(radius2.value - 1) < 1e-9 ? ('good' as const) : ('bad' as const) },
  { tex: '\\text{length of the curve on }[0,t]', value: fmt(length.value, 6) },
  { tex: 't', value: t.value.toFixed(6) },
  { tex: '2\\times\\text{first positive zero of }C_N', value: fmt(2 * zero.value) },
  { tex: '\\pi', value: Math.PI.toFixed(10), emphasis: Math.abs(2 * zero.value - Math.PI) < 1e-9 ? ('good' as const) : ('bad' as const) },
])
</script>

<template>
  <Figure wide>
    <div class="two">
      <div>
        <p class="pane-title">t ↦ (C<sub>N</sub>(t), S<sub>N</sub>(t)) for 0 ≤ t ≤ {{ T_MAX }}</p>
        <Plane :view="square(1.6)" :grid="0.5" :ticks="1" unit-circle clip label="Curve traced by the truncated cosine and sine series">
          <PlanePath :points="tail" style="stroke: var(--c1); stroke-width: 1.2; opacity: 0.35" />
          <PlanePath :points="curve" style="stroke: var(--c1); stroke-width: 2.4" />
          <PlanePoint :model-value="here" fixed color="var(--ink)" label="t" />
        </Plane>
      </div>
      <div>
        <p class="pane-title">C<sub>N</sub> (blue) and S<sub>N</sub> (red) on [0, {{ T_MAX }}]</p>
        <Plot :x="{ min: 0, max: T_MAX, label: 't' }" :y="{ min: -1.6, max: 1.6 }" :height="340" label="Truncated cosine and sine series">
          <PlotRule v-if="Number.isFinite(zero)" :x="zero" label="first zero" color="var(--c5)" />
          <PlotRule :x="t" color="var(--ink-2)" />
          <PlotFunction :f="s_" color="var(--c2)" />
          <PlotFunction :f="c" color="var(--c1)" />
        </Plot>
      </div>
    </div>
    <Readout :rows="rows" style="margin-top: 0.6rem" />
    <template #controls>
      <Slider v-model="N" label="N (degree 2N)" :min="0" :max="30" />
      <Slider v-model="t" label="t" :min="0" :max="T_MAX" :step="0.01" :digits="2" />
    </template>
    <template #caption>
      C<sub>N</sub> and S<sub>N</sub> are the series for cosine and sine cut off at degree 2N and 2N + 1. For small N the
      curve leaves the unit circle and C<sub>N</sub> has the wrong zero (for N = 1, C<sub>1</sub> = 1 − t²/2 vanishes at
      √2). From N = 8, twice the first zero of C<sub>N</sub> is π to ten digits. From N = 16 the whole curve up to t = 7
      lies on the circle to within 10<sup>−9</sup>, and its length on [0, t], measured by an inscribed polygon with 2000
      sides, is within 4·10<sup>−6</sup> of t: the curve is the circle traversed at unit speed.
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
