<script setup lang="ts">
/**
 * The table of powers aᵏ mod n for a = 1, …, n − 1 and k = 1, …, K. For every unit a the column k = φ(n)
 * consists of ones, and each row repeats with period dividing φ(n). Non-units never reach 1.
 */
import { computed, ref } from 'vue'
import { gcd } from '@/numerics/integers'
import { Figure, Readout, Slider } from '@/viz'
import { phi, powerTable } from '../model'

const n = ref(15)
const ph = computed(() => phi(n.value))
const K = computed(() => Math.min(2 * ph.value + 2, 40))
const bases = computed(() => Array.from({ length: n.value - 1 }, (_, i) => i + 1))
const table = computed(() => powerTable(bases.value, n.value, K.value))
const isUnit = (a: number) => gcd(a, n.value) === 1
const showNumbers = computed(() => K.value <= 22 && n.value <= 40)
const allOne = computed(() => bases.value.every((a, i) => !isUnit(a) || table.value[i]![ph.value - 1] === 1))
const rows = computed(() => [
  { tex: '\\varphi(n)', value: String(ph.value) },
  { tex: 'a^{\\varphi(n)} \\equiv 1 \\text{ for every unit } a', value: allOne.value ? 'yes' : 'no', emphasis: allOne.value ? ('good' as const) : ('bad' as const) },
  { tex: 'n - 1', value: n.value - 1 === ph.value ? `${n.value - 1} = φ(n): n is prime` : `${n.value - 1}: ${n.value - 1 - ph.value} non-units` },
])
</script>

<template>
  <Figure wide>
    <div class="pt-scroll">
      <table class="pt" :class="{ compact: !showNumbers }" aria-label="Powers a to the k modulo n">
        <thead>
          <tr>
            <th scope="col">a \ k</th>
            <th v-for="k in K" :key="k" scope="col" :class="{ phicol: k === ph }">{{ k }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(a, i) in bases" :key="a" :class="{ nonunit: !isUnit(a) }">
            <th scope="row">{{ a }}</th>
            <td v-for="(v, k) in table[i]" :key="k" :class="{ one: v === 1, zero: v === 0, phicol: k + 1 === ph }">{{ showNumbers ? v : '' }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <Readout :rows="rows" style="margin-top: 0.6rem" />
    <template #controls>
      <Slider v-model="n" label="n" :min="2" :max="40" />
    </template>
    <template #caption>
      Row a lists a, a², a³, … modulo n. Green cells are 1, grey rows are the non-units, and the outlined column is k = φ(n).
      Every unit row has a 1 in that column, and repeats from there on (Euler's theorem). Rows of non-units never reach 1. For
      n prime the outlined column is k = n − 1 (Fermat). Some rows reach 1 earlier, at a divisor of φ(n): try n = 15, where
      no row needs more than 4 steps although φ(15) = 8.
    </template>
  </Figure>
</template>

<style scoped>
.pt-scroll {
  overflow-x: auto;
}
.pt {
  border-collapse: separate;
  border-spacing: 1px;
  font-size: 0.72rem;
  font-variant-numeric: tabular-nums;
  margin: 0 auto;
}
.pt th {
  color: var(--muted);
  font-weight: 500;
  padding: 0 0.3rem;
  text-align: right;
}
.pt thead th {
  text-align: center;
}
.pt td {
  min-width: 1.5rem;
  height: 1.3rem;
  text-align: center;
  color: var(--ink-2);
  background: color-mix(in srgb, var(--muted) 10%, transparent);
}
.pt.compact td {
  min-width: 0.55rem;
  height: 0.55rem;
}
.pt.compact th {
  font-size: 0.6rem;
}
.pt td.one {
  background: color-mix(in srgb, var(--good) 45%, transparent);
  color: var(--ink);
}
.pt td.zero {
  background: color-mix(in srgb, var(--bad) 25%, transparent);
}
.pt .phicol {
  outline: 2px solid var(--c2);
  outline-offset: -1px;
}
.pt thead th.phicol {
  outline: none;
  color: var(--c2);
  font-weight: 700;
}
.pt tr.nonunit td {
  opacity: 0.45;
}
</style>
