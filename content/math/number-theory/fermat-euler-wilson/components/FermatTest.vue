<script setup lang="ts">
/**
 * The Fermat test for n: every base a = 1, …, n − 1 coloured as a liar (aⁿ⁻¹ ≡ 1), a witness (a unit with
 * aⁿ⁻¹ ≢ 1) or a non-unit. Primes have only liars; most composites have at least half witnesses among the
 * units; Carmichael numbers have none.
 */
import { computed, ref } from 'vue'
import { factorize, isPrime } from '@/numerics/integers'
import { Figure, Readout, Slider } from '@/viz'
import { fermatStatuses, isCarmichael, phi } from '../model'

const presets = [97, 91, 341, 561, 1105, 1729]
const n = ref(341)
const statuses = computed(() => fermatStatuses(n.value))
const count = (s: string) => statuses.value.filter((x) => x === s).length
const liars = computed(() => count('liar'))
const witnesses = computed(() => count('witness'))
const nonunits = computed(() => count('nonunit'))
const factors = computed(() => factorize(n.value).map(([p, e]) => (e > 1 ? `${p}^${e}` : String(p))).join(' · '))
const verdict = computed(() => (isPrime(n.value) ? 'prime' : isCarmichael(n.value) ? 'Carmichael number' : 'composite'))
const korselt = computed(() =>
  factorize(n.value)
    .map(([p, e]) => `${e > 1 ? `${p}² divides n` : `${p - 1} ${(n.value - 1) % (p - 1) === 0 ? 'divides' : 'does not divide'} ${n.value - 1}`}`)
    .join(', '),
)
const rows = computed(() => [
  { tex: 'n', value: `${n.value} = ${factors.value} (${verdict.value})` },
  { tex: '\\text{liars: } a^{n-1} \\equiv 1', value: `${liars.value} of φ(n) = ${phi(n.value)} units`, emphasis: !isPrime(n.value) && liars.value === phi(n.value) ? ('bad' as const) : undefined },
  { tex: '\\text{witnesses among units}', value: String(witnesses.value), emphasis: witnesses.value >= liars.value && !isPrime(n.value) ? ('good' as const) : undefined },
  { tex: '\\text{non-units}', value: String(nonunits.value) },
  { tex: '\\text{Korselt}', value: isPrime(n.value) ? '—' : korselt.value },
])
</script>

<template>
  <Figure wide>
    <div class="chips" style="margin-bottom: 0.8rem">
      <button v-for="p in presets" :key="p" class="chip" :class="{ active: n === p }" type="button" @click="n = p">n = {{ p }}</button>
    </div>
    <div class="ft-grid" role="img" :aria-label="`Fermat test for n = ${n}: ${liars} liars, ${witnesses} witnesses, ${nonunits} non-units`">
      <span v-for="(s, i) in statuses" :key="i" class="ft-cell" :class="s" :title="`a = ${i + 1}: ${s}`" />
    </div>
    <p class="legend"><span class="ft-cell liar" /> liar <span class="ft-cell witness" /> witness <span class="ft-cell nonunit" /> non-unit</p>
    <Readout :rows="rows" style="margin-top: 0.6rem" />
    <template #controls>
      <Slider v-model="n" label="n" :min="3" :max="1800" />
    </template>
    <template #caption>
      One square per base a = 1, …, n − 1, in reading order. For a prime every square is a liar, which is Fermat's theorem.
      For 91 = 7 · 13 and 341 = 11 · 31 some liars exist, but at least half of the units are witnesses. For the Carmichael
      numbers 561, 1105 and 1729 there is no witness at all: only a base sharing a factor with n exposes them.
    </template>
  </Figure>
</template>

<style scoped>
.ft-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(9px, 1fr));
  gap: 1px;
}
.ft-cell {
  display: inline-block;
  aspect-ratio: 1;
  min-width: 9px;
  border-radius: 1px;
}
.ft-cell.liar {
  background: var(--good);
}
.ft-cell.witness {
  background: var(--c1);
}
.ft-cell.nonunit {
  background: color-mix(in srgb, var(--muted) 45%, transparent);
}
.legend {
  display: flex;
  gap: 0.4rem;
  align-items: center;
  font-size: 0.8rem;
  color: var(--muted);
  margin: 0.5rem 0 0;
}
.legend .ft-cell {
  width: 10px;
  margin-left: 0.6rem;
}
</style>
