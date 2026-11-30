<script setup lang="ts">
/**
 * The character table modulo q (each value χ(a) drawn as a unit arrow at angle 2πk/N) and, for the selected
 * character, the walk of partial sums Σ_{n ≤ N} χ(n) in the complex plane. The walk closes after every period
 * exactly when χ is non-principal: that is orthogonality, and it is what makes L(s, χ) converge for s > 0.
 */
import { computed, ref, watch } from 'vue'
import { abs } from '@/numerics/complex'
import { Figure, Plane, PlanePath, Readout } from '@/viz'
import { characterGroup, characterWalk, chiValue, isPrincipal, isReal, lAtOne } from '../model'

const MODULI = [3, 4, 5, 7, 8, 12, 15]
const q = ref(5)
const sel = ref(1)
const G = computed(() => characterGroup(q.value))
watch(q, () => (sel.value = Math.min(1, G.value.size - 1)))
const chi = computed(() => G.value.characters[sel.value]!)

// ---------------------------------------------------------------- the table
const CELL = 30
const LABEL = 34
const tableWidth = computed(() => LABEL + CELL * G.value.size)
const tableHeight = computed(() => CELL * (G.value.size + 1))
const arrowEnd = (k: number, N: number) => {
  const a = (2 * Math.PI * k) / N
  return { x: 10 * Math.cos(a), y: -10 * Math.sin(a) }
}

// ---------------------------------------------------------------- the walk
const PERIODS = 2
const walk = computed(() => characterWalk(chi.value, PERIODS * q.value))
const view = computed(() => {
  const re = walk.value.map((z) => z.re)
  const im = walk.value.map((z) => z.im)
  let [x0, x1, y0, y1] = [Math.min(...re) - 1, Math.max(...re) + 1, Math.min(...im) - 1, Math.max(...im) + 1]
  // keep the aspect ratio between 1:1 and 2:1 (wide), centred on the walk
  const w = x1 - x0
  const h = y1 - y0
  if (h < w / 2) [y0, y1] = [(y0 + y1) / 2 - w / 4, (y0 + y1) / 2 + w / 4]
  if (w < h) [x0, x1] = [(x0 + x1) / 2 - h / 2, (x0 + x1) / 2 + h / 2]
  return { xMin: x0, xMax: x1, yMin: y0, yMax: y1 }
})
const tickStep = computed(() => Math.max(1, Math.ceil((view.value.xMax - view.value.xMin) / 8)))
const periodEnds = computed(() => Array.from({ length: PERIODS }, (_, k) => walk.value[(k + 1) * q.value]!))

const fmt = (x: number) => (Math.abs(x) < 5e-13 ? '0' : x.toFixed(4))
const fmtC = (z: { re: number; im: number }) => {
  if (Math.abs(z.im) < 5e-13) return fmt(z.re)
  if (Math.abs(z.re) < 5e-13) return `${z.im < 0 ? '−' : ''}${Math.abs(z.im).toFixed(4)}i`
  return `${fmt(z.re)} ${z.im < 0 ? '−' : '+'} ${Math.abs(z.im).toFixed(4)}i`
}
const rows = computed(() => {
  const c = chi.value
  const principal = isPrincipal(c)
  const period = walk.value[q.value]!
  const maxPartial = Math.max(...walk.value.map(abs))
  return [
    { tex: '\\text{order of } \\chi', value: `${c.order}${isReal(c) ? ' (real character)' : ''}` },
    { tex: '\\sum_{a \\bmod q}\\chi(a)', value: fmtC(period), emphasis: principal ? undefined : ('good' as const) },
    {
      tex: '\\max_N \\big|\\sum_{n\\le N}\\chi(n)\\big|',
      value: principal ? `${maxPartial.toFixed(3)} (grows with N)` : `${maxPartial.toFixed(3)} ≤ φ(q)/2 = ${G.value.size / 2}`,
      emphasis: principal ? ('bad' as const) : ('good' as const),
    },
    { tex: 'L(1,\\chi)', value: principal ? 'pole (χ = χ₀)' : fmtC(lAtOne(c)) },
  ]
})
</script>

