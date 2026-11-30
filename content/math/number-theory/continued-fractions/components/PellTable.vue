<script setup lang="ts">
/**
 * The expansion of √d line by line: the complete quotient α_n = (P_n + √d)/Q_n, the partial quotient a_n, the
 * convergent p_n/q_n and p_n² − d q_n² = (−1)^{n+1} Q_{n+1}. Lines with Q_{n+1} = 1 give x² − d y² = ±1.
 */
import { computed, ref } from 'vue'
import { Figure, Readout, Slider } from '@/viz'
import { isSquare } from '@/numerics/integers'
import { pellFundamental, pellTable, sqrtCF } from '../model'

const d = ref(13)
const presets = [2, 3, 7, 13, 61, 94]
/** The slider skips squares: move to the next non-square in the direction of travel. */
const dValue = computed({
  get: () => d.value,
  set: (v: number) => {
    let x = v
    while (isSquare(x)) x += x >= d.value ? 1 : -1
    d.value = Math.min(200, Math.max(2, x))
  },
})
const cf = computed(() => sqrtCF(d.value))
const r = computed(() => cf.value.period.length)
const rows = computed(() => pellTable(d.value, Math.min(2 * r.value + 1, 41)))
const fund = computed(() => pellFundamental(d.value))
const readout = computed(() => [
  { tex: `\\sqrt{${d.value}}`, value: `[${cf.value.a0}; ${cf.value.period.join(', ')}] repeating, period r = ${r.value}` },
  { tex: 'x^2 - d\\,y^2 = 1', value: `x = ${fund.value.x}, y = ${fund.value.y} (n = ${fund.value.n})`, emphasis: 'good' as const },
])
const fmt = (b: bigint) => (b > 0n ? `+${b}` : `${b}`)
</script>

<template>
  <Figure>
    <div class="chips">
      <button v-for="x in presets" :key="x" class="chip" :class="{ active: d === x }" type="button" @click="d = x">d = {{ x }}</button>
    </div>
    <div class="pell-scroll">
      <table class="pell" :aria-label="`Continued fraction of the square root of ${d} with its convergents`">
        <thead>
          <tr>
            <th scope="col">n</th>
            <th scope="col">P<sub>n</sub></th>
            <th scope="col">Q<sub>n</sub></th>
            <th scope="col">a<sub>n</sub></th>
            <th scope="col">p<sub>n</sub></th>
            <th scope="col">q<sub>n</sub></th>
            <th scope="col">p<sub>n</sub>² − d q<sub>n</sub>²</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in rows" :key="row.n" :class="{ minus: row.norm === -1n, pell: row.norm === 1n }">
            <th scope="row">{{ row.n }}</th>
            <td :class="{ one: row.Q === 1 }">{{ row.P }}</td>
            <td :class="{ one: row.Q === 1 }">{{ row.Q }}</td>
            <td>{{ row.a }}</td>
            <td class="big">{{ row.p }}</td>
            <td class="big">{{ row.q }}</td>
            <td>{{ fmt(row.norm) }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <Readout :rows="readout" style="margin-top: 0.6rem" />
    <template #controls>
      <Slider v-model="dValue" label="d" :min="2" :max="200" />
    </template>
    <template #caption>
      Each line is one step of the expansion of √d, computed exactly: α_n = (P_n + √d)/Q_n, a_n = ⌊α_n⌋, and the
      convergent p_n/q_n. Check the last column against the next line: p_n² − d q_n² is plus or minus the Q of the next
      line, with alternating signs. The pair (P_n, Q_n) returns to (P₁, Q₁) after r steps, and Q_n = 1 (in red) exactly when
      r divides n. Orange lines solve x² − dy² = −1, and green lines solve Pell's equation x² − dy² = 1. For d = 13 and
      d = 61 the period is odd, so the first highlighted line is orange (−1) and Pell's equation is first solved one period
      later. Try d = 94: the period 16 is even,
      and the solution already has seven digits.
    </template>
  </Figure>
</template>

<style scoped>
.pell-scroll {
  overflow-x: auto;
  margin-top: 0.6rem;
}
.pell {
  border-collapse: collapse;
  font-size: 0.78rem;
  font-variant-numeric: tabular-nums;
  margin: 0 auto;
}
.pell th,
.pell td {
  padding: 0.1rem 0.45rem;
  text-align: right;
  white-space: nowrap;
}
.pell thead th {
  color: var(--muted);
  font-weight: 500;
  border-bottom: 1px solid var(--line);
}
.pell tbody th {
  color: var(--muted);
  font-weight: 500;
}
.pell td.one {
  color: var(--c2);
  font-weight: 700;
}
.pell tr.minus {
  background: color-mix(in srgb, var(--c4) 22%, transparent);
}
.pell tr.pell {
  background: color-mix(in srgb, var(--good) 28%, transparent);
}
</style>
