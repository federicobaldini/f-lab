<script setup lang="ts">
/** C_0 ⊃ C_1 ⊃ … ⊃ C_n, and an exact rational point p/q followed through the levels. */
import { computed, ref } from 'vue'
import { Figure, NumberLine, Readout, Slider } from '@/viz'
import { cantorLevel, cantorMembership } from '../model'

const n = ref(5)
const p = ref(1)
const q = ref(4)
const presets: [number, number, string][] = [
  [1, 4, '1/4'],
  [3, 4, '3/4'],
  [1, 3, '1/3'],
  [1, 10, '1/10'],
  [1, 2, '1/2'],
  [1, 5, '1/5'],
  [7, 9, '7/9'],
]
const valid = computed(() => Number.isInteger(p.value) && Number.isInteger(q.value) && q.value > 0 && p.value >= 0 && p.value <= q.value && q.value <= 100000)
const result = computed(() => (valid.value ? cantorMembership(p.value, q.value, 24) : null))
const x = computed(() => p.value / q.value)
const levels = computed(() => Array.from({ length: n.value + 1 }, (_, k) => cantorLevel(k)))
const ROW = 13
const digitsText = computed(() => {
  const r = result.value
  if (!r) return ''
  const d = r.digits.map(String)
  if (r.periodStart) return `0.${d.slice(0, r.periodStart - 1).join('')}(${d.slice(r.periodStart - 1).join('')})`
  return `0.${d.join('')}${r.inC && !r.endpoint ? '…' : ''}`
})
const rows = computed(() => {
  const r = result.value
  if (!r) return [{ tex: 'x', value: 'enter integers 0 ≤ p ≤ q ≤ 100000' }]
  return [
    { tex: 'x', value: `${p.value}/${q.value} ≈ ${x.value.toFixed(8)}` },
    { tex: '\\text{ternary}', value: digitsText.value },
    {
      tex: 'x \\in C?',
      value: r.inC ? (r.endpoint ? 'yes — an endpoint of some C_n' : 'yes — and not an endpoint of any C_n') : `no — removed at level ${r.removedAt} (digit 1)`,
      emphasis: r.inC ? ('good' as const) : ('bad' as const),
    },
    { tex: `\\#\\,\\text{intervals of } C_{${n.value}}`, value: String(2 ** n.value) },
    { tex: `\\text{length of } C_{${n.value}} = (2/3)^{${n.value}}`, value: ((2 / 3) ** n.value).toFixed(6) },
  ]
})
</script>

<template>
  <Figure wide>
    <NumberLine :min="0" :max="1" :ticks="9" :height="34 + ROW * (n + 1)" label="Cantor set construction">
      <template #default="{ X, y }">
        <g v-for="(I, k) in levels" :key="k">
          <line
            v-for="([a, b], j) in I"
            :key="j"
            :x1="X(a)"
            :x2="Math.max(X(b), X(a) + 0.6)"
            :y1="y - 10 - ROW * (n - k)"
            :y2="y - 10 - ROW * (n - k)"
            stroke="var(--c1)"
            stroke-width="6"
          />
        </g>
        <line :x1="X(x)" :x2="X(x)" :y1="y - 16 - ROW * n" :y2="y + 4" :stroke="result?.inC ? 'var(--good)' : 'var(--bad)'" stroke-width="1.6" />
      </template>
    </NumberLine>
    <div class="chips" style="margin: 0.6rem 0">
      <button v-for="[a, b, label] in presets" :key="label" class="chip" :class="{ active: p === a && q === b }" type="button" @click="(p = a), (q = b)">x = {{ label }}</button>
    </div>
    <Readout :rows="rows" />
    <template #controls>
      <Slider v-model="n" label="level n" :min="0" :max="9" />
      <label class="control"><span class="control-label">x = p/q, p</span><input v-model.number="p" class="text-input" type="number" min="0" style="width: 6rem" /></label>
      <label class="control"><span class="control-label">q</span><input v-model.number="q" class="text-input" type="number" min="1" style="width: 6rem" /></label>
    </template>
    <template #caption>
      Each level removes the open middle third of every interval: 2<sup>n</sup> intervals of total length (2/3)<sup>n</sup>.
      A point survives every level exactly when it has a ternary expansion with no digit 1. Membership here is decided
      exactly, in integer arithmetic. 1/4 = 0.(02)₃ is in C although it is never an endpoint. 1/3 = 0.1₃ = 0.0222…₃ is
      in C. 1/2 = 0.111…₃ is removed at level 1.
    </template>
  </Figure>
</template>
