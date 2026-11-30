<script setup lang="ts">
/**
 * Klein's picture of a continued fraction. The fraction p/q is the lattice point (q, p). The convex hulls of the lattice
 * points on either side of the line y = αx are polygons ("sails") whose corners are the convergents: even ones below,
 * odd ones above. The edge ending at v_n is a_n lattice steps of length v_{n−1}.
 */
import { computed, ref, shallowRef } from 'vue'
import { Figure, Plane, PlanePath, Readout, Slider, vec2 } from '@/viz'
import { convergents, type CFPreset, formatCF, kleinSails, type LatticePoint, presets } from '../model'

const choices: CFPreset[] = [presets.sqrt2, presets.phi, presets.sqrt3, presets.e, presets.sqrt7, presets.sevenFifths]
const pick = shallowRef<CFPreset>(presets.sqrt2)
const X = ref(13)
const alpha = computed(() => pick.value.alpha)
const Y = computed(() => Math.ceil(alpha.value * X.value))
const view = computed(() => ({ xMin: -0.6, xMax: X.value + 0.6, yMin: -0.6, yMax: Y.value + 0.6 }))
const width = computed(() => 440 * Math.min(1, (X.value + 1.2) / (Y.value + 1.2)))
const ticks = computed(() => (Y.value > 40 ? 10 : Y.value > 16 ? 5 : 1))
const r = computed(() => (Y.value > 40 ? 1.6 : Y.value > 20 ? 2.2 : 3))

const sails = computed(() => kleinSails(pick.value.as))
const conv = computed(() => convergents(pick.value.as))
/** Exact side of the line for the lattice point (x, y): sign of y − αx, using p/q exactly in the rational case. */
const side = (x: number, y: number) => {
  if (pick.value.rational) {
    const { p, q } = conv.value.at(-1)!
    return Math.sign(q * y - p * x)
  }
  return Math.sign(y - alpha.value * x)
}
const lattice = computed(() => {
  const out: { x: number; y: number; s: number }[] = []
  for (let x = 0; x <= X.value; x++) for (let y = 0; y <= Y.value; y++) if (x + y > 0) out.push({ x, y, s: side(x, y) })
  return out
})

/**
 * Polyline through the corners of one sail, stopped at the first corner outside the view. For a rational α = p_N/q_N the
 * hulls of the closed half-planes both reach (q_N, p_N) on the line and then follow the line.
 */
function chain(which: 'lower' | 'upper'): LatticePoint[] {
  const s = sails.value
  const edges = which === 'lower' ? s.lower : s.upper
  const pts: LatticePoint[] = [which === 'lower' ? [1, 0] : [0, 1]]
  for (const e of edges) {
    pts.push(e.points.at(-1)!)
    const [x, y] = pts.at(-1)!
    if (x > X.value || y > Y.value) return pts
  }
  if (pick.value.rational) {
    const N = pick.value.as.length - 1
    const [q, p] = s.vertices.at(-1)!
    if ((N % 2 === 0) !== (which === 'lower')) pts.push([q, p])
    const k = Math.ceil((X.value + 1) / q)
    pts.push([k * q, k * p])
  }
  return pts
}
const lower = computed(() => chain('lower'))
const upper = computed(() => chain('upper'))
// Shaded hulls: close each sail along its axis ray (the part beyond the view is clipped).
const lowerFill = computed(() => {
  const l = lower.value
  return [...l, [l.at(-1)![0], 0] as const].map(([x, y]) => vec2(x, y))
})
const upperFill = computed(() => {
  const u = upper.value
  return [...u, [0, u.at(-1)![1]] as const].map(([x, y]) => vec2(x, y))
})
const corners = computed(() => sails.value.vertices.slice(2).filter(([x, y]) => x <= X.value && y <= Y.value))
const edgePoints = computed(() =>
  [...sails.value.lower, ...sails.value.upper].flatMap((e) => e.points.slice(1, -1)).filter(([x, y]) => x <= X.value && y <= Y.value),
)
const line = computed(() => [vec2(0, 0), vec2(X.value + 1, alpha.value * (X.value + 1))])

