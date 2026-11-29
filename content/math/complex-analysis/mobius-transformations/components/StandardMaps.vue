<script setup lang="ts">
/** A grid in a standard domain and its image under the standard conformal map onto the target. */
import { computed, ref } from 'vue'
import { abs, c, type C } from '@/numerics/complex'
import { Figure, Plane, PlanePath, Tex, type View } from '@/viz'
import { standardMaps } from '../model'

const selected = ref('cayley')
const m = computed(() => standardMaps.find((s) => s.id === selected.value)!)
const toView = ([xMin, xMax, yMin, yMax]: [number, number, number, number]): View => ({ xMin, xMax, yMin, yMax })
const LIMIT = 60
const grid = computed(() => m.value.grid())
const image = computed(() => grid.value.map((curve) => curve.map((z) => { const w = m.value.f(z); return abs(w) > LIMIT ? c(NaN, NaN) : w })))
const color = (k: number) => (k < m.value.split ? 'var(--c1)' : 'var(--c3)')
const unit: C[] = Array.from({ length: 161 }, (_, j) => c(Math.cos((2 * Math.PI * j) / 160), Math.sin((2 * Math.PI * j) / 160)))
</script>

<template>
  <Figure wide>
    <div class="chips" style="margin-bottom: 0.7rem">
      <button v-for="s in standardMaps" :key="s.id" class="chip" :class="{ active: selected === s.id }" type="button" @click="selected = s.id">
        <Tex :tex="s.tex" />
      </button>
    </div>
    <div class="two">
      <div>
        <p class="pane-title">domain <Tex :tex="m.domainTex" /></p>
        <Plane imag-unit="i" :view="toView(m.domainView)" :grid="false" :ticks="1" clip label="Grid in the domain">
          <PlanePath v-if="selected === 'halfdisc'" :points="unit" style="stroke: var(--ink); stroke-width: 1; fill: none; opacity: 0.4" />
          <PlanePath v-for="(g, k) in grid" :key="k" :points="g" :style="{ stroke: color(k), strokeWidth: 1.4, fill: 'none' }" />
        </Plane>
      </div>
      <div>
        <p class="pane-title">image <Tex :tex="m.rangeTex" /> under <Tex :tex="`w = ${m.tex}`" /></p>
        <Plane imag-unit="i" :view="toView(m.rangeView)" :grid="false" :ticks="1" clip label="Image of the grid">
          <PlanePath v-if="selected === 'cayley'" :points="unit" style="stroke: var(--ink); stroke-width: 1; fill: none; opacity: 0.4" />
          <PlanePath v-for="(g, k) in image" :key="k" :points="g" :style="{ stroke: color(k), strokeWidth: 1.4, fill: 'none' }" />
        </Plane>
      </div>
    </div>
    <template #caption>
      Each map is a bijection of the domain onto the target, holomorphic with nonvanishing derivative, so
      the two grid families still cross at right angles in the image. The Cayley map and (1 + z)/(1 − z) are Möbius,
      so lines and circles go to lines and circles. e<sup>z</sup> and z² are not, and straight lines become rays,
      circles and parabolas.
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
