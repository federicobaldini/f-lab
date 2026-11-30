<script setup lang="ts">
/**
 * The residues 0, …, n − 1 on a circle and the map x ↦ ax mod n drawn as arrows. Residues x with
 * ax ≡ b (mod n) are highlighted: there are gcd(a, n) of them when gcd(a, n) divides b, and none otherwise.
 */
import { computed, ref, watch } from 'vue'
import { gcd } from '@/numerics/integers'
import { Figure, Plane, PlaneArrow, PlanePoint, Readout, Slider, square, vec2 } from '@/viz'
import { inverseMod, mod, solveLinearCongruence } from '../model'

const n = ref(12)
const a = ref(8)
const b = ref(4)
watch(n, (v) => {
  a.value = Math.min(a.value, v - 1)
  b.value = Math.min(b.value, v - 1)
})
const R = 1
const at = (k: number) => {
  const t = Math.PI / 2 - (2 * Math.PI * k) / n.value
  return vec2(R * Math.cos(t), R * Math.sin(t))
}
const label = (k: number) => {
  const t = Math.PI / 2 - (2 * Math.PI * k) / n.value
  return vec2(1.17 * Math.cos(t), 1.17 * Math.sin(t))
}
const residues = computed(() => Array.from({ length: n.value }, (_, k) => k))
const d = computed(() => gcd(a.value, n.value))
const sol = computed(() => solveLinearCongruence(a.value, b.value, n.value).solutions)
const image = computed(() => new Set(residues.value.map((x) => mod(a.value * x, n.value))))
const arrows = computed(() => residues.value.filter((x) => mod(a.value * x, n.value) !== x).map((x) => ({ x, from: at(x), to: at(mod(a.value * x, n.value)) })))
const inv = computed(() => inverseMod(a.value, n.value))
const color = (k: number) => (sol.value.includes(k) ? 'var(--good)' : k === b.value ? 'var(--c2)' : image.value.has(k) ? 'var(--c1)' : 'var(--muted)')

const rows = computed(() => [
  { tex: 'd = \\gcd(a, n)', value: String(d.value) },
  { tex: 'x \\mapsto ax \\text{ bijective}', value: d.value === 1 ? 'yes' : `no: image = multiples of ${d.value}`, emphasis: d.value === 1 ? ('good' as const) : ('bad' as const) },
  { tex: 'a^{-1} \\bmod n', value: inv.value === null ? 'none' : String(inv.value) },
  { tex: 'd \\mid b', value: b.value % d.value === 0 ? 'yes' : 'no' },
  {
    tex: 'ax \\equiv b \\pmod n',
    value: sol.value.length ? `x ∈ {${sol.value.join(', ')}}: ${sol.value.length} solution${sol.value.length > 1 ? 's' : ''}` : 'no solution',
    emphasis: sol.value.length ? ('good' as const) : ('bad' as const),
  },
])
</script>

<template>
  <Figure>
    <Plane :view="square(1.35)" :grid="false" :ticks="false" :axes="false" :width="420" label="Residues modulo n on a circle with the map x to a x">
      <template #default="{ X, Y }">
        <PlaneArrow v-for="ar in arrows" :key="ar.x" :from="ar.from" :to="ar.to" color="var(--c4)" :width="1.2" :head="6" />
        <PlanePoint v-for="k in residues" :key="k" :model-value="at(k)" fixed :color="color(k)" :radius="sol.includes(k) || k === b ? 7.5 : 5" />
        <text v-for="k in residues" :key="'t' + k" :x="X(label(k).x)" :y="Y(label(k).y) + 4" text-anchor="middle" class="res-label">{{ k }}</text>
      </template>
    </Plane>
    <Readout :rows="rows" style="margin-top: 0.6rem" />
    <template #controls>
      <Slider v-model="n" label="n" :min="2" :max="30" />
      <Slider v-model="a" label="a" :min="0" :max="n - 1" />
      <Slider v-model="b" label="b" :min="0" :max="n - 1" />
    </template>
    <template #caption>
      Orange arrows: x ↦ ax mod n (fixed points have no arrow). Blue: the image of the map. Red: the target b. Green: the
      solutions of ax ≡ b. With gcd(a, n) = 1 the map permutes the residues, and every b has exactly one preimage. Otherwise
      the image is the multiples of d = gcd(a, n), and each of them has exactly d preimages. Try n = 12 with a = 5, then a = 8.
    </template>
  </Figure>
</template>

<style scoped>
.res-label {
  font-size: 12px;
  fill: var(--ink-2);
}
</style>
