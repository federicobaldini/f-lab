<script setup lang="ts">
/**
 * The sieve of Eratosthenes, one pass at a time. After the passes for p_1 < … < p_k, every number still
 * standing below p_{k+1}² is prime, so the sieve can stop at the first prime p with p² > N.
 */
import { computed, ref, watch } from 'vue'
import { Figure, Readout, Slider } from '@/viz'
import { sieveState } from '../model'

const N = ref(120)
const passes = ref(0)
watch(N, () => (passes.value = Math.min(passes.value, sieveState(N.value, 99).totalPasses)))

const state = computed(() => sieveState(N.value, passes.value))
const current = computed(() => state.value.done.at(-1) ?? 0)
const certified = computed(() => state.value.cells.filter((c) => c.status === 'prime').length)

const rows = computed(() => {
  const s = state.value
  return [
    { tex: '\\text{passes made}', value: s.done.length ? s.done.join(', ') : 'none' },
    { tex: 'p = \\text{next prime},\\ p^2', value: `${s.next}, ${s.next * s.next}` },
    { tex: '\\text{certified primes (below } p^2)', value: String(certified.value) },
    {
      tex: 'p^2 > N\\,?',
      value: s.finished ? `yes: done, π(${N.value}) = ${certified.value}` : `no: ${s.next * s.next} ≤ ${N.value}, sieve with ${s.next}`,
      emphasis: s.finished ? ('good' as const) : undefined,
    },
  ]
})
</script>

<template>
  <Figure wide>
    <div class="sieve" role="img" :aria-label="`Sieve of Eratosthenes up to ${N} after ${state.done.length} passes`">
      <span
        v-for="c in state.cells"
        :key="c.n"
        class="cell"
        :class="[c.status, { current: c.by === current && current > 0 }]"
        :title="c.by ? `${c.n} = ${c.by} · ${c.n / c.by}` : undefined"
      >
        {{ c.n }}
      </span>
    </div>
    <div class="legend">
      <span><span class="cell prime">p</span> certified prime</span>
      <span><span class="cell open">n</span> not yet decided</span>
      <span><span class="cell crossed current">n</span> crossed out in the last pass</span>
      <span><span class="cell crossed">n</span> crossed out earlier</span>
    </div>
    <Readout :rows="rows" style="margin-top: 0.8rem" />
    <template #controls>
      <Slider v-model="N" label="N" :min="20" :max="400" :step="10" />
      <button class="chip" type="button" :disabled="state.finished" @click="passes++">next pass</button>
      <button class="chip" type="button" :disabled="state.finished" @click="passes = state.totalPasses">all passes</button>
      <button class="chip" type="button" :disabled="passes === 0" @click="passes = 0">reset</button>
    </template>
    <template #caption>
      Press “next pass”. Each pass crosses out the multiples of one prime, and the numbers still standing below p²
      turn green: they are certified prime before the sieve ever reaches them. The sieve stops at the first prime with
      p² > N. For N = 400 that is 23, after only eight passes (2, 3, …, 19). Hover a crossed-out number to see its
      smallest prime factor.
    </template>
  </Figure>
</template>

<style scoped>
.sieve {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(2.2rem, 1fr));
  gap: 2px;
  font-family: var(--font-mono);
  font-size: 0.78rem;
}
.cell {
  display: inline-block;
  text-align: center;
  padding: 0.18rem 0;
  min-width: 1.8rem;
  border-radius: 3px;
  border: 1px solid var(--line);
  background: var(--surface);
  color: var(--ink);
}
.cell.unit {
  color: var(--muted);
}
.cell.prime {
  background: var(--good);
  border-color: var(--good);
  color: var(--bg);
  font-weight: 600;
}
.cell.crossed {
  color: var(--muted);
  text-decoration: line-through;
  background: var(--surface-2);
}
.cell.crossed.current {
  border-color: var(--c2);
  color: var(--c2);
}
.legend {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 1rem;
  margin-top: 0.6rem;
  font-size: 0.8rem;
  color: var(--muted);
}
.legend .cell {
  min-width: 1.4rem;
  margin-right: 0.25rem;
}
</style>
