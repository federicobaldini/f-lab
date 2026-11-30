<script setup lang="ts">
/**
 * A universal statement ∀n (hypothesis → conclusion) evaluated at every n of a finite range: green cells confirm it,
 * grey cells make it vacuously true, red cells are counterexamples. Selecting a cell shows the computation.
 */
import { computed, ref, watch } from 'vue'
import { Figure, Slider, Tex } from '@/viz'
import { type Conjecture, conjectures, divisorConjecture, scan } from '../model'

const selected = ref('euler41')
const d = ref(4)
const all = computed<Conjecture[]>(() => [...conjectures, divisorConjecture(d.value)])
const conj = computed(() => all.value.find((c) => c.id === selected.value)!)
const cells = computed(() => scan(conj.value))
const first = computed(() => cells.value.find((c) => c.status === 'fails') ?? null)
const confirmed = computed(() => cells.value.filter((c) => c.status === 'holds').length)
const vacuous = computed(() => cells.value.filter((c) => c.status === 'vacuous').length)

const picked = ref<number | null>(null)
watch(
  [selected, d],
  () => {
    picked.value = first.value?.n ?? null
  },
  { immediate: true },
)
const pickedCell = computed(() => cells.value.find((c) => c.n === picked.value) ?? null)
const statusWord = { holds: 'holds', fails: 'counterexample', vacuous: 'hypothesis false: vacuously true' }
</script>

<template>
  <Figure>
    <div class="chips">
      <button v-for="c in all" :key="c.id" class="chip" :class="{ active: selected === c.id }" type="button" @click="selected = c.id">{{ c.label }}</button>
    </div>
    <p class="statement"><Tex :tex="conj.tex" /></p>
    <div class="cells" role="group" :aria-label="`Values of n from ${conj.from} to ${conj.to}`">
      <button
        v-for="c in cells"
        :key="c.n"
        type="button"
        class="cell"
        :class="[c.status, { picked: c.n === picked }]"
        :aria-pressed="c.n === picked"
        :aria-label="`n = ${c.n}: ${statusWord[c.status]}`"
        @click="picked = c.n"
      >
        {{ c.n }}
      </button>
    </div>
    <div class="verdict">
      <p v-if="first">
        <strong class="bad">Refuted by n = {{ first.n }}.</strong>
        {{ confirmed }} confirming case{{ confirmed === 1 ? '' : 's' }} before and after it do not change that.
      </p>
      <p v-else>
        <strong :class="conj.proved ? 'good' : ''">No counterexample for {{ conj.from }} ≤ n ≤ {{ conj.to }}</strong>
        ({{ confirmed }} confirming, {{ vacuous }} vacuous).
        <template v-if="conj.proved"> The statement is proved in the text for every n, which no scan can do.</template>
      </p>
      <p v-if="pickedCell" class="detail">
        n = {{ pickedCell.n }} ({{ statusWord[pickedCell.status] }}): <Tex :tex="pickedCell.detail" />
      </p>
      <p class="muted">{{ conj.note }}</p>
    </div>
    <template v-if="selected === 'divisor'" #controls>
      <Slider v-model="d" label="d" :min="2" :max="30" />
    </template>
    <template #caption>
      Each cell is one instance of the statement. Green cells confirm it, grey cells have a false hypothesis (so the
      implication is vacuously true there), and red cells are counterexamples. Click a cell to see the computation. One
      red cell refutes the statement, while any number of green cells leaves it unproved. Compare the two Mersenne
      presets: the statement fails at n = 11, while its converse has no counterexample and is a theorem. In the last
      preset, move d and watch the counterexamples appear exactly when a square divides d.
    </template>
  </Figure>
</template>

<style scoped>
.statement {
  margin: 0.8rem 0 0.6rem;
  overflow-x: auto;
}
.cells {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(2.3rem, 1fr));
  gap: 0.25rem;
}
.cell {
  font: inherit;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  padding: 0.3rem 0;
  border-radius: 4px;
  border: 1px solid var(--line);
  background: var(--surface);
  color: var(--ink);
  cursor: pointer;
}
.cell.holds {
  background: color-mix(in srgb, var(--good) 22%, var(--surface));
  border-color: color-mix(in srgb, var(--good) 45%, var(--surface));
}
.cell.fails {
  background: color-mix(in srgb, var(--bad) 30%, var(--surface));
  border-color: var(--bad);
  font-weight: 700;
}
.cell.vacuous {
  background: var(--surface-2);
  color: var(--muted);
}
.cell.picked {
  outline: 2px solid var(--accent);
  outline-offset: 1px;
}
.verdict {
  margin-top: 0.8rem;
  font-size: 0.9rem;
}
.verdict p {
  margin: 0 0 0.5rem;
}
.detail {
  overflow-x: auto;
}
.good {
  color: var(--good);
}
.bad {
  color: var(--bad);
}
</style>
