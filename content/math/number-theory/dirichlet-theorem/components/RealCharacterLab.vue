<script setup lang="ts">
/**
 * The proof that L(1, χ) ≠ 0 for a real character χ. Left: r = χ * 1 is non-negative and at least 1 on the squares.
 * Right: S(x) = Σ_{n ≤ x} r(n)/√n minus 2c√x on a log axis. Only c = L(1, χ) keeps it bounded, while S(x) itself
 * exceeds Σ_{m ≤ √x} 1/m, which grows like ½ log x. So L(1, χ) = 0 is impossible.
 */
import { computed, ref, watch } from 'vue'
import { Figure, Plot, PlotFunction, PlotRule, PlotSeries, Readout, Slider } from '@/viz'
import { characterGroup, lAtOne, logSpaced, realCharacters, realCharacterSums, squaresLowerBound } from '../model'

const X = 100_000
const PRESETS = [
  { q: 3, i: 0, name: 'mod 3' },
  { q: 4, i: 0, name: 'mod 4' },
  { q: 5, i: 0, name: 'mod 5' },
  { q: 8, i: 0, name: 'mod 8 (χ(−1) = 1)' },
  { q: 8, i: 2, name: 'mod 8 (χ(−1) = −1)' },
  { q: 13, i: 0, name: 'mod 13' },
]
const preset = ref(1)
const chi = computed(() => realCharacters(characterGroup(PRESETS[preset.value]!.q))[PRESETS[preset.value]!.i]!)
const L = computed(() => lAtOne(chi.value).re)
const sums = computed(() => realCharacterSums(chi.value, X))
const c = ref(lAtOne(realCharacters(characterGroup(4))[0]!).re)
watch(L, (v) => (c.value = Math.round(v * 1000) / 1000))

const R_MAX = 50
const bars = computed(() => Array.from({ length: R_MAX }, (_, k) => ({ n: k + 1, r: sums.value.r[k + 1]!, square: Number.isInteger(Math.sqrt(k + 1)) })))

const xs = logSpaced(1, X, 600).map(Math.floor)
const diff = computed(() => xs.map((x) => [x, sums.value.S[x]! - 2 * c.value * Math.sqrt(x)] as const))
const worst = computed(() => Math.max(...xs.map((x) => Math.abs(sums.value.S[x]! - 2 * L.value * Math.sqrt(x)))))
const rows = computed(() => [
  { tex: 'L(1,\\chi)', value: L.value.toFixed(6) },
  { tex: `S(10^5)`, value: sums.value.S[X]!.toFixed(2) },
  { tex: `\\sum_{m\\le\\sqrt{10^5}}1/m \\ (\\text{squares only})`, value: squaresLowerBound(X).toFixed(3) },
  { tex: '\\max_{x\\le10^5}|S(x)-2\\sqrt x\\,L(1,\\chi)|', value: worst.value.toFixed(3), emphasis: 'good' as const },
  {
    tex: `S(10^5)-2c\\sqrt{10^5}`,
    value: (sums.value.S[X]! - 2 * c.value * Math.sqrt(X)).toFixed(2),
    emphasis: Math.abs(sums.value.S[X]! - 2 * c.value * Math.sqrt(X)) < 3 ? ('good' as const) : ('bad' as const),
  },
])
</script>

<template>
  <Figure>
    <div class="chips" style="margin-bottom: 0.6rem">
      <button v-for="(p, k) in PRESETS" :key="k" class="chip" :class="{ active: preset === k }" type="button" @click="preset = k">{{ p.name }}</button>
    </div>
    <div class="two">
      <Plot :x="{ min: 0, max: R_MAX + 1, label: 'n' }" :y="{ min: 0, max: 6, label: 'r(n)' }" :width="340" :height="300" label="The values r(n) = sum of chi(d) over the divisors d of n, for n up to 50; squares highlighted">
        <template #default="{ X: PX, Y: PY }">
          <line v-for="b in bars" :key="b.n" :x1="PX(b.n)" :x2="PX(b.n)" :y1="PY(0)" :y2="PY(b.r)" :stroke="b.square ? 'var(--c2)' : 'var(--c1)'" stroke-width="5" />
          <circle v-for="b in bars.filter((b) => b.square)" :key="'s' + b.n" :cx="PX(b.n)" :cy="PY(b.r)" r="3.5" fill="var(--c2)" />
        </template>
      </Plot>
      <Plot :x="{ min: 1, max: X, scale: 'log', label: 'x' }" :y="{ min: -8, max: 8 }" :width="340" :height="300" label="S(x) minus 2 c times the square root of x, against x on a logarithmic axis">
        <PlotFunction :f="(x: number) => squaresLowerBound(x) - 2 * c * Math.sqrt(x)" :from="1" color="var(--c3)" :width="1.2" />
        <PlotRule :y="0" color="var(--ink-2)" />
        <PlotSeries :data="diff" mode="line" color="var(--c1)" :width="1.7" />
      </Plot>
    </div>
    <Readout :rows="rows" style="margin-top: 0.6rem" />
    <template #controls>
      <Slider v-model="c" label="c" :min="0" :max="1.3" :step="0.001" :digits="3" />
      <button class="chip" type="button" @click="c = Math.round(L * 1000) / 1000">c = L(1, χ)</button>
      <button class="chip" type="button" @click="c = 0">c = 0</button>
    </template>
    <template #caption>
      Left: r(n) = Σ<sub>d | n</sub> χ(d) for n ≤ 50. It is never negative, and it is at least 1 at the squares (red).
      Right, blue: S(x) − 2c√x, where S(x) = Σ<sub>n ≤ x</sub> r(n)/√n. With c = L(1, χ) it stays within about ±2 up to
      10⁵: the proof shows it is bounded. Move c: any other value sends the curve out of the window. Green: the
      contribution of the squares alone, Σ<sub>m ≤ √x</sub> 1/m, minus the same 2c√x. The blue curve is always above it,
      because r ≥ 0. Now set c = 0, the case L(1, χ) = 0. The blue curve is then S(x) itself, which would have to be bounded,
      yet it lies above the green one, which grows like ½ log x. That contradiction is the whole proof.
    </template>
  </Figure>
</template>
