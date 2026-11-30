<script setup lang="ts">
/**
 * The m × n grid of pairs (k mod m, k mod n). Step k = 0, 1, 2, … walks diagonally with wrap-around (a torus).
 * For coprime m, n the walk fills every cell before returning to (0, 0): the Chinese remainder theorem.
 * Otherwise it closes after lcm(m, n) steps, and the cells it misses are the unsolvable systems.
 */
import { computed, ref } from 'vue'
import { gcd } from '@/numerics/integers'
import { Figure, Readout, Slider } from '@/viz'
import { crt, lcm } from '../model'

const m = ref(4)
const n = ref(7)
const steps = ref(12)
const target = ref<[number, number]>([3, 5])
const total = computed(() => lcm(m.value, n.value))
const shown = computed(() => Math.min(steps.value, total.value))
/** Step k at which the walk reaches cell (i, j), or null if never. */
const reach = computed(() => Array.from({ length: m.value }, (_, i) => Array.from({ length: n.value }, (_, j) => crt(i, m.value, j, n.value)?.x ?? null)))
const sol = computed(() => {
  const [i, j] = target.value
  return i < m.value && j < n.value ? crt(i, m.value, j, n.value) : null
})
const d = computed(() => gcd(m.value, n.value))
const pick = (i: number, j: number) => {
  target.value = [i, j]
}
const rows = computed(() => [
  { tex: '\\gcd(m, n)', value: String(d.value) },
  { tex: '\\text{cells reached by the walk}', value: `${total.value} of ${m.value * n.value}`, emphasis: d.value === 1 ? ('good' as const) : ('bad' as const) },
  {
    tex: `x \\equiv ${target.value[0]} \\ (\\mathrm{mod}\\ ${m.value}),\\ x \\equiv ${target.value[1]} \\ (\\mathrm{mod}\\ ${n.value})`,
    value: sol.value ? `x ≡ ${sol.value.x} (mod ${sol.value.modulus})` : `no solution: ${target.value[0]} ≢ ${target.value[1]} (mod ${d.value})`,
    emphasis: sol.value ? ('good' as const) : ('bad' as const),
  },
])
</script>

<template>
  <Figure>
    <div class="crt-wrap">
      <div class="crt-axis">k mod {{ n }} →</div>
      <div class="crt-grid" :style="{ gridTemplateColumns: `repeat(${n}, 1fr)` }" role="group" aria-label="Pairs of residues modulo m and n">
        <template v-for="(row, i) in reach" :key="i">
          <button
            v-for="(k, j) in row"
            :key="j"
            type="button"
            class="crt-cell"
            :class="{ visited: k !== null && k < shown, current: k !== null && k === shown - 1, never: k === null, target: target[0] === i && target[1] === j }"
            :aria-label="`residues ${i} mod ${m} and ${j} mod ${n}${k === null ? ', never reached' : `, reached at k = ${k}`}`"
            @click="pick(i, j)"
          >
            {{ k !== null && k < shown ? k : '' }}
          </button>
        </template>
      </div>
      <div class="crt-axis left">↓ k mod {{ m }}</div>
    </div>
    <Readout :rows="rows" style="margin-top: 0.6rem" />
    <template #controls>
      <Slider v-model="m" label="m" :min="1" :max="10" />
      <Slider v-model="n" label="n" :min="1" :max="12" />
      <Slider v-model="steps" label="steps" :min="0" :max="120" />
    </template>
    <template #caption>
      Cell (i, j) is the pair of residues (k mod m, k mod n), row i and column j. The walk k = 0, 1, 2, … moves one step
      down and one step right, wrapping around both edges; the number in a cell is the step at which it is reached. Raise
      "steps": for coprime m, n (here 4 and 7) all 28 cells fill before the walk repeats. Set m = 4, n = 6: the walk closes
      after lcm = 12 steps, and the hatched cells, with i ≢ j (mod 2), are never reached. Click a cell to solve its system.
    </template>
  </Figure>
</template>

<style scoped>
.crt-wrap {
  width: 100%;
  max-width: 30rem;
  margin: 0 auto;
}
.crt-axis {
  font-size: 0.8rem;
  color: var(--muted);
  margin-bottom: 0.25rem;
}
.crt-axis.left {
  margin: 0.25rem 0 0;
}
.crt-grid {
  display: grid;
  gap: 2px;
}
.crt-cell {
  aspect-ratio: 1;
  min-width: 0;
  padding: 0;
  border: 1px solid var(--line-strong);
  border-radius: 3px;
  background: transparent;
  color: var(--ink);
  font: inherit;
  font-size: clamp(0.6rem, 2.4vw, 0.85rem);
  font-variant-numeric: tabular-nums;
  cursor: pointer;
}
.crt-cell.visited {
  background: color-mix(in srgb, var(--c1) 22%, transparent);
}
.crt-cell.current {
  background: color-mix(in srgb, var(--c1) 55%, transparent);
}
.crt-cell.never {
  background: repeating-linear-gradient(45deg, transparent 0 4px, color-mix(in srgb, var(--muted) 35%, transparent) 4px 6px);
}
.crt-cell.target {
  outline: 2px solid var(--c2);
  outline-offset: -2px;
}
.crt-cell:focus-visible {
  outline: 2px solid var(--ink);
  outline-offset: 1px;
}
</style>
