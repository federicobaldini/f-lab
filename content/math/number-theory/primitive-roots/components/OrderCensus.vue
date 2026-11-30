<script setup lang="ts">
/**
 * For each divisor d of φ(n), the number of units of order d, compared with φ(d). Modulo a prime the two agree for
 * every d, which is the counting argument behind the existence of primitive roots. Modulo n without a primitive
 * root some count exceeds φ(d) and the count for d = φ(n) is 0.
 */
import { computed, ref } from 'vue'
import { factorize } from '@/numerics/integers'
import { Figure, Readout, Slider } from '@/viz'
import { carmichaelLambda, hasPrimitiveRootForm, orderCensus, phi } from '../model'

const presets = [31, 37, 27, 50, 8, 32, 21, 35]
const n = ref(37)
const census = computed(() => orderCensus(n.value))
const ph = computed(() => phi(n.value))
const maxCount = computed(() => Math.max(1, ...census.value.map((r) => Math.max(r.count, r.phiD))))
const factors = computed(() => (n.value === 1 ? '1' : factorize(n.value).map(([p, e]) => (e > 1 ? `${p}^${e}` : String(p))).join(' · ')))
const cyclic = computed(() => census.value[census.value.length - 1]!.count > 0)
const allEqual = computed(() => census.value.every((r) => r.count === r.phiD))
const rows = computed(() => [
  { tex: 'n', value: `${n.value} = ${factors.value}` },
  { tex: '\\varphi(n)', value: String(ph.value) },
  { tex: '\\lambda(n) = \\text{largest order}', value: String(carmichaelLambda(n.value)) },
  { tex: 'N(d) = \\varphi(d) \\text{ for every } d \\mid \\varphi(n)', value: allEqual.value ? 'yes' : 'no', emphasis: allEqual.value ? ('good' as const) : ('bad' as const) },
  {
    tex: '\\text{primitive roots} = N(\\varphi(n))',
    value: `${census.value[census.value.length - 1]!.count}${hasPrimitiveRootForm(n.value) ? ' (n is 1, 2, 4, pᵏ or 2pᵏ)' : ' (n is not 1, 2, 4, pᵏ or 2pᵏ)'}`,
    emphasis: cyclic.value ? ('good' as const) : ('bad' as const),
  },
])
const pct = (v: number) => `${(100 * v) / maxCount.value}%`
</script>

<template>
  <Figure>
    <div class="chips" style="margin-bottom: 0.6rem">
      <button v-for="p in presets" :key="p" class="chip" :class="{ active: n === p }" type="button" @click="n = p">n = {{ p }}</button>
    </div>
    <table class="oc" :aria-label="`Number of units of each order modulo ${n}, compared with phi of the order`">
      <thead>
        <tr>
          <th scope="col">d</th>
          <th scope="col">N(d) and φ(d)</th>
          <th scope="col" class="num">N(d)</th>
          <th scope="col" class="num">φ(d)</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="r in census" :key="r.d">
          <th scope="row">{{ r.d }}</th>
          <td class="bars">
            <span class="bar count" :class="{ over: r.count > r.phiD, under: r.count < r.phiD }" :style="{ width: pct(r.count) }" />
            <span class="bar phi" :style="{ width: pct(r.phiD) }" />
          </td>
          <td class="num" :class="{ bad: r.count !== r.phiD }">{{ r.count }}</td>
          <td class="num">{{ r.phiD }}</td>
        </tr>
      </tbody>
    </table>
    <Readout :rows="rows" style="margin-top: 0.6rem" />
    <template #controls>
      <Slider v-model="n" label="n" :min="2" :max="120" />
    </template>
    <template #caption>
      One row per divisor d of φ(n). Upper bar: N(d), the number of units of order exactly d. Lower bar: φ(d). Modulo a
      prime the bars match in every row, and the last row counts φ(p − 1) primitive roots. The same holds for 27 and 50, which
      are pᵏ and 2pᵏ. For 8, 32, 21 or 35 some orders have more than φ(d) units (red), others fewer (orange), and none has order φ(n).
    </template>
  </Figure>
</template>

<style scoped>
.oc {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.8rem;
  font-variant-numeric: tabular-nums;
}
.oc th,
.oc td {
  padding: 0.1rem 0.35rem;
}
.oc thead th {
  color: var(--muted);
  font-weight: 500;
  text-align: left;
}
.oc tbody th {
  color: var(--ink-2);
  font-weight: 500;
  text-align: right;
  width: 2.5rem;
}
.oc .num {
  text-align: right;
  width: 2.8rem;
}
.oc td.bad {
  color: var(--bad);
  font-weight: 600;
}
.bars {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding-top: 0.25rem;
}
.bar {
  display: block;
  height: 6px;
  border-radius: 2px;
  min-width: 1px;
}
.bar.count {
  background: var(--good);
}
.bar.count.over {
  background: var(--bad);
}
.bar.count.under {
  background: var(--c4);
}
.bar.phi {
  background: color-mix(in srgb, var(--muted) 55%, transparent);
}
</style>
