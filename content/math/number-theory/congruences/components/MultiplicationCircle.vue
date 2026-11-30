<script setup lang="ts">
/**
 * The residues 0, …, n − 1 on a circle and the map x ↦ ax mod n drawn as arrows. Residues x with
 * ax ≡ b (mod n) are highlighted: there are gcd(a, n) of them when gcd(a, n) divides b, and none otherwise.
 */
import { computed, ref, watch } from 'vue'
import { gcd } from '@/numerics/integers'
import { Figure, Readout, ResidueCircle, Slider } from '@/viz'
import { inverseMod, mod, solveLinearCongruence } from '../model'

const n = ref(12)
const a = ref(8)
const b = ref(4)
watch(n, (v) => {
  a.value = Math.min(a.value, v - 1)
  b.value = Math.min(b.value, v - 1)
})
const residues = computed(() => Array.from({ length: n.value }, (_, k) => k))
const d = computed(() => gcd(a.value, n.value))
const sol = computed(() => solveLinearCongruence(a.value, b.value, n.value).solutions)
const image = computed(() => new Set(residues.value.map((x) => mod(a.value * x, n.value))))
const arrows = computed(() => residues.value.map((x) => [x, mod(a.value * x, n.value)] as const))
const inv = computed(() => inverseMod(a.value, n.value))
const radius = (k: number) => (sol.value.includes(k) || k === b.value ? 7.5 : 5)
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
    <ResidueCircle :n="n" :arrows="arrows" :color="color" :radius="radius" label="Residues modulo n on a circle with the map x to a x" />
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

