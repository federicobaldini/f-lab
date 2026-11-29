<script setup lang="ts">
/**
 * A Möbius map with chosen fixed points and multiplier, the two Steiner families of circles adapted
 * to its fixed points, and orbits of a few points. The class (elliptic, hyperbolic, loxodromic,
 * parabolic) is read from tr² and seen in how the orbits move.
 */
import { computed, ref } from 'vue'
import { abs, c, type C, format } from '@/numerics/complex'
import { Figure, Plane, PlanePath, PlanePoint, Readout, Slider, square } from '@/viz'
import { classify, mapFor, orbit, steinerFamilies, trace2 } from '../model'

const p = ref<C>(c(-0.9, 0.2))
const q = ref<C>(c(0.9, -0.3))
const logRho = ref(0)
const theta = ref(0.6)
const parabolic = ref(false)
const seed = ref<C>(c(0.1, 0.9))

const setup = computed(() => ({ p: p.value, q: q.value, rho: Math.exp(logRho.value), theta: theta.value, parabolic: parabolic.value }))
const m = computed(() => mapFor(setup.value))
const LIMIT = 40
const clip = (curve: C[]) => curve.map((z) => (abs(z) > LIMIT ? c(NaN, NaN) : z))
const families = computed(() => {
  const f = steinerFamilies(setup.value, 9, 240)
  return { a: f.a.map(clip), b: f.b.map(clip) }
})
const orb = computed(() => clip(orbit(m.value, seed.value, 30)))
const cls = computed(() => classify(m.value))

function preset(kind: 'elliptic' | 'hyperbolic' | 'loxodromic' | 'parabolic') {
  parabolic.value = kind === 'parabolic'
  if (kind === 'elliptic') ((logRho.value = 0), (theta.value = 0.6))
  if (kind === 'hyperbolic') ((logRho.value = 0.45), (theta.value = 0))
  if (kind === 'loxodromic') ((logRho.value = 0.25), (theta.value = 0.5))
  if (kind === 'parabolic') ((logRho.value = 0), (theta.value = 0))
}
const rows = computed(() => [
  { tex: parabolic.value ? '\\tau' : '\\lambda = \\rho e^{i\\theta}', value: format(parabolic.value ? c(0.4 * Math.exp(logRho.value) * Math.cos(theta.value), 0.4 * Math.exp(logRho.value) * Math.sin(theta.value)) : c(Math.exp(logRho.value) * Math.cos(theta.value), Math.exp(logRho.value) * Math.sin(theta.value)), 4) },
  { tex: '\\operatorname{tr}^2 = \\frac{(a+d)^2}{ad-bc}', value: format(trace2(m.value), 5) },
  { tex: '\\text{class}', value: cls.value, emphasis: 'good' as const },
])
</script>

<template>
  <Figure wide>
    <div class="chips" style="margin-bottom: 0.7rem">
      <button v-for="k in ['elliptic', 'hyperbolic', 'loxodromic', 'parabolic'] as const" :key="k" class="chip" :class="{ active: cls === k }" type="button" @click="preset(k)">{{ k }}</button>
    </div>
    <div class="two">
      <div>
        <p class="pane-title">drag the fixed points<template v-if="!parabolic"> p, q</template><template v-else> p</template> and the seed z; dots: its orbit</p>
        <Plane imag-unit="i" :view="square(2.4)" :grid="false" :ticks="1" clip label="Steiner circles, fixed points and an orbit">
          <template #default="{ X, Y }">
            <PlanePath v-for="(g, k) in families.a" :key="'a' + k" :points="g" style="stroke: var(--c1); stroke-width: 1; fill: none; opacity: 0.55" />
            <PlanePath v-for="(g, k) in families.b" :key="'b' + k" :points="g" style="stroke: var(--c5); stroke-width: 1; fill: none; opacity: 0.55" />
            <PlanePath :points="orb" style="stroke: var(--c4); stroke-width: 1; fill: none; opacity: 0.5" />
            <circle v-for="(z, k) in orb" :key="'o' + k" :cx="X(z.re)" :cy="Y(z.im)" r="2.6" class="orbit" />
            <PlanePoint v-model="p" :radius="6" color="var(--c2)" label="p" />
            <PlanePoint v-if="!parabolic" v-model="q" :radius="6" color="var(--c2)" label="q" />
            <PlanePoint v-model="seed" :radius="6.5" color="var(--c4)" label="z" />
          </template>
        </Plane>
      </div>
      <div class="side">
        <Readout :rows="rows" />
        <p class="muted note">
          Blue circles pass through both fixed points, violet circles separate them (they are the circles of
          Apollonius for p and q). In the coordinate w = (z − p)/(z − q) the map is w ↦ λw: blue becomes lines
          through 0 and violet becomes circles around 0. Elliptic maps (|λ| = 1) slide along violet circles,
          hyperbolic maps (λ &gt; 0) along blue circles, loxodromic maps spiral across both. A parabolic map has one
          fixed point, and both families become circles tangent at it.
        </p>
      </div>
    </div>
    <template #controls>
      <Slider v-model="logRho" label="log ρ" :min="-0.8" :max="0.8" :step="0.01" :digits="2" />
      <Slider v-model="theta" label="θ" :min="-3.14" :max="3.14" :step="0.01" :digits="2" />
    </template>
    <template #caption>
      Every Möbius map other than the identity is conjugate to w ↦ λw (two fixed points) or w ↦ w + 1 (one).
      tr² = λ + 1/λ + 2 decides which: real in [0, 4) elliptic, real &gt; 4 hyperbolic, 4 parabolic, otherwise
      loxodromic. Try θ = 2π/5 ≈ 1.26 with ρ = 1: the orbit closes after five steps.
    </template>
  </Figure>
</template>

<style scoped>
.pane-title {
  margin: 0 0 0.4rem;
  font-size: 0.8rem;
  color: var(--muted);
}
.orbit {
  fill: var(--c4);
}
.side {
  align-self: center;
}
.note {
  font-size: 0.88rem;
}
</style>
