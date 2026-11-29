<script setup lang="ts">
/**
 * Draw a closed polygon γ (drag its vertices), place singular terms c(z − a)^(−m), and compare the
 * numerically computed ∮_γ f dz with 2πi Σ n(γ, a)·c over the simple poles.
 * The right panel shows the running integral t ↦ ∫_{γ|[0,t]} f dz.
 */
import { computed, ref } from 'vue'
import { abs, add, c, type C, format, scale, sub } from '@/numerics/complex'
import { distanceToPolygon, integrateClosedPolygon, windingNumberPolygon } from '@/numerics/quadrature'
import { Figure, Plane, PlaneArrow, PlanePath, PlanePoint, Readout, square, Tex } from '@/viz'
import { type EntirePart, entireParts, figureEight, makeIntegrand, predictedIntegral, type Singularity, starPolygon } from '../model'

const vertices = ref<C[]>(starPolygon(6, 1, 1.9, c(0.1, 0)))
const sings = ref<Singularity[]>([
  { a: c(0.4, 0.5), coeff: c(1, 0), order: 1 },
  { a: c(-0.9, -0.5), coeff: c(0, 1), order: 1 },
  { a: c(2.3, -1.6), coeff: c(1, 0), order: 1 },
  { a: c(0.6, -0.8), coeff: c(1, 0), order: 2 },
])
const entire = ref<EntirePart>('exp')
const colors = ['var(--c2)', 'var(--c5)', 'var(--c4)', 'var(--c3)', 'var(--c1)']

const f = computed(() => makeIntegrand(entire.value, sings.value))
const integral = computed(() => integrateClosedPolygon(f.value, vertices.value, { subdivisions: 64, order: 10 }))
const predicted = computed(() => predictedIntegral(vertices.value, sings.value))
const windings = computed(() => sings.value.map((s) => windingNumberPolygon(vertices.value, s.a)))
const minDistance = computed(() => Math.min(...sings.value.map((s) => distanceToPolygon(vertices.value, s.a))))
const onPath = computed(() => minDistance.value < 0.03)

const edgeArrows = computed(() =>
  vertices.value.map((a, k) => {
    const b = vertices.value[(k + 1) % vertices.value.length]!
    const mid = scale(add(a, b), 0.5)
    const dir = sub(b, a)
    const u = scale(dir, 0.08 / Math.max(abs(dir), 1e-9))
    return { from: sub(mid, u), to: add(mid, u) }
  }),
)

/** Compact TeX for a coefficient: 1, −2, i, −0.5i, (1 − 2i). */
function coeffTex(z: C): string {
  const n = (x: number) => String(Number(x.toFixed(3)))
  if (z.im === 0) return n(z.re)
  const im = z.im === 1 ? 'i' : z.im === -1 ? '-i' : `${n(z.im)}i`
  if (z.re === 0) return im
  return `(${n(z.re)} ${z.im < 0 ? '-' : '+'} ${z.im === 1 || z.im === -1 ? 'i' : `${n(Math.abs(z.im))}i`})`
}

const formula = computed(() => {
  const g = entireParts[entire.value].tex
  const terms = sings.value.map((s, k) => {
    return `\\frac{${coeffTex(s.coeff)}}{(z - a_{${k + 1}})${s.order > 1 ? `^{${s.order}}` : ''}}`
  })
  return `f(z) = ${[g, ...terms].filter(Boolean).join(' + ')}`
})

const traceView = computed(() => {
  const pts = [...integral.value.trace, predicted.value, c()]
  let x0 = Infinity
  let x1 = -Infinity
  let y0 = Infinity
  let y1 = -Infinity
  for (const p of pts) {
    if (!Number.isFinite(p.re) || !Number.isFinite(p.im)) continue
    x0 = Math.min(x0, p.re)
    x1 = Math.max(x1, p.re)
    y0 = Math.min(y0, p.im)
    y1 = Math.max(y1, p.im)
  }
  const r = Math.max(x1 - x0, y1 - y0, 1) * 0.6
  return square(r, (x0 + x1) / 2, (y0 + y1) / 2)
})
const niceStep = (span: number) => {
  const raw = span / 6
  const p = 10 ** Math.floor(Math.log10(raw))
  const m = raw / p
  return (m < 2 ? 1 : m < 5 ? 2 : 5) * p
}

const rows = computed(() => [
  { tex: '\\oint_\\gamma f\\,\\d z\\ \\text{(numerical)}', value: format(integral.value.value, 6) },
  { tex: '2\\pi i \\sum_{m_k = 1} n(\\gamma, a_k)\\, c_k', value: format(predicted.value, 6) },
  {
    tex: '|\\text{difference}|',
    value: onPath.value ? 'γ passes through a singularity' : abs(sub(integral.value.value, predicted.value)).toExponential(2),
    emphasis: onPath.value ? ('bad' as const) : abs(sub(integral.value.value, predicted.value)) < 1e-6 ? ('good' as const) : undefined,
  },
])

