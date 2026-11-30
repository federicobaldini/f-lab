<script setup lang="ts">
/**
 * Eisenstein's proof of quadratic reciprocity. The lattice points of the rectangle 0 < x < p/2, 0 < y < q/2 split
 * along the diagonal y = qx/p: the points below, counted by columns, give Σ⌊kq/p⌋ and hence (q/p); the points
 * above, counted by rows, give Σ⌊kp/q⌋ and hence (p/q); together they are all (p−1)/2·(q−1)/2 points.
 */
import { computed, ref } from 'vue'
import { Figure, Plane, PlanePath, Readout, vec2 } from '@/viz'
import { eulerCriterion, reciprocityLattice } from '../model'

const primes = [3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43]
const p = ref(11)
const q = ref(7)
const same = computed(() => p.value === q.value)
const L = computed(() => (same.value ? { below: [], above: [], onDiagonal: 0 } : reciprocityLattice(p.value, q.value)))
const w = computed(() => p.value / 2)
const h = computed(() => q.value / 2)
const view = computed(() => ({ xMin: -0.6, xMax: w.value + 0.6, yMin: -0.6, yMax: h.value + 0.6 }))
// Keep the longer side at 440 SVG units.
const width = computed(() => 440 * Math.min(1, (w.value + 1.2) / (h.value + 1.2)))
const ticks = computed(() => (Math.max(p.value, q.value) > 30 ? 5 : Math.max(p.value, q.value) > 14 ? 2 : 1))
const rect = computed(() => [vec2(0, 0), vec2(w.value, 0), vec2(w.value, h.value), vec2(0, h.value)])
const diag = computed(() => [vec2(0, 0), vec2(w.value, h.value)])
const r = computed(() => (Math.max(p.value, q.value) > 30 ? 2.6 : 4))
const sign = (k: number) => (k % 2 === 0 ? 1 : -1)
const fmtSign = (s: number) => (s === 1 ? '+1' : '−1')
const rows = computed(() => {
  if (same.value) return [{ tex: 'p = q', value: 'choose two different primes', emphasis: 'bad' as const }]
  const a = L.value.below.length
  const b = L.value.above.length
  const hp = (p.value - 1) / 2
  const hq = (q.value - 1) / 2
  const qp = eulerCriterion(q.value, p.value)
  const pq = eulerCriterion(p.value, q.value)
  const ok = (x: boolean) => (x ? ('good' as const) : ('bad' as const))
  return [
    { tex: `\\text{below} = \\textstyle\\sum_{k\\le ${hp}}\\lfloor kq/p\\rfloor`, value: `${a}, so (−1)^${a} = ${fmtSign(sign(a))}` },
    { tex: `(q/p) = q^{(p-1)/2} \\bmod p`, value: fmtSign(qp), emphasis: ok(qp === sign(a)) },
    { tex: `\\text{above} = \\textstyle\\sum_{k\\le ${hq}}\\lfloor kp/q\\rfloor`, value: `${b}, so (−1)^${b} = ${fmtSign(sign(b))}` },
    { tex: `(p/q) = p^{(q-1)/2} \\bmod q`, value: fmtSign(pq), emphasis: ok(pq === sign(b)) },
    { tex: '\\text{below} + \\text{above}', value: `${a + b} = ${hp} · ${hq}`, emphasis: ok(a + b === hp * hq) },
    { tex: '(p/q)(q/p)', value: `${fmtSign(pq * qp)} = (−1)^${hp * hq}`, emphasis: ok(pq * qp === sign(hp * hq)) },
  ]
})
</script>

<template>
  <Figure>
    <div class="pick">
      <span class="muted">p</span>
      <div class="chips">
        <button v-for="x in primes" :key="'p' + x" class="chip" :class="{ active: p === x }" type="button" @click="p = x">{{ x }}</button>
      </div>
      <span class="muted">q</span>
      <div class="chips">
        <button v-for="x in primes" :key="'q' + x" class="chip" :class="{ active: q === x }" type="button" @click="q = x">{{ x }}</button>
      </div>
    </div>
    <div class="stage">
      <Plane :view="view" :width="width" :grid="false" :ticks="ticks" :label="`Lattice points in the rectangle with sides ${p}/2 and ${q}/2, ${L.below.length} below the diagonal and ${L.above.length} above`">
        <template #default="{ X, Y }">
          <PlanePath :points="rect" closed style="stroke: var(--ink-2); stroke-width: 1.2; fill: var(--c3); fill-opacity: 0.06" />
          <PlanePath :points="diag" style="stroke: var(--ink); stroke-width: 1.4" />
          <circle v-for="([x, y], k) in L.below" :key="'b' + k" :cx="X(x)" :cy="Y(y)" :r="r" class="below" />
          <circle v-for="([x, y], k) in L.above" :key="'a' + k" :cx="X(x)" :cy="Y(y)" :r="r" class="above" />
        </template>
      </Plane>
    </div>
    <Readout :rows="rows" style="margin-top: 0.6rem" />
    <template #caption>
      The rectangle 0 &lt; x &lt; p/2, 0 &lt; y &lt; q/2 and its diagonal y = qx/p. No lattice point lies on the
      diagonal. Column x = k holds ⌊kq/p⌋ blue points under it, so the blue points number Eisenstein's sum for (q/p).
      Row y = k holds ⌊kp/q⌋ orange points to the left of it, which is the sum for (p/q). The two colours together fill the
      rectangle's (p − 1)/2 · (q − 1)/2 points. Swapping p and q reflects the picture and swaps the colours. Try p = 13 and
      q = 17, both ≡ 1 (mod 4): the total is even and the symbols agree. With p = 7 and q = 11, both ≡ 3 (mod 4), the
      total is odd and the symbols differ.
    </template>
  </Figure>
</template>

<style scoped>
.pick {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.4rem 0.8rem;
  align-items: center;
  margin-bottom: 0.6rem;
}
.stage {
  display: flex;
  justify-content: center;
}
.stage :deep(svg) {
  max-height: 460px;
}
.below {
  fill: var(--c1);
}
.above {
  fill: var(--c4);
}
</style>
