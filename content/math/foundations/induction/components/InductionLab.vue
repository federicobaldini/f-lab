<script setup lang="ts">
/**
 * The cases P(n) as cells. Clicking a cell asserts or withdraws it as a base case; the step then derives every case it can.
 * Presets: a correct induction, one without a base case, one whose step has a gap, and two steps that reach further back.
 */
import { computed, ref, watch } from 'vue'
import { Figure, Tex } from '@/viz'
import { type CaseStatus, prove, schemes } from '../model'

const selected = ref('postage')
const scheme = computed(() => schemes.find((s) => s.id === selected.value)!)
const bases = ref<Set<number>>(new Set())
const picked = ref<number | null>(null)
function reset() {
  bases.value = new Set(scheme.value.bases)
  picked.value = null
}
watch(selected, reset, { immediate: true })

const cases = computed(() => prove(scheme.value, bases.value))
const statusOf = computed(() => new Map(cases.value.map((c) => [c.n, c.status])))
const falseBases = computed(() => cases.value.filter((c) => c.status === 'false-base').map((c) => c.n))
const openCases = computed(() => cases.value.filter((c) => c.status === 'open').map((c) => c.n))

function toggle(n: number) {
  const next = new Set(bases.value)
  if (!next.delete(n)) next.add(n)
  bases.value = next
  picked.value = n
}

const word: Record<CaseStatus, string> = { base: 'base case', 'false-base': 'asserted, but false', derived: 'follows from the step', open: 'not proved' }

const explanation = computed(() => {
  const n = picked.value
  if (n === null) return 'Click a cell to assert or withdraw a base case.'
  const s = scheme.value
  const status = statusOf.value.get(n)!
  const from = s.needs.map((k) => `P(${n - k})`).reverse().join(' and ')
  if (status === 'base') return `P(${n}) is asserted as a base case, and it is true.`
  if (status === 'false-base') return `P(${n}) is asserted as a base case, but it is false.`
  if (status === 'derived') return `P(${n}) follows from ${from}.`
  if (n < s.validFrom) return `P(${n}) is not proved: the step is not available at n = ${n}, so only a base case can prove it.`
  return `P(${n}) is not proved: the step needs ${from}.`
})
</script>

<template>
  <Figure>
    <div class="chips">
      <button v-for="s in schemes" :key="s.id" class="chip" :class="{ active: selected === s.id }" type="button" @click="selected = s.id">{{ s.label }}</button>
    </div>
    <p class="statement"><Tex :tex="scheme.tex" /></p>
    <p class="statement">step: <Tex :tex="scheme.stepTex" /></p>
    <div class="cells" role="group" aria-label="Cases P(n); press a cell to assert or withdraw it as a base case">
      <button
        v-for="c in cases"
        :key="c.n"
        type="button"
        class="cell"
        :class="[c.status, { picked: c.n === picked }]"
        :aria-pressed="bases.has(c.n)"
        :aria-label="`n = ${c.n}: ${word[c.status]}`"
        @click="toggle(c.n)"
      >
        {{ c.n }}
      </button>
    </div>
    <p class="legend"><span class="key base" /> base case <span class="key derived" /> follows from the step <span class="key open" /> not proved <span class="key false-base" /> false base case</p>
    <div class="verdict" aria-live="polite">
      <p>{{ explanation }}</p>
      <p v-if="falseBases.length"><strong class="bad">A base case is false</strong> (n = {{ falseBases.join(', ') }}), so the cases that depend on it are not proved.</p>
      <p v-else-if="openCases.length"><strong>{{ openCases.length }} of {{ cases.length }} cases shown are not proved:</strong> n = {{ openCases.join(', ') }}.</p>
      <p v-else><strong class="good">Every case shown is proved</strong>, and the step continues in the same way for every larger n.</p>
    </div>
    <template #controls>
      <button class="btn" type="button" @click="reset">Reset base cases</button>
    </template>
    <template #caption>
      Click a cell to assert P(n) as a base case or to withdraw it. The figure then applies the step wherever it is
      available. In the preset 4a + 5b, withdraw 13: every fourth case after it is lost. In the Fibonacci preset, withdraw 1: the step needs two earlier cases, and
      nothing after 0 follows. In the horses preset the step is not available at n = 2, and asserting P(2) there means asserting something false.
    </template>
  </Figure>
</template>

<style scoped>
.statement {
  margin: 0.7rem 0 0;
  font-size: 0.95rem;
}
.cells {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(2.4rem, 1fr));
  gap: 0.3rem;
  margin: 0.9rem 0 0.6rem;
}
.cell {
  font: inherit;
  font-family: var(--font-mono);
  font-size: 0.82rem;
  padding: 0.35rem 0;
  border: 1px solid var(--line);
  border-radius: 4px;
  background: var(--bg);
  color: var(--ink);
  cursor: pointer;
}
.cell.picked {
  outline: 2px solid var(--ink);
  outline-offset: 1px;
}
.base {
  background: color-mix(in srgb, var(--c1) 45%, var(--bg));
  border-color: var(--c1);
}
.cell.base {
  font-weight: 700;
}
.derived {
  background: color-mix(in srgb, var(--good) 20%, var(--bg));
  border-color: var(--good);
}
.false-base {
  background: color-mix(in srgb, var(--bad) 30%, var(--bg));
  border-color: var(--bad);
}
.cell.open {
  border-style: dashed;
  border-color: var(--line-strong);
  color: var(--muted);
}
.legend {
  font-size: 0.8rem;
  color: var(--muted);
  margin: 0 0 0.6rem;
}
.key {
  display: inline-block;
  width: 0.8em;
  height: 0.8em;
  border: 1px solid var(--line-strong);
  border-radius: 2px;
  margin-left: 0.6em;
}
.key.base {
  border-color: var(--c1);
}
.key:first-child {
  margin-left: 0;
}
.key.open {
  border-style: dashed;
}
.verdict p {
  margin: 0 0 0.5rem;
  font-size: 0.9rem;
}
.good {
  color: var(--good);
}
.bad {
  color: var(--bad);
}
</style>
