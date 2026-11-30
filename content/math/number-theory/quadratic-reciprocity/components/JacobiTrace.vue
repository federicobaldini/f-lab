<script setup lang="ts">
/**
 * The Jacobi-symbol algorithm step by step: reduce the top modulo the bottom, take out factors of 2 with the second
 * supplement, flip with reciprocity. It never factors anything. The result is compared with Euler's criterion
 * when n is prime, and with a direct search for square roots when n is small.
 */
import { computed, ref } from 'vue'
import { isPrime } from '@/numerics/integers'
import { Figure, Readout, Tex } from '@/viz'
import { eulerCriterion, isSquareMod, jacobiTrace } from '../model'

const presets = [
  { a: 219, n: 383, note: '(219/383)' },
  { a: 1001, n: 9907, note: '(1001/9907)' },
  { a: 2, n: 15, note: '(2/15)' },
  { a: 3, n: 103, note: '(3/103)' },
]
const a = ref(219)
const n = ref(383)
const MAX_N = 10_000_000
const SEARCH_N = 200_000
const valid = computed(() => Number.isInteger(a.value) && Math.abs(a.value) <= 1e9 && Number.isInteger(n.value) && n.value >= 1 && n.value <= MAX_N && n.value % 2 === 1)
const trace = computed(() => (valid.value ? jacobiTrace(a.value, n.value) : null))
const sym = (x: number, y: number) => `\\left(\\tfrac{${x}}{${y}}\\right)`
const signTex = (s: number) => (s === 1 ? '' : '-')

const lines = computed(() => {
  const t = trace.value
  if (!t) return []
  const out: { tex: string; note: string }[] = []
  let s = 1
  for (const st of t.steps) {
    if (st.rule === 'end') {
      const v = st.n === 1 ? 'n = 1' : st.a === 0 ? 'gcd > 1' : 'top is 1'
      out.push({ tex: `= ${t.value === 0 ? '0' : t.value === 1 ? '+1' : '-1'}`, note: v })
      break
    }
    let next: [number, number]
    let note: string
    if (st.rule === 'reduce') {
      next = [((st.a % st.n) + st.n) % st.n, st.n]
      note = `reduce the top mod ${st.n}`
    } else if (st.rule === 'two') {
      next = [st.a / 2, st.n]
      note = `(2/${st.n}) = ${st.sign === 1 ? '+1' : '−1'}, since ${st.n} ≡ ${st.n % 8} (mod 8)`
    } else {
      next = [st.n, st.a]
      note = `flip: ${st.a} ≡ ${st.a % 4}, ${st.n} ≡ ${st.n % 4} (mod 4), sign ${st.sign === 1 ? '+' : '−'}`
    }
    s *= st.sign
    out.push({ tex: `= ${signTex(s)}${sym(next[0], next[1])}`, note })
  }
  return out
})

const flips = computed(() => trace.value?.steps.filter((s) => s.rule === 'flip').length ?? 0)
const rows = computed(() => {
  const t = trace.value
  if (!t) return [{ tex: 'n', value: `n must be odd, 1 ≤ n ≤ ${MAX_N.toLocaleString('en')}`, emphasis: 'bad' as const }]
  const out: { tex: string; value: string; emphasis?: 'good' | 'bad' }[] = [
    { tex: sym(a.value, n.value), value: String(t.value) },
    { tex: '\\text{flips} \\le \\log_2(an)', value: `${flips.value} ≤ ${Math.log2(Math.max(1, ((a.value % n.value) + n.value) % n.value) * n.value).toFixed(1)}` },
  ]
  if (isPrime(n.value)) {
    const e = eulerCriterion(a.value, n.value)
    out.push({ tex: `a^{(n-1)/2} \\bmod n`, value: `${e} (n is prime: Euler’s criterion)`, emphasis: e === t.value ? 'good' : 'bad' })
  }
  if (n.value <= SEARCH_N && t.value !== 0) {
    const sq = isSquareMod(a.value, n.value)
    const warn = !sq && t.value === 1
    out.push({
      tex: 'x^2 \\equiv a \\text{ solvable?}',
      value: sq ? 'yes (by search)' : warn ? 'no, although the symbol is +1: n is not prime' : 'no (by search)',
      emphasis: warn ? 'bad' : undefined,
    })
  }
  return out
})
const read = (e: Event) => Number((e.target as HTMLInputElement).value)
const setA = (e: Event) => {
  const v = read(e)
  if (Number.isFinite(v)) a.value = v
}
const setN = (e: Event) => {
  const v = read(e)
  if (Number.isFinite(v)) n.value = v
}
</script>

<template>
  <Figure>
    <div class="chips" style="margin-bottom: 0.6rem">
      <button v-for="p in presets" :key="p.note" class="chip" :class="{ active: a === p.a && n === p.n }" type="button" @click="(a = p.a), (n = p.n)">{{ p.note }}</button>
    </div>
    <ol v-if="trace" class="trace" aria-label="Steps of the Jacobi symbol algorithm">
      <li><Tex :tex="sym(a, n)" /></li>
      <li v-for="(l, k) in lines" :key="k">
        <Tex :tex="l.tex" />
        <span class="muted note">{{ l.note }}</span>
      </li>
    </ol>
    <Readout :rows="rows" style="margin-top: 0.6rem" />
    <template #controls>
      <label class="control"><span class="control-label">a</span><input :value="a" class="text-input num" type="number" aria-label="a, the top entry" @input="setA" /></label>
      <label class="control"><span class="control-label">n (odd)</span><input :value="n" class="text-input num" type="number" step="2" aria-label="n, the odd bottom entry" @input="setN" /></label>
    </template>
    <template #caption>
      Type any a and any odd n, or pick a preset. Each line applies one rule: reduce the top modulo the bottom, take out a
      factor 2 with (2/n), or flip with Jacobi reciprocity. Nothing is factored, and each flip at least halves the product
      of the two entries. When n is prime the result agrees with Euler's criterion. The preset (2/15) shows the limit of the
      Jacobi symbol: it is +1 although 2 is not a square modulo 15.
    </template>
  </Figure>
</template>

<style scoped>
.trace {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.25rem;
  font-size: 0.95rem;
}
.trace li {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.3rem 0.8rem;
}
.note {
  font-size: 0.8rem;
}
.num {
  width: 8rem;
}
</style>
