<script setup lang="ts">
/**
 * Schwarz–Pick: holomorphic self-maps of 𝔻 do not increase hyperbolic distance, and automorphisms
 * preserve it. Left: a hyperbolic polar grid and two points; right: their images.
 */
import { computed, ref } from 'vue'
import { abs, c, type C, scale } from '@/numerics/complex'
import { Figure, Plane, PlanePath, PlanePoint, Readout, Slider, square, Tex } from '@/viz'
import { discMaps, hyperbolic, polarGrid } from '../model'

const selected = ref('aut')
const m = computed(() => discMaps.find((d) => d.id === selected.value)!)
const a = ref<C>(c(0.35, 0.25))
const theta = ref(0.6)
const z = ref<C>(c(-0.2, 0.3))
const w = ref<C>(c(0.4, -0.45))

const inDisc = (p: C) => (abs(p) > 0.97 ? scale(p, 0.97 / abs(p)) : p)
const zz = computed(() => inDisc(z.value))
const ww = computed(() => inDisc(w.value))
const aa = computed(() => inDisc(a.value))
const f = computed(() => m.value.map(aa.value, theta.value))
const grid = polarGrid(5, 0.8, 12, 96)
const image = computed(() => grid.map((curve) => curve.map(f.value)))
const unit = Array.from({ length: 161 }, (_, j) => c(Math.cos((2 * Math.PI * j) / 160), Math.sin((2 * Math.PI * j) / 160)))

const before = computed(() => hyperbolic(zz.value, ww.value))
const after = computed(() => hyperbolic(f.value(zz.value), f.value(ww.value)))
const rows = computed(() => [
  { tex: '\\rho(z, w)', value: before.value.toFixed(6) },
  { tex: '\\rho(f(z), f(w))', value: after.value.toFixed(6), emphasis: after.value <= before.value + 1e-9 ? ('good' as const) : ('bad' as const) },
  { tex: '\\rho(f(z),f(w))/\\rho(z,w)', value: `${(after.value / before.value).toFixed(6)}${m.value.isometry ? ' (isometry)' : ' (strict contraction)'}` },
])
</script>

<template>
  <Figure wide>
    <div class="chips" style="margin-bottom: 0.7rem">
      <button v-for="d in discMaps" :key="d.id" class="chip" :class="{ active: selected === d.id }" type="button" @click="selected = d.id">
        <Tex :tex="`f(z) = ${d.tex}`" />
      </button>
    </div>
    <div class="two">
      <div>
        <p class="pane-title">𝔻 with a hyperbolic polar grid (circles of hyperbolic radius 0.8, 1.6, …); drag z, w<template v-if="selected === 'aut'"> and a</template></p>
        <Plane imag-unit="i" :view="square(1.08)" :grid="false" :ticks="false" :axes="false" label="Unit disc with two points">
          <PlanePath :points="unit" style="stroke: var(--ink); stroke-width: 1.5; fill: var(--c1); fill-opacity: 0.05" />
          <PlanePath v-for="(g, k) in grid" :key="k" :points="g" style="stroke: var(--c1); stroke-width: 0.9; fill: none; opacity: 0.6" />
          <PlanePoint v-if="selected === 'aut'" v-model="a" :radius="5" color="var(--c5)" label="a" />
          <PlanePoint v-model="z" :radius="6.5" color="var(--c4)" label="z" />
          <PlanePoint v-model="w" :radius="6.5" color="var(--c3)" label="w" />
        </Plane>
      </div>
      <div>
        <p class="pane-title">the image of the grid and of the two points under f</p>
        <Plane imag-unit="i" :view="square(1.08)" :grid="false" :ticks="false" :axes="false" label="Images under f">
          <PlanePath :points="unit" style="stroke: var(--ink); stroke-width: 1.5; fill: var(--c1); fill-opacity: 0.05" />
          <PlanePath v-for="(g, k) in image" :key="k" :points="g" style="stroke: var(--c1); stroke-width: 0.9; fill: none; opacity: 0.6" />
          <PlanePoint :model-value="f(zz)" fixed :radius="6.5" color="var(--c4)" label="f(z)" />
          <PlanePoint :model-value="f(ww)" fixed :radius="6.5" color="var(--c3)" label="f(w)" />
        </Plane>
      </div>
    </div>
    <Readout :rows="rows" style="margin-top: 0.8rem" />
    <template #controls>
      <Slider v-if="selected === 'aut'" v-model="theta" label="rotation θ" :min="-3.14" :max="3.14" :step="0.01" :digits="2" />
    </template>
    <template #caption>
      ρ is the hyperbolic distance of 𝔻. An automorphism moves the grid around but keeps every hyperbolic distance,
      so the ratio stays exactly 1. Every other holomorphic map 𝔻 → 𝔻 brings all pairs of points strictly closer,
      as the Schwarz–Pick lemma says. Drag z and w to the boundary: Euclidean distances shrink there, hyperbolic ones
      do not.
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
