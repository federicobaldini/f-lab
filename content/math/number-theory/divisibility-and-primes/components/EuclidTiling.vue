<script setup lang="ts">
/**
 * The Euclidean algorithm as a square tiling of the a × b rectangle: step k cuts off q_k squares of the
 * current shorter side. The last squares have side gcd(a, b), and the gcd grid fits every square exactly.
 */
import { computed, ref } from 'vue'
import { Figure, Plane, PlanePath, Readout, Slider, Tex, vec2 } from '@/viz'
import { euclidSteps, extendedGcd, squareTiling } from '../model'

const a = ref(168)
const b = ref(64)
const showGrid = ref(false)

const presets = [
  { a: 168, b: 64, label: '168 × 64' },
  { a: 233, b: 144, label: '233 × 144 (Fibonacci)' },
  { a: 17, b: 5, label: '17 × 5 (coprime)' },
  { a: 120, b: 30, label: '120 × 30 (b | a)' },
]

const colors = ['var(--c1)', 'var(--c2)', 'var(--c3)', 'var(--c4)', 'var(--c5)']
const color = (step: number) => colors[step % colors.length]!

const big = computed(() => Math.max(a.value, b.value))
const small = computed(() => Math.min(a.value, b.value))
const steps = computed(() => euclidSteps(big.value, small.value))
const tiles = computed(() => squareTiling(a.value, b.value))
const bez = computed(() => extendedGcd(a.value, b.value))
const d = computed(() => bez.value.d)

const M = computed(() => big.value)
// Fit the rectangle, but never flatter than 2 : 5, so that thin rectangles stay visible.
const view = computed(() => {
  const pad = 0.03 * M.value
  const w = Math.max(a.value, 0.4 * b.value)
  const h = Math.max(b.value, 0.4 * a.value)
  return { xMin: -pad, xMax: w + pad, yMin: -pad, yMax: h + pad }
})
const rect = (x: number, y: number, w: number, h: number) => [vec2(x, y), vec2(x + w, y), vec2(x + w, y + h), vec2(x, y + h)]

// Lines of the d-grid inside the rectangle (capped so that a gcd of 1 on a large rectangle stays cheap).
const gridLines = computed(() => {
  if (!showGrid.value || (a.value / d.value) * (b.value / d.value) > 40000) return []
  const lines: ReturnType<typeof vec2>[][] = []
  for (let x = d.value; x < a.value; x += d.value) lines.push([vec2(x, 0), vec2(x, b.value)])
  for (let y = d.value; y < b.value; y += d.value) lines.push([vec2(0, y), vec2(a.value, y)])
  return lines
})

const rows = computed(() => [
  { tex: '\\text{division steps } n', value: String(steps.value.length) },
  { tex: '\\textstyle\\sum q_k = \\text{number of squares}', value: String(tiles.value.length) },
  { tex: '\\gcd(a,b) = \\text{side of the smallest squares}', value: String(d.value), emphasis: 'good' as const },
  { tex: 'a x + b y = \\gcd(a,b)', value: `${a.value}·(${bez.value.x}) + ${b.value}·(${bez.value.y}) = ${a.value * bez.value.x + b.value * bez.value.y}` },
])
</script>

<template>
  <Figure wide>
    <div class="chips" style="margin-bottom: 0.7rem">
      <button
        v-for="p in presets"
        :key="p.label"
        class="chip"
        :class="{ active: a === p.a && b === p.b }"
        type="button"
        @click="(a = p.a), (b = p.b)"
      >
        {{ p.label }}
      </button>
    </div>
    <div class="two">
      <div>
        <p class="pane-title">the a × b rectangle cut into squares; colour = division step</p>
        <Plane :view="view" :grid="false" :ticks="false" :axes="false" label="Square tiling of the a by b rectangle">
          <template #default="{ X, Y, scale }">
            <PlanePath
              v-for="(t, k) in tiles"
              :key="k"
              :points="rect(t.x, t.y, t.size, t.size)"
              closed
              :style="{ stroke: color(t.step), fill: color(t.step), fillOpacity: 0.22, strokeWidth: 1.4 }"
            />
            <PlanePath v-for="(l, k) in gridLines" :key="'g' + k" :points="l" style="stroke: var(--ink); stroke-width: 0.6; stroke-dasharray: 2 2; opacity: 0.55" />
            <PlanePath :points="rect(0, 0, a, b)" closed style="stroke: var(--ink); stroke-width: 1.8; fill: none" />
            <template v-for="(t, k) in tiles" :key="'t' + k">
              <text
                v-if="t.size * scale > 26"
                class="side"
                :x="X(t.x + t.size / 2)"
                :y="Y(t.y + t.size / 2) + 4"
                text-anchor="middle"
              >
                {{ t.size }}
              </text>
            </template>
          </template>
        </Plane>
      </div>
      <div>
        <p class="pane-title">the division steps a = q·b + r (same colours)</p>
        <ol class="steps">
          <li v-for="(s, k) in steps" :key="k" :style="{ borderColor: color(k) }">
            <Tex :tex="`${s.a} = ${s.q}\\cdot ${s.b} + ${s.r}`" />
          </li>
        </ol>
        <Readout :rows="rows" />
      </div>
    </div>
    <template #controls>
      <Slider v-model="a" label="a" :min="1" :max="233" />
      <Slider v-model="b" label="b" :min="1" :max="233" />
      <label class="control"><input v-model="showGrid" type="checkbox" /> <span>gcd grid</span></label>
    </template>
    <template #caption>
      Each division step cuts off as many squares of the shorter side as fit, q of them. What is left is a
      rectangle with sides b and r, so the algorithm repeats on it. The squares cut off in the last step have side
      gcd(a, b). Switch on the gcd grid: it fits every square exactly, because every remainder is a multiple
      of gcd(a, b). The Fibonacci preset has every quotient equal to 1 except the last, which is the slowest case.
    </template>
  </Figure>
</template>

<style scoped>
.pane-title {
  margin: 0 0 0.4rem;
  font-size: 0.8rem;
  color: var(--muted);
}
.side {
  font-family: var(--font-ui);
  font-size: 11px;
  fill: var(--ink);
  pointer-events: none;
}
.steps {
  margin: 0 0 0.8rem;
  padding: 0;
  list-style: none;
  font-size: 0.9rem;
}
.steps li {
  border-left: 4px solid;
  padding: 0.1rem 0 0.1rem 0.6rem;
  margin-bottom: 0.25rem;
}
</style>
