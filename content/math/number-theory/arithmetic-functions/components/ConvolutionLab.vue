<script setup lang="ts">
/**
 * Dirichlet convolution of two arithmetic functions chosen from a catalogue, drawn as a stem plot of (f ∗ g)(n) for
 * n ≤ N, with the catalogue function it equals (if any) and the divisor-pair expansion at one chosen n.
 */
import { computed, ref, watch } from 'vue'
import { divisors } from '@/numerics/integers'
import { Figure, Plot, Readout, Slider } from '@/viz'
import { dirichletConvolve, divisorCount, divisorSigma, eulerPhi, identity, logTable, mangoldt, mobius, one, type Table, tablesEqual, unit } from '../model'

const M = 60
const catalogue: { id: string; label: string; tex: string; table: Table }[] = [
  { id: '1', label: '1', tex: '1', table: one(M) },
  { id: 'id', label: 'id', tex: '\\operatorname{id}', table: identity(M) },
  { id: 'eps', label: 'ε', tex: '\\varepsilon', table: unit(M) },
  { id: 'mu', label: 'μ', tex: '\\mu', table: mobius(M) },
  { id: 'phi', label: 'φ', tex: '\\varphi', table: eulerPhi(M) },
  { id: 'd', label: 'd', tex: 'd', table: divisorCount(M) },
  { id: 'sigma', label: 'σ', tex: '\\sigma', table: divisorSigma(M) },
  { id: 'Lambda', label: 'Λ', tex: '\\Lambda', table: mangoldt(M) },
  { id: 'log', label: 'log', tex: '\\log', table: logTable(M) },
]
const byId = (id: string) => catalogue.find((c) => c.id === id)!
const presets = [
  { f: 'mu', g: '1', name: 'μ ∗ 1' },
  { f: '1', g: '1', name: '1 ∗ 1' },
  { f: 'phi', g: '1', name: 'φ ∗ 1' },
  { f: 'mu', g: 'id', name: 'μ ∗ id' },
  { f: 'Lambda', g: '1', name: 'Λ ∗ 1' },
  { f: 'mu', g: 'log', name: 'μ ∗ log' },
]
const fId = ref('mu')
const gId = ref('1')
const N = ref(30)
const n = ref(12)
watch(N, (v) => {
  n.value = Math.min(n.value, v)
})
const h = computed(() => dirichletConvolve(byId(fId.value).table, byId(gId.value).table, M))
const match = computed(() => catalogue.filter((c) => tablesEqual(c.table, h.value)).map((c) => c.label))
const fmt = (v: number) => (Number.isInteger(v) ? String(v) : v.toFixed(3))
const stems = computed(() => Array.from({ length: N.value }, (_, i) => [i + 1, h.value[i + 1]!] as const))
const yRange = computed(() => {
  const vs = stems.value.map(([, y]) => y)
  const lo = Math.min(0, ...vs)
  const hi = Math.max(1, ...vs)
  const pad = 0.08 * (hi - lo)
  return { min: lo - pad, max: hi + pad }
})
const fL = computed(() => byId(fId.value).label)
const gL = computed(() => byId(gId.value).label)
const terms = computed(() => {
  const f = byId(fId.value).table
  const g = byId(gId.value).table
  return divisors(n.value).map((a) => ({ a, b: n.value / a, v: f[a]! * g[n.value / a]! }))
})
const expansion = computed(() =>
  terms.value
    .filter((t) => t.v !== 0)
    .map((t) => `${fL.value}(${t.a})${gL.value}(${t.b})`)
    .join(' + ') || '0',
)
const rows = computed(() => [
  { tex: `(${byId(fId.value).tex} * ${byId(gId.value).tex})(n)`, value: `n = ${n.value}: ${expansion.value} = ${fmt(h.value[n.value]!)}` },
  {
    tex: '\\text{equals (for } n \\le 60)',
    value: match.value.length ? match.value.join(', ') : 'no function in the list',
    emphasis: match.value.length ? ('good' as const) : undefined,
  },
])
</script>

<template>
  <Figure wide>
    <div class="chips" style="margin-bottom: 0.6rem">
      <button v-for="p in presets" :key="p.name" class="chip" :class="{ active: fId === p.f && gId === p.g }" type="button" @click="(fId = p.f), (gId = p.g)">{{ p.name }}</button>
    </div>
    <Plot :x="{ min: 0, max: N + 1, label: 'n', integer: true }" :y="{ ...yRange, label: '(f ∗ g)(n)' }" :height="300" :label="`Stem plot of the Dirichlet convolution ${fL} star ${gL} for n up to ${N}`">
      <template #default="{ X, Y }">
        <g v-for="[x, y] in stems" :key="x">
          <line :x1="X(x)" :x2="X(x)" :y1="Y(0)" :y2="Y(y)" :class="['stem', { sel: x === n }]" />
          <circle :cx="X(x)" :cy="Y(y)" :r="x === n ? 4.5 : 3" :class="['head', { sel: x === n }]" />
        </g>
      </template>
    </Plot>
    <Readout :rows="rows" style="margin-top: 0.6rem" />
    <template #controls>
      <label class="control">
        <span class="control-label">f</span>
        <select v-model="fId">
          <option v-for="c in catalogue" :key="c.id" :value="c.id">{{ c.label }}</option>
        </select>
      </label>
      <label class="control">
        <span class="control-label">g</span>
        <select v-model="gId">
          <option v-for="c in catalogue" :key="c.id" :value="c.id">{{ c.label }}</option>
        </select>
      </label>
      <Slider v-model="N" label="N" :min="10" :max="60" />
      <Slider v-model="n" label="n" :min="1" :max="N" />
    </template>
    <template #caption>
      The values (f ∗ g)(n) = Σ<sub>ab = n</sub> f(a)g(b) for n ≤ N, with the sum written out at the highlighted n. The
      presets are the identities of this module: μ ∗ 1 is ε, a single spike at n = 1 (Möbius); 1 ∗ 1 = d; φ ∗ 1 = id, the
      straight line (Gauss); μ ∗ id = φ; Λ ∗ 1 = log (unique factorisation); and μ ∗ log = Λ, which is nonzero only at prime
      powers. Then choose your own f and g: any two functions in the list commute, f ∗ g = g ∗ f.
    </template>
  </Figure>
</template>

<style scoped>
.stem {
  stroke: var(--c1);
  stroke-width: 1.6;
}
.head {
  fill: var(--c1);
}
.stem.sel {
  stroke: var(--c2);
  stroke-width: 2.2;
}
.head.sel {
  fill: var(--c2);
}
</style>
