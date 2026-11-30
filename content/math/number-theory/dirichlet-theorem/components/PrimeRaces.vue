<script setup lang="ts">
/**
 * Primes in the residue classes modulo q up to 10⁷: the share π(x; q, a)/π(x) of each class against x on a log axis,
 * converging to 1/φ(q) for the classes coprime to q, and, as a second view, the race π(x; 4, 3) − π(x; 4, 1) with its
 * persistent but not permanent lead (Chebyshev's bias).
 */
import { computed, ref } from 'vue'
import { gcd } from '@/numerics/integers'
import { countUpTo } from '@/numerics/primes'
import { Figure, Plot, PlotRule, PlotSeries, Readout } from '@/viz'
import { classCounter, logSpaced, phi, primesByClass, raceLeadChanges, raceSeries, sievedPrimes } from '../model'

const XMAX = 10_000_000
const primes = sievedPrimes(XMAX)
const xs = logSpaced(10, XMAX, 400)
const piAll = (x: number) => countUpTo(primes, x)

const MODULI = [3, 4, 5, 8, 10, 12]
const mode = ref<'shares' | 'race4' | 'race3'>('shares')
const q = ref(10)
const palette = ['var(--c1)', 'var(--c2)', 'var(--c3)', 'var(--c5)', 'var(--c4)']

const byClass = computed(() => primesByClass(primes, q.value))
const classes = computed(() => {
  let k = 0
  return Array.from({ length: q.value }, (_, a) => a).map((a) => {
    const unit = gcd(a, q.value) === 1
    const count = classCounter(byClass.value, a)
    return {
      a,
      unit,
      color: unit ? palette[k++ % palette.length]! : 'var(--muted)',
      count,
      data: xs.map((x) => [x, count(x) / piAll(x)] as const),
    }
  })
})
const share = computed(() => 1 / phi(q.value))
const visible = computed(() => classes.value.filter((c) => c.unit || c.count(XMAX) > 0))

const DECADES = [3, 4, 5, 6, 7]
const k = ref(7)
const X = computed(() => 10 ** k.value)
const fmt = (v: number) => v.toLocaleString('en')
const shareRows = computed(() => {
  const total = piAll(X.value)
  return [
    { tex: `\\pi(10^{${k.value}})`, value: fmt(total) },
    { tex: `\\pi(10^{${k.value}})/\\varphi(${q.value})`, value: (total / phi(q.value)).toFixed(1) },
    ...visible.value.map((c) => ({
      tex: `\\pi(10^{${k.value}};${q.value},${c.a})`,
      value: `${fmt(c.count(X.value))}${c.unit ? ` (share ${(c.count(X.value) / total).toFixed(4)})` : ' (gcd > 1)'}`,
      emphasis: c.unit ? undefined : ('bad' as const),
    })),
  ]
})

// ---------------------------------------------------------------- the races
const race = computed(() => (mode.value === 'race4' ? { q: 4, a: 1, b: 3 } : { q: 3, a: 1, b: 2 }))
const raceData = computed(() => raceSeries(primes, race.value.q, race.value.a, race.value.b, XMAX))
const changes = computed(() => raceLeadChanges(primes, race.value.q, race.value.a, race.value.b))
const raceY = computed(() => {
  const ys = raceData.value.map(([, y]) => y)
  return { min: Math.min(-20, Math.min(...ys) - 10), max: Math.max(...ys) + 10 }
})
const raceRows = computed(() => {
  const { q: m, a, b } = race.value
  const cls = primesByClass(primes, m)
  return [
    { tex: `\\pi(10^7;${m},${b})-\\pi(10^7;${m},${a})`, value: fmt(classCounter(cls, b)(XMAX) - classCounter(cls, a)(XMAX)) },
    { tex: `\\text{first } x \\text{ where class } ${a} \\text{ leads}`, value: changes.value.length ? fmt(changes.value[0]!) : 'none up to 10⁷' },
    { tex: `\\text{times class } ${a} \\text{ takes the lead}`, value: String(changes.value.length) },
  ]
})
</script>

<template>
  <Figure>
    <div class="chips" style="margin-bottom: 0.6rem">
      <button class="chip" :class="{ active: mode === 'shares' }" type="button" @click="mode = 'shares'">Shares of the classes</button>
      <button class="chip" :class="{ active: mode === 'race4' }" type="button" @click="mode = 'race4'">Race mod 4</button>
      <button class="chip" :class="{ active: mode === 'race3' }" type="button" @click="mode = 'race3'">Race mod 3</button>
    </div>
    <template v-if="mode === 'shares'">
      <Plot :x="{ min: 10, max: XMAX, scale: 'log', label: 'x' }" :y="{ min: 0, max: Math.min(1, 2.4 * share) }" :height="320" :label="`Share of the primes up to x in each residue class modulo ${q}`">
        <PlotRule :y="share" color="var(--ink-2)" :label="`1/φ(${q})`" />
        <PlotRule :x="X" color="var(--muted)" />
        <PlotSeries v-for="c in visible" :key="c.a" :data="c.data" mode="line" :color="c.color" :width="c.unit ? 1.7 : 1.2" />
      </Plot>
      <p class="legend muted">
        <span v-for="c in visible" :key="c.a" class="item"><span class="key" :style="{ background: c.color }" /> a = {{ c.a }}</span>
      </p>
      <Readout :rows="shareRows" />
    </template>
    <template v-else>
      <Plot :x="{ min: 10, max: XMAX, scale: 'log', label: 'x' }" :y="raceY" :height="320" :label="`Prime race modulo ${race.q}: class ${race.b} minus class ${race.a}`">
        <PlotSeries :data="raceData" mode="line" color="var(--c1)" :width="1.4" />
        <PlotRule v-for="x in changes.slice(0, 1)" :key="x" :x="x" color="var(--c2)" :label="fmt(x)" />
      </Plot>
      <Readout :rows="raceRows" />
    </template>
    <template #controls>
      <div v-if="mode === 'shares'" class="chips">
        <button v-for="m in MODULI" :key="m" class="chip" :class="{ active: q === m }" type="button" @click="q = m">q = {{ m }}</button>
        <button v-for="d in DECADES" :key="'d' + d" class="chip" :class="{ active: k === d }" type="button" @click="k = d">x = 10<sup>{{ d }}</sup></button>
      </div>
    </template>
    <template #caption>
      <b>Shares:</b> for each residue class a mod q, the fraction π(x; q, a)/π(x) of the primes up to x that lie in it. The
      classes coprime to q (coloured) all approach 1/φ(q), the equal share of Dirichlet’s theorem in its quantitative form.
      The other classes (grey) hold at most one prime, a prime dividing q, so their share falls to 0. Choose q and read the
      counts at x = 10³, …, 10⁷. <b>Race mod 4:</b> the difference π(x; 4, 3) − π(x; 4, 1). It is almost always positive:
      the class 3 leads. The class 1 first takes the lead at the prime 26861 (red line), and up to 10⁷ it takes the
      lead only 24 times (readout). <b>Race mod 3:</b> the class 2 leads at every x up to 10⁷. Primes from a sieve up to 10⁷,
      computed in your browser.
    </template>
  </Figure>
</template>

<style scoped>
.legend {
  font-size: 0.8rem;
  margin: 0.2rem 0 0.6rem;
}
.item {
  margin-right: 0.8rem;
  white-space: nowrap;
}
.key {
  display: inline-block;
  width: 0.7rem;
  height: 0.7rem;
  border-radius: 50%;
  vertical-align: -0.05rem;
}
</style>