<template>
  <Figure>
    <div class="chips" style="margin-bottom: 0.6rem">
      <button v-for="m in MODULI" :key="m" class="chip" :class="{ active: q === m }" type="button" @click="q = m">q = {{ m }}</button>
    </div>
    <div class="two">
      <svg class="table" :viewBox="`0 0 ${tableWidth} ${tableHeight}`" :style="{ maxWidth: `${Math.round(tableWidth * 1.5)}px` }" role="img" :aria-label="`Character table modulo ${q}: ${G.size} characters, values drawn as arrows`">
        <text v-for="(a, j) in G.units" :key="'h' + a" :x="LABEL + CELL * j + CELL / 2" :y="CELL / 2 + 5" text-anchor="middle" class="head">{{ a }}</text>
        <g
          v-for="(c, i) in G.characters"
          :key="'r' + i"
          class="row"
          :class="{ active: i === sel }"
          role="button"
          tabindex="0"
          :aria-label="`Select character ${i}`"
          :transform="`translate(0 ${CELL * (i + 1)})`"
          @click="sel = i"
          @keydown.enter.prevent="sel = i"
          @keydown.space.prevent="sel = i"
        >
          <rect :x="0" :y="0" :width="tableWidth" :height="CELL" rx="4" class="row-bg" />
          <text :x="6" :y="CELL / 2 + 5" class="label">χ<tspan baseline-shift="sub" font-size="0.7em">{{ i }}</tspan></text>
          <g v-for="(a, j) in G.units" :key="a" :transform="`translate(${LABEL + CELL * j + CELL / 2} ${CELL / 2})`">
            <circle r="11" class="unit" />
            <line x1="0" y1="0" :x2="arrowEnd(c.turns[a]!, c.N).x" :y2="arrowEnd(c.turns[a]!, c.N).y" class="hand" :class="{ real: isReal(c) }" />
            <circle :cx="arrowEnd(c.turns[a]!, c.N).x" :cy="arrowEnd(c.turns[a]!, c.N).y" r="2.2" class="tip" :class="{ real: isReal(c) }" />
          </g>
        </g>
      </svg>
      <Plane :view="view" :width="300" :ticks="tickStep" :grid="tickStep" imag-unit="i" :label="`Partial sums of character ${sel} modulo ${q} over two periods`">
        <template #default="{ X, Y }">
          <PlanePath :points="walk" stroke="var(--c1)" stroke-width="2" fill="none" />
          <circle v-for="(z, n) in walk" :key="n" :cx="X(z.re)" :cy="Y(z.im)" :r="n === 0 ? 4.5 : 2.6" :fill="n === 0 ? 'var(--ink)' : 'var(--c1)'" />
          <circle v-for="(z, k) in periodEnds" :key="'p' + k" :cx="X(z.re)" :cy="Y(z.im)" r="7" fill="none" stroke="var(--c2)" stroke-width="1.8" />
        </template>
      </Plane>
    </div>
    <Readout :rows="rows" style="margin-top: 0.6rem" />
    <p class="muted small">
      Generators of (ℤ/{{ q }}ℤ)ˣ: <span v-for="(x, i) in G.generators" :key="x.g">{{ i ? ', ' : '' }}{{ x.g }} (order {{ x.m }}, χ({{ x.g }}) = {{ fmtC(chiValue(chi, x.g)) }})</span>
    </p>
    <template #caption>
      Left: the character table modulo q. Each row is a character χ and each column a unit a; the arrow points to
      χ(a) on the unit circle (straight right is 1). Real characters are drawn in red. Click a row (or focus it and press
      Enter). Right: the walk 0, χ(1), χ(1) + χ(2), … over two periods; the red rings mark the ends of the periods. For the
      principal character χ₀ (first row) the walk runs off along the real axis, φ(q) per period. For every other row it
      returns to 0 after each period and never leaves the disc of radius φ(q)/2. Compare two rows: their arrows, multiplied
      column by column with one conjugated, cancel in the same way.
    </template>
  </Figure>
</template>

<style scoped>
.table {
  width: 100%;
  height: auto;
  max-height: 340px;
  font-size: 13px;
}
.head {
  fill: var(--muted);
}
.label {
  fill: var(--ink);
}
.row {
  cursor: pointer;
  outline: none;
}
.row-bg {
  fill: transparent;
}
.row.active .row-bg,
.row:focus-visible .row-bg {
  fill: var(--surface-2);
  stroke: var(--line-strong);
}
.unit {
  fill: none;
  stroke: var(--line);
}
.hand {
  stroke: var(--c1);
  stroke-width: 1.8;
  stroke-linecap: round;
}
.tip {
  fill: var(--c1);
}
.hand.real {
  stroke: var(--c2);
}
.tip.real {
  fill: var(--c2);
}
.small {
  font-size: 0.8rem;
  margin: 0.3rem 0 0;
}
</style>