const rows = computed(() => {
  const visible = conv.value.filter((c) => c.q <= X.value && c.p <= Y.value)
  const as = pick.value.as.slice(0, visible.length)
  return [
    { tex: '\\alpha', value: `${pick.value.label} = ${formatCF(pick.value.as, 8, pick.value.rational)}` },
    { tex: 'p_n/q_n', value: visible.map((c) => `${c.p}/${c.q}`).join(', ') },
    { tex: 'a_n + 1', value: `${as.map((a) => a + 1).join(', ')} (lattice points on the edges ending at v₀, v₁, …)` },
  ]
})
</script>

<template>
  <Figure>
    <div class="chips">
      <button v-for="c in choices" :key="c.label" class="chip" :class="{ active: pick === c }" type="button" @click="pick = c">α = {{ c.label }}</button>
    </div>
    <div class="stage">
      <Plane
        :view="view"
        :width="width"
        :grid="false"
        :ticks="ticks"
        clip
        :label="`Lattice points near the line y = ${pick.label} x, with the convex hulls on each side; corners at ${corners.map(([x, y]) => `(${x}, ${y})`).join(', ')}`"
      >
        <template #default="{ X: sx, Y: sy }">
          <PlanePath :points="lowerFill" closed class="hull lower" />
          <PlanePath :points="upperFill" closed class="hull upper" />
          <PlanePath :points="line" class="line" />
          <circle v-for="p in lattice" :key="`${p.x},${p.y}`" :cx="sx(p.x)" :cy="sy(p.y)" :r="r * 0.55" :class="p.s < 0 ? 'pt below' : p.s > 0 ? 'pt above' : 'pt on'" />
          <PlanePath :points="lower.map(([x, y]) => vec2(x, y))" class="sail lower" />
          <PlanePath :points="upper.map(([x, y]) => vec2(x, y))" class="sail upper" />
          <circle v-for="([x, y], k) in edgePoints" :key="'e' + k" :cx="sx(x)" :cy="sy(y)" :r="r" class="mid" />
          <circle v-for="([x, y], k) in corners" :key="'c' + k" :cx="sx(x)" :cy="sy(y)" :r="r * 1.5" :class="side(x, y) < 0 ? 'corner below' : side(x, y) > 0 ? 'corner above' : 'corner on'" />
        </template>
      </Plane>
    </div>
    <Readout :rows="rows" style="margin-top: 0.6rem" />
    <template #controls>
      <Slider v-model="X" label="q up to" :min="3" :max="40" />
    </template>
    <template #caption>
      The point (q, p) stands for the fraction p/q, and the line y = αx for α. Blue points lie below the line, orange points
      above. The shaded regions are the convex hulls of each colour. Their corners (large dots) are the convergents p_n/q_n:
      even n below, odd n above, closer and closer to the line. Small rings mark the other lattice points on an edge. Count
      them: the edge that ends at (q_n, p_n) holds a_n + 1 lattice points. For α = φ every edge has two, because every
      a_n = 1. For α = e, edges with 3, 5, 7, … points appear. The preset 7/5 is rational: the line passes through the
      lattice point (5, 7), and both hulls end there.
    </template>
  </Figure>
</template>

<style scoped>
.stage {
  display: flex;
  justify-content: center;
  margin-top: 0.6rem;
}
.stage :deep(svg) {
  max-height: 480px;
}
.hull {
  stroke: none;
  fill-opacity: 0.1;
}
.hull.lower {
  fill: var(--c1);
}
.hull.upper {
  fill: var(--c4);
}
.line {
  stroke: var(--ink);
  stroke-width: 1.4;
  fill: none;
}
.sail {
  fill: none;
  stroke-width: 2;
}
.sail.lower {
  stroke: var(--c1);
}
.sail.upper {
  stroke: var(--c4);
}
.pt {
  opacity: 0.45;
}
.pt.below,
.corner.below {
  fill: var(--c1);
}
.pt.above,
.corner.above {
  fill: var(--c4);
}
.pt.on,
.corner.on {
  fill: var(--ink);
  opacity: 1;
}
.mid {
  fill: var(--surface);
  stroke: var(--ink-2);
  stroke-width: 1.2;
}
.corner {
  stroke: var(--ink);
  stroke-width: 0.8;
}
</style>