function setContour(kind: 'hexagon' | 'pentagram' | 'eight' | 'reverse') {
  if (kind === 'hexagon') vertices.value = starPolygon(6, 1, 1.9, c(0.1, 0))
  else if (kind === 'pentagram') vertices.value = starPolygon(5, 2, 2.2, c(0.1, 0))
  else if (kind === 'eight') vertices.value = figureEight()
  else vertices.value = [...vertices.value].reverse()
}
function addSingularity() {
  if (sings.value.length < 5) sings.value.push({ a: c(-1.8, 1.8), coeff: c(1, 0), order: 1 })
}
function setCoeff(k: number, part: 're' | 'im', e: Event) {
  const x = Number((e.target as HTMLInputElement).value)
  if (!Number.isFinite(x)) return
  const s = sings.value[k]!
  s.coeff = part === 're' ? c(x, s.coeff.im) : c(s.coeff.re, x)
}
const setVertex = (k: number, z: C) => (vertices.value = vertices.value.map((v, j) => (j === k ? z : v)))
</script>

<template>
  <Figure wide>
    <p class="formula"><Tex :tex="formula" /></p>
    <div class="two">
      <div>
        <p class="pane-title">the contour γ (drag vertices) and the singularities a<sub>k</sub> (drag)</p>
        <Plane :view="square(3)" :grid="1" label="Contour and singularities">
          <PlanePath :points="vertices" closed style="fill: var(--c1); fill-opacity: 0.1; fill-rule: nonzero; stroke: var(--c1); stroke-width: 2" />
          <PlaneArrow v-for="(e, k) in edgeArrows" :key="'e' + k" :from="e.from" :to="e.to" color="var(--c1)" :width="2" :head="10" />
          <PlanePoint v-for="(v, k) in vertices" :key="'v' + k" :model-value="v" :radius="5" color="var(--c1)" :aria-label="`vertex ${k + 1}`" @update:model-value="setVertex(k, $event)" />
          <template v-for="(s, k) in sings" :key="'s' + k">
            <PlanePoint v-model="s.a" :color="colors[k]" :radius="s.order > 1 ? 7.5 : 6" :label="`a${'₁₂₃₄₅'[k]}  n = ${windings[k]}`" />
          </template>
        </Plane>
        <div class="chips" style="margin-top: 0.6rem">
          <button class="chip" type="button" @click="setContour('hexagon')">hexagon</button>
          <button class="chip" type="button" @click="setContour('pentagram')">pentagram (n = 2 inside)</button>
          <button class="chip" type="button" @click="setContour('eight')">figure eight</button>
          <button class="chip" type="button" @click="setContour('reverse')">reverse orientation</button>
        </div>
      </div>
      <div>
        <p class="pane-title">running integral t ↦ ∫ f dz along γ, from 0 to ∮<sub>γ</sub> f dz</p>
        <Plane :view="traceView" :grid="niceStep(traceView.xMax - traceView.xMin)" :ticks="niceStep(traceView.xMax - traceView.xMin) * 2" label="Running integral">
          <PlanePath :points="integral.trace" style="stroke: var(--c3); stroke-width: 1.8" />
          <PlanePoint :model-value="predicted" fixed :radius="9" color="transparent" style="stroke: var(--ink)" label="prediction" />
          <PlanePoint :model-value="integral.value" fixed :radius="4.5" color="var(--c3)" />
        </Plane>
        <Readout :rows="rows" style="margin-top: 0.8rem" />
      </div>
    </div>

    <div class="sing-table">
      <div v-for="(s, k) in sings" :key="'row' + k" class="sing-row">
        <span class="dot" :style="{ background: colors[k] }" />
        <span>c<sub>{{ k + 1 }}</sub> =</span>
        <input :value="s.coeff.re" class="text-input num" type="number" step="0.5" :aria-label="`Re c${k + 1}`" @input="setCoeff(k, 're', $event)" />
        <span>+</span>
        <input :value="s.coeff.im" class="text-input num" type="number" step="0.5" :aria-label="`Im c${k + 1}`" @input="setCoeff(k, 'im', $event)" />
        <span>i, m =</span>
        <select v-model.number="s.order" :aria-label="`order m${k + 1}`">
          <option :value="1">1</option>
          <option :value="2">2</option>
          <option :value="3">3</option>
        </select>
        <span class="muted">n(γ, a<sub>{{ k + 1 }}</sub>) = {{ windings[k] }}</span>
        <button class="btn" type="button" :aria-label="`remove a${k + 1}`" @click="sings.splice(k, 1)">×</button>
      </div>
    </div>

    <template #controls>
      <label class="control">
        <span class="control-label">entire part g</span>
        <select v-model="entire">
          <option value="none">none</option>
          <option value="exp">e^z</option>
          <option value="cubic">z³</option>
        </select>
      </label>
      <button class="btn" type="button" :disabled="sings.length >= 5" @click="addSingularity">+ singularity</button>
    </template>
    <template #caption>
      The shaded region is where n(γ, ·) ≠ 0. The integral depends only on the winding numbers around the simple poles.
      Move a vertex without crossing a singularity and the end point of the green curve stays put, even though the
      curve itself changes. The entire part and the higher-order poles (large dots) contribute nothing. Numerics:
      composite 10-point Gauss–Legendre on 64 sub-segments per edge.
    </template>
  </Figure>
</template>

<style scoped>
.formula {
  margin: 0 0 0.8rem;
  overflow-x: auto;
}
.pane-title {
  margin: 0 0 0.4rem;
  font-size: 0.8rem;
  color: var(--muted);
}
.sing-table {
  margin-top: 1rem;
  display: grid;
  gap: 0.4rem;
}
.sing-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.88rem;
}
.dot {
  width: 0.75rem;
  height: 0.75rem;
  border-radius: 50%;
  flex: none;
}
.num {
  width: 4.5rem;
}
</style>
