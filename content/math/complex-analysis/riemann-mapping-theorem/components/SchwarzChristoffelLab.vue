<script setup lang="ts">
/**
 * Drag the vertices of a polygon. The Schwarz–Christoffel parameter problem is solved live, and the
 * polar grid of the disc (left) is carried to the polygon by the Riemann map (right).
 */
import { computed, ref } from 'vue'
import { c, type C } from '@/numerics/complex'
import { arcPoints, Figure, Plane, PlanePath, PlanePoint, Readout, square } from '@/viz'
import { ccw, centroid, gridImage, interiorAngles, isSimple, polygonPresets, recentre, solveSC } from '../model'

const vertices = ref<C[]>(polygonPresets[2]!.vertices.map((v) => ({ ...v })))
const RADII = [0.3, 0.5, 0.7, 0.85, 0.94]
const SPOKES = 16

const valid = computed(() => isSimple(vertices.value))
const sc = computed(() => (valid.value ? recentre(solveSC(vertices.value), centroid(ccw(vertices.value)), vertices.value) : null))
const grid = computed(() => (sc.value ? gridImage(sc.value, RADII, SPOKES, 72) : { circles: [], rays: [] }))
const discCircles = RADII.map((r) => arcPoints(c(), r, 0, 2 * Math.PI, 120))
const discRays = Array.from({ length: SPOKES }, (_, s) => [c(), c(0.985 * Math.cos((2 * Math.PI * s) / SPOKES), 0.985 * Math.sin((2 * Math.PI * s) / SPOKES))])
const unit = arcPoints(c(), 1, 0, 2 * Math.PI, 160)

const setVertex = (k: number, z: C) => (vertices.value = vertices.value.map((v, j) => (j === k ? z : v)))
const rows = computed(() => {
  if (!sc.value) return [{ tex: '\\text{status}', value: 'the polygon is not simple: move a vertex', emphasis: 'bad' as const }]
  const a = interiorAngles(ccw(vertices.value))
  return [
    { tex: '\\alpha_k = \\text{angle}/\\pi', value: a.map((x) => x.toFixed(3)).join(', ') },
    { tex: '\\theta_k\\ \\text{(prevertices)}', value: sc.value.theta.map((t) => t.toFixed(3)).join(', ') },
    { tex: '\\max_k \\frac{|\\text{side}_k(f) - \\text{side}_k|}{\\text{side}_k}', value: sc.value.residual.toExponential(1), emphasis: sc.value.residual < 1e-4 ? ('good' as const) : ('bad' as const) },
  ]
})
</script>

<template>
  <Figure wide>
    <div class="chips" style="margin-bottom: 0.7rem">
      <button v-for="p in polygonPresets" :key="p.id" class="chip" type="button" @click="vertices = p.vertices.map((v) => ({ ...v }))">{{ p.label }}</button>
    </div>
    <div class="two">
      <div>
        <p class="pane-title">𝔻 with a polar grid; dots: the prevertices z<sub>k</sub> = e<sup>iθ<sub>k</sub></sup></p>
        <Plane imag-unit="i" :view="square(1.1)" :grid="false" :ticks="false" :axes="false" label="Unit disc with polar grid and prevertices">
          <PlanePath :points="unit" style="stroke: var(--ink); stroke-width: 1.5; fill: none" />
          <PlanePath v-for="(g, k) in discCircles" :key="'c' + k" :points="g" style="stroke: var(--c1); stroke-width: 1; fill: none" />
          <PlanePath v-for="(g, k) in discRays" :key="'r' + k" :points="g" style="stroke: var(--c3); stroke-width: 1; fill: none" />
          <template v-if="sc">
            <PlanePoint v-for="(z, k) in sc.prevertices" :key="'z' + k" :model-value="z" fixed :radius="5" color="var(--c2)" :label="`z${'₁₂₃₄₅₆₇₈'[k]}`" />
          </template>
        </Plane>
      </div>
      <div>
        <p class="pane-title">the polygon (drag its vertices) and the image of the grid under f</p>
        <Plane imag-unit="i" :view="square(2)" :grid="false" :ticks="1" label="Polygon and the image of the polar grid">
          <PlanePath :points="vertices" closed style="stroke: var(--ink); stroke-width: 1.8; fill: var(--c1); fill-opacity: 0.06" />
          <PlanePath v-for="(g, k) in grid.circles" :key="'ic' + k" :points="g" style="stroke: var(--c1); stroke-width: 1; fill: none" />
          <PlanePath v-for="(g, k) in grid.rays" :key="'ir' + k" :points="g" style="stroke: var(--c3); stroke-width: 1; fill: none" />
          <PlanePoint v-for="(v, k) in vertices" :key="'v' + k" :model-value="v" :radius="6" color="var(--c2)" :label="`w${'₁₂₃₄₅₆₇₈'[k]}`" @update:model-value="setVertex(k, $event)" />
        </Plane>
      </div>
    </div>
    <Readout :rows="rows" style="margin-top: 0.8rem" />
    <template #caption>
      f(z) = A + C ∫₀<sup>z</sup> Π (1 − w/z<sub>k</sub>)<sup>α<sub>k</sub> − 1</sup> dw maps 𝔻 conformally onto the
      polygon. Its angles fix the exponents. The prevertices z<sub>k</sub> are found by Newton’s method so that the
      side lengths match (the parameter problem), with three of them fixed to remove the three-parameter
      freedom of Aut(𝔻). The map is then composed with a disc automorphism so that f(0) is the centroid of the
      polygon (the centre of the polar grid). The images of circles and radii still cross at right angles. Near a convex corner
      (α<sub>k</sub> &lt; 1), f′ blows up like |z − z<sub>k</sub>|<sup>α<sub>k</sub>−1</sup> and the grid thins out.
      Near the reflex corner of the L-shape (α = 3/2), f′ vanishes and the grid crowds in.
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
