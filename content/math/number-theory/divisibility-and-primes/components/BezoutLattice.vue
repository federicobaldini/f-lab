<script setup lang="ts">
/**
 * The line a·x + b·y = n over the integer lattice. It meets lattice points iff gcd(a, b) | n, and then
 * in a progression with step (b/d, −a/d). A draggable lattice point shows that a·x + b·y is always a multiple of d.
 */
import { computed, ref } from 'vue'
import { Figure, Plane, PlaneArrow, PlanePath, PlanePoint, Readout, Slider, vec2 } from '@/viz'
import { extendedGcd, latticeSolutions } from '../model'

const L = 10
const a = ref(6)
const b = ref(4)
const n = ref(10)
const probe = ref(vec2(3, -2))

const presets = [
  { a: 6, b: 4, n: 10, label: '6x + 4y = 10' },
  { a: 6, b: 4, n: 7, label: '6x + 4y = 7 (no solution)' },
  { a: 3, b: 5, n: 1, label: '3x + 5y = 1' },
  { a: 9, b: 6, n: -3, label: '9x + 6y = −3' },
]

const bez = computed(() => extendedGcd(a.value, b.value))
const d = computed(() => bez.value.d)
const solvable = computed(() => n.value % d.value === 0)
const sols = computed(() => latticeSolutions(a.value, b.value, n.value, L))

const lattice = Array.from({ length: (2 * L + 1) ** 2 }, (_, k) => vec2((k % (2 * L + 1)) - L, Math.floor(k / (2 * L + 1)) - L))
const line = computed(() => {
  // b ≥ 1 in this figure, so the line is a graph over x.
  const y = (x: number) => (n.value - a.value * x) / b.value
  return [vec2(-L - 2, y(-L - 2)), vec2(L + 2, y(L + 2))]
})
// The line through the probe parallel to the main one: a·x + b·y = value at the probe.
const probeValue = computed(() => a.value * probe.value.x + b.value * probe.value.y)
const probeLine = computed(() => {
  const y = (x: number) => (probeValue.value - a.value * x) / b.value
  return [vec2(-L - 2, y(-L - 2)), vec2(L + 2, y(L + 2))]
})
const stepArrow = computed(() => {
  const s = sols.value
  return s.length >= 2 ? { from: s[0]!, to: s[1]! } : null
})

const fmt = (v: number) => (v < 0 ? `(${v})` : String(v))
const rows = computed(() => [
  { tex: 'd = \\gcd(a,b)', value: String(d.value) },
  { tex: 'd \\mid n', value: solvable.value ? `yes: ${n.value} = ${n.value / d.value}·${d.value}` : `no: ${n.value} ≡ ${((n.value % d.value) + d.value) % d.value} mod ${d.value}`, emphasis: solvable.value ? ('good' as const) : ('bad' as const) },
  { tex: '\\text{step between solutions } (b/d,\\,-a/d)', value: `(${b.value / d.value}, ${-a.value / d.value})` },
  { tex: '\\text{solutions with } |x|,|y|\\le 10', value: String(sols.value.length) },
  {
    tex: 'a x + b y \\text{ at the probe}',
    value: `${a.value}·${fmt(probe.value.x)} + ${b.value}·${fmt(probe.value.y)} = ${probeValue.value} = ${probeValue.value / d.value}·${d.value}`,
  },
])
</script>

<template>
  <Figure wide>
    <div class="chips" style="margin-bottom: 0.7rem">
      <button
        v-for="p in presets"
        :key="p.label"
        class="chip"
        :class="{ active: a === p.a && b === p.b && n === p.n }"
        type="button"
        @click="(a = p.a), (b = p.b), (n = p.n)"
      >
        {{ p.label }}
      </button>
    </div>
    <div class="two">
      <div>
        <p class="pane-title">the line ax + by = n (solid), its integer points (large dots), and the line through the probe (dashed)</p>
        <Plane :view="{ xMin: -L - 0.45, xMax: L + 0.45, yMin: -L - 0.45, yMax: L + 0.45 }" :grid="false" :ticks="5" clip label="Integer lattice and the line a x + b y = n">
          <template #default="{ X, Y }">
            <circle v-for="(p, k) in lattice" :key="k" :cx="X(p.x)" :cy="Y(p.y)" r="1.6" class="dot" />
            <PlanePath :points="probeLine" style="stroke: var(--c4); stroke-width: 1.4; stroke-dasharray: 5 4" />
            <PlanePath :points="line" :style="{ stroke: solvable ? 'var(--c1)' : 'var(--bad)', strokeWidth: 2 }" />
            <PlaneArrow v-if="stepArrow" :from="stepArrow.from" :to="stepArrow.to" color="var(--c2)" :width="2.2" />
            <PlanePoint v-for="(s, k) in sols" :key="'s' + k" :model-value="s" fixed :radius="5" color="var(--c3)" :aria-label="`solution (${s.x}, ${s.y})`" />
            <PlanePoint v-model="probe" :snap="1" label="probe" color="var(--c4)" aria-label="probe lattice point" />
          </template>
        </Plane>
      </div>
      <div>
        <Readout :rows="rows" />
        <p v-if="solvable" class="note">
          All solutions: <i>x</i> = {{ (bez.x * n) / d }} + {{ b / d }}<i>t</i>, <i>y</i> = {{ (bez.y * n) / d }} − {{ a / d }}<i>t</i>
          (<i>t</i> ∈ ℤ), from the extended Euclidean algorithm {{ a }}·({{ bez.x }}) + {{ b }}·({{ bez.y }}) = {{ d }}.
        </p>
        <p v-else class="note">
          Every lattice point lies on a line ax + by = m with m a multiple of {{ d }}. The line for n = {{ n }} lies strictly
          between two of them, so it misses every lattice point.
        </p>
      </div>
    </div>
    <template #controls>
      <Slider v-model="a" label="a" :min="1" :max="10" />
      <Slider v-model="b" label="b" :min="1" :max="10" />
      <Slider v-model="n" label="n" :min="-30" :max="30" />
    </template>
    <template #caption>
      Change n with the slider. The line hits lattice points exactly when gcd(a, b) divides n, and then the hits are
      equally spaced, one step (b/d, −a/d) apart (arrow). Drag the probe to any lattice point (or use the arrow keys): the
      value a·x + b·y there is always a multiple of d. The dashed line through the probe is parallel to the solid one.
    </template>
  </Figure>
</template>

<style scoped>
.pane-title {
  margin: 0 0 0.4rem;
  font-size: 0.8rem;
  color: var(--muted);
}
.dot {
  fill: var(--muted);
}
.note {
  font-size: 0.9rem;
  margin: 0.8rem 0 0;
}
</style>
