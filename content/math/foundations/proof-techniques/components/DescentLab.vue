<script setup lang="ts">
/**
 * The descent step (p, q) ↦ (dq − mp, p − mq), m = ⌊√d⌋, applied while m < p/q < m + 1. The table shows the
 * fractions and the norm p² − dq²; the number line shows where each fraction lies relative to √d.
 */
import { computed, ref } from 'vue'
import { isqrt, isSquare } from '@/numerics/integers'
import { Figure, NumberLine, Readout } from '@/viz'
import { descent, descentPresets, normFactor } from '../model'

const d = ref(2)
const p = ref(99)
const q = ref(70)
const MAX = 5000
const valid = computed(() => [d.value, p.value, q.value].every(Number.isInteger) && d.value >= 2 && d.value <= 50 && p.value >= 0 && q.value >= 1 && p.value <= MAX && q.value <= MAX)
const m = computed(() => isqrt(d.value))
const result = computed(() => (valid.value ? descent(d.value, p.value, q.value) : null))
const root = computed(() => Math.sqrt(d.value))
const square = computed(() => isSquare(d.value))

function load(x: { d: number; p: number; q: number }) {
  d.value = x.d
  p.value = x.p
  q.value = x.q
}

const stopText = computed(() => {
  const r = result.value
  if (!r) return ''
  const last = r.rows.at(-1)!
  const where = `${last.p}/${last.q}`
  if (r.stop === 'equal') return `${where} = ${m.value} = m: the window m < p/q < m + 1 is left, and the step cannot be applied.`
  if (r.stop === 'below') return `${where} ≤ m = ${m.value}: the fraction has left the window, and the descent stops.`
  if (r.stop === 'above') return `${where} ≥ m + 1 = ${m.value + 1}: the fraction has left the window, and the descent stops.`
  return 'Step limit reached.'
})

const readout = computed(() => {
  const r = result.value
  if (!r) return []
  const start = r.rows[0]!.norm
  return [
    { tex: 'm = \\lfloor\\sqrt d\\rfloor', value: `${m.value}` },
    { tex: "p'^2 - d\\,q'^2 = -(d-m^2)(p^2-d\\,q^2)", value: `factor ${normFactor(d.value)} at every step`, emphasis: 'good' as const },
    {
      tex: 'p^2 - d\\,q^2',
      value: start === 0 ? `0: p/q = √${d.value} exactly` : `${start} ≠ 0, so p/q ≠ √${d.value}`,
      emphasis: start === 0 ? ('bad' as const) : ('good' as const),
    },
    { tex: '\\text{steps}', value: `${r.rows.length - 1}, denominators ${r.rows.map((x) => x.q).join(' > ')}` },
  ]
})

/** Number-line window: [m − 0.5, m + 1.5] holds the window and the first fraction outside it, in most cases. */
const lo = computed(() => m.value - 0.5)
const hi = computed(() => m.value + 1.5)
const clampX = (x: number) => Math.min(hi.value, Math.max(lo.value, x))
</script>

