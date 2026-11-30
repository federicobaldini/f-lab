<script setup lang="ts">
/**
 * The squaring map x ↦ x² on the units modulo n, drawn on the residue circle. Modulo an odd prime it is two-to-one,
 * so exactly half of the units are squares, and they are exactly the units with a^((p−1)/2) ≡ 1 (Euler's criterion).
 * Composite presets show both statements failing.
 */
import { computed, ref } from 'vue'
import { gcd, isPrime, powMod } from '@/numerics/integers'
import { Figure, Readout, ResidueCircle, Slider } from '@/viz'
import { quadraticResidues } from '../model'

const presets = [
  { n: 13, note: 'p = 13' },
  { n: 23, note: 'p = 23' },
  { n: 15, note: 'n = 15' },
  { n: 8, note: 'n = 8' },
]
const n = ref(13)
const isUnit = (x: number) => gcd(x, n.value) === 1
const residues = computed(() => new Set(quadraticResidues(n.value)))
const unitCount = computed(() => Array.from({ length: n.value }, (_, x) => x).filter(isUnit).length)
const arrows = computed(() =>
  Array.from({ length: n.value }, (_, x) => x)
    .filter(isUnit)
    .map((x) => [x, (x * x) % n.value] as const),
)
// Units with a^((n−1)/2) ≡ 1: Euler's criterion read literally, also for composite n.
const eulerOnes = computed(() =>
  Array.from({ length: n.value }, (_, x) => x).filter((x) => isUnit(x) && n.value % 2 === 1 && powMod(x, (n.value - 1) / 2, n.value) === 1),
)
const color = (k: number) => (!isUnit(k) ? 'var(--muted)' : residues.value.has(k) ? 'var(--c1)' : 'var(--c4)')
const arrowColor = () => 'var(--c2)'
const radius = (k: number) => (isUnit(k) ? 5.5 : 3)
const prime = computed(() => isPrime(n.value))
const fmt = (xs: Iterable<number>) => [...xs].join(', ')
const rows = computed(() => {
  const R = [...residues.value]
  const out: { tex: string; value: string; emphasis?: 'good' | 'bad' }[] = [
    { tex: '\\text{squares among the units}', value: `${R.length}: ${fmt(R)}` },
    { tex: '\\text{units}', value: String(unitCount.value) },
  ]
  if (prime.value && n.value > 2) {
    out.push({ tex: '(p-1)/2', value: String((n.value - 1) / 2), emphasis: R.length === (n.value - 1) / 2 ? 'good' : 'bad' })
    const same = eulerOnes.value.length === R.length && eulerOnes.value.every((x) => residues.value.has(x))
    out.push({ tex: 'a^{(p-1)/2}\\equiv 1 \\text{ for}', value: fmt(eulerOnes.value), emphasis: same ? 'good' : 'bad' })
  } else {
    out.push({ tex: '\\text{prime?}', value: 'no: the count and Euler’s criterion need not hold', emphasis: 'bad' })
    if (n.value % 2 === 1) out.push({ tex: 'a^{(n-1)/2}\\equiv 1 \\text{ for}', value: eulerOnes.value.length ? fmt(eulerOnes.value) : 'no unit' })
  }
  return out
})
</script>

<template>
  <Figure>
    <div class="chips" style="margin-bottom: 0.6rem">
      <button v-for="p in presets" :key="p.n" class="chip" :class="{ active: n === p.n }" type="button" @click="n = p.n">{{ p.note }}</button>
    </div>
    <ResidueCircle
      :n="n"
      :arrows="arrows"
      :arrow-color="arrowColor"
      :color="color"
      :radius="radius"
      :label="`Residues modulo ${n} with arrows from each unit x to its square; ${residues.size} squares among ${unitCount} units`"
    />
    <Readout :rows="rows" style="margin-top: 0.6rem" />
    <template #controls>
      <Slider v-model="n" label="n" :min="3" :max="41" />
    </template>
    <template #caption>
      Arrows go from each unit x to x² mod n. Blue dots are squares, orange dots are units that are not squares, small grey
      dots are non-units. For a prime p, two arrows land on every blue dot (from x and −x), so exactly half of the p − 1
      units are squares, and the blue dots are exactly the units with a^((p−1)/2) ≡ 1. Try n = 15: four arrows land on 1
      and on 4, and only 2 of the 8 units are squares. At n = 8 every unit squares to 1.
    </template>
  </Figure>
</template>
