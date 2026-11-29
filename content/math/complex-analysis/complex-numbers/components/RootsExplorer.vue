<script setup lang="ts">
import { computed, ref } from 'vue'
import { abs, arg, c, format } from '@/numerics/complex'
import { arcPoints, Figure, Plane, PlaneArrow, PlanePath, PlanePoint, Readout, Slider, square } from '@/viz'
import { nthRoots } from '../model'

const w = ref(c(1.2, 1.6))
const n = ref(5)
const roots = computed(() => nthRoots(w.value, n.value))
const r = computed(() => abs(w.value) ** (1 / n.value))
const rows = computed(() => [
  { tex: 'w', value: `${format(w.value, 2)}   |w| = ${abs(w.value).toFixed(3)}` },
  { tex: '|w|^{1/n}', value: r.value.toFixed(4) },
  { tex: '\\Arg(w)/n', value: `${((arg(w.value) / n.value) * (180 / Math.PI)).toFixed(2)}°` },
  { tex: '2\\pi/n', value: `${(360 / n.value).toFixed(2)}°` },
])
</script>

<template>
  <Figure>
    <div class="two">
      <Plane imag-unit="i" :view="square(2.4)" :grid="0.5" label="n-th roots of w" unit-circle>
        <PlanePath :points="arcPoints(c(), r, 0, 2 * Math.PI, 128)" style="stroke: var(--c3); stroke-dasharray: 2 3" />
        <PlanePath :points="roots" closed style="stroke: var(--c3); fill: var(--c3); fill-opacity: 0.08" />
        <PlaneArrow v-for="(z, k) in roots" :key="k" :to="z" :color="k === 0 ? 'var(--c3)' : 'var(--line-strong)'" :width="k === 0 ? 2.2 : 1.3" />
        <PlanePoint v-for="(z, k) in roots" :key="'p' + k" :model-value="z" fixed :radius="k === 0 ? 6 : 4.5" color="var(--c3)" :label="k === 0 ? 'z₀' : undefined" />
        <PlanePoint v-model="w" color="var(--c2)" label="w" />
      </Plane>
      <div>
        <Readout :rows="rows" />
        <p class="muted" style="font-size: 0.85rem">
          The n roots are the vertices of a regular n-gon inscribed in the circle of radius |w|<sup>1/n</sup>. Move
          <i>w</i> once around the origin: the principal root z₀ moves to the next vertex. The labelling of the roots
          is not continuous in w, which first shows the branching studied in later modules.
        </p>
      </div>
    </div>
    <template #controls>
      <Slider v-model="n" label="n" :min="1" :max="12" />
    </template>
    <template #caption>The equation z<sup>n</sup> = w has exactly n solutions for every w ≠ 0.</template>
  </Figure>
</template>