<template>
  <Figure>
    <div class="chips">
      <button
        v-for="x in descentPresets"
        :key="`${x.d}-${x.p}-${x.q}`"
        class="chip"
        :class="{ active: d === x.d && p === x.p && q === x.q }"
        type="button"
        @click="load(x)"
      >
        d = {{ x.d }}, {{ x.p }}/{{ x.q }}
      </button>
    </div>
    <NumberLine v-if="result" :min="lo" :max="hi" :ticks="4" :height="84" :label="`Fractions of the descent on the line, with the square root of ${d}`">
      <template #default="{ X, y }">
        <rect :x="X(m)" :y="y - 22" :width="X(m + 1) - X(m)" height="22" class="window" />
        <line :x1="X(root)" :x2="X(root)" :y1="y - 30" :y2="y + 6" class="root" />
        <text :x="X(root)" :y="y - 33" text-anchor="middle" class="root-label">√{{ d }}</text>
        <circle v-for="(row, k) in result.rows" :key="k" :cx="X(clampX(row.p / row.q))" :cy="y - 11" :r="k === 0 ? 5 : 3.5" class="frac" :class="{ first: k === 0, last: k === result.rows.length - 1 }" />
      </template>
    </NumberLine>
    <div class="two">
      <div class="table-wrap">
        <table v-if="result" class="descent" :aria-label="`Descent from ${p}/${q} for d = ${d}`">
          <thead>
            <tr>
              <th scope="col">k</th>
              <th scope="col">p</th>
              <th scope="col">q</th>
              <th scope="col">p/q</th>
              <th scope="col">p² − dq²</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(row, k) in result.rows" :key="k" :class="{ out: k === result.rows.length - 1 }">
              <th scope="row">{{ k }}</th>
              <td>{{ row.p }}</td>
              <td>{{ row.q }}</td>
              <td>{{ row.q ? (row.p / row.q).toFixed(5) : '—' }}</td>
              <td>{{ row.norm }}</td>
            </tr>
          </tbody>
        </table>
        <p v-else class="error-text">Choose integers 2 ≤ d ≤ 50, 0 ≤ p ≤ {{ MAX }} and 1 ≤ q ≤ {{ MAX }}.</p>
      </div>
      <div>
        <Readout v-if="result" :rows="readout" />
        <p v-if="result" class="stop">{{ stopText }}</p>
        <p v-if="square" class="muted">
          d = {{ d }} is a perfect square, so √d = m is an integer and the window m &lt; p/q &lt; m + 1 does not contain √d. The
          proof uses that √d is not an integer, and here it breaks.
        </p>
      </div>
    </div>
    <template #controls>
      <label class="control"><span class="control-label">d</span><input v-model.number="d" class="text-input" type="number" min="2" max="50" style="width: 4.5rem" /></label>
      <label class="control"><span class="control-label">p</span><input v-model.number="p" class="text-input" type="number" min="0" :max="MAX" style="width: 6rem" /></label>
      <label class="control"><span class="control-label">q</span><input v-model.number="q" class="text-input" type="number" min="1" :max="MAX" style="width: 6rem" /></label>
    </template>
    <template #caption>
      Pick d and a fraction p/q near √d. While p/q lies strictly between m = ⌊√d⌋ and m + 1 (the shaded window), the
      step replaces p/q by (dq − mp)/(p − mq), and the denominator strictly decreases. Check two things in the table:
      the last column is multiplied by the same factor −(d − m²) at every step, and the descent always stops, because
      positive denominators cannot decrease forever. If p/q were exactly √d, the last column would be 0 at every step
      and every fraction would equal √d, so the descent could never stop. That is the contradiction. With d = 4, 6/3,
      the fraction really equals √d, and the step is not available because √d is an integer.
    </template>
  </Figure>
</template>

<style scoped>
.window {
  fill: color-mix(in srgb, var(--c1) 14%, transparent);
}
.root {
  stroke: var(--c2);
  stroke-width: 2;
}
.root-label {
  fill: var(--c2);
  font-size: 12px;
}
.frac {
  fill: var(--c1);
  opacity: 0.75;
}
.frac.first {
  fill: var(--ink);
  opacity: 1;
}
.frac.last {
  fill: var(--c4);
  opacity: 1;
}
.table-wrap {
  overflow-x: auto;
}
.descent {
  border-collapse: collapse;
  font-family: var(--font-mono);
  font-size: 0.82rem;
  width: 100%;
}
.descent th,
.descent td {
  padding: 0.2rem 0.45rem;
  text-align: right;
  border-bottom: 1px solid var(--line);
}
.descent thead th {
  color: var(--muted);
  font-weight: 500;
}
.descent tr.out td {
  color: var(--c4);
}
.stop {
  font-size: 0.88rem;
  margin: 0.6rem 0;
}
</style>
