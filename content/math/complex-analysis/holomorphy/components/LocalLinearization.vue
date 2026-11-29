<script setup lang="ts">
/**
 * Left: a small grid and circle of radius h around a draggable z₀, plus two direction vectors.
 * Right: their images under f (solid) and under the affine approximation w₀ + Df(z₀)(z − z₀) (dashed),
 * auto-zoomed so that the picture keeps the same size as h → 0.
 */
import { computed, ref } from 'vue'
import { abs, add, c, type C, format, fromPolar, isFiniteC, scale, sub } from '@/numerics/complex'
import { Figure, Plane, PlaneArrow, PlanePath, PlanePoint, Readout, Slider, square, Tex } from '@/viz'
import { angleBetween, applyDifferential, linearize, presets } from '../model'

const selected = ref('square')
const preset = computed(() => presets.find((p) => p.id === selected.value)!)
const z0 = ref(c(0.8, 0.5))
const logH = ref(-0.5) // h = 10^logH
const h = computed(() => 10 ** logH.value)
const L = computed(() => linearize(preset.value.f, z0.value))
const valid = computed(() => isFiniteC(L.value.w0) && isFiniteC(L.value.dz) && isFiniteC(L.value.dzbar))

// Geometry in the domain.
const N = 4 // grid lines per side = 2N + 1
const gridLines = computed<C[][]>(() => {
  const lines: C[][] = []
  const s = h.value
  for (let k = -N; k <= N; k++) {
    const t = (k / N) * s
    const horiz: C[] = []
    const vert: C[] = []
    for (let j = 0; j <= 40; j++) {
      const u = -s + (2 * s * j) / 40
      horiz.push(c(z0.value.re + u, z0.value.im + t))
      vert.push(c(z0.value.re + t, z0.value.im + u))
    }
    lines.push(horiz, vert)
  }
  return lines
})
const circle = computed(() => Array.from({ length: 97 }, (_, j) => add(z0.value, fromPolar(h.value, (2 * Math.PI * j) / 96))))
const dirU = computed(() => scale(c(1, 0), h.value))
const dirV = computed(() => fromPolar(h.value, Math.PI / 3))

// Images.
const f = (z: C) => preset.value.f(z)
const lin = (z: C) => add(L.value.w0, applyDifferential(L.value, sub(z, z0.value)))
const imgGrid = computed(() => gridLines.value.map((l) => l.map(f)))
const linGrid = computed(() => gridLines.value.map((l) => l.map(lin)))
const imgCircle = computed(() => circle.value.map(f))
const linCircle = computed(() => circle.value.map(lin))

const imageView = computed(() => {
  const w0 = L.value.w0
  let r = 1e-12
  for (const l of imgGrid.value) for (const w of l) if (isFiniteC(w)) r = Math.max(r, abs(sub(w, w0)))
  for (const l of linGrid.value) for (const w of l) if (isFiniteC(w)) r = Math.max(r, abs(sub(w, w0)))
  r = Math.min(r * 1.15, 1e6)
  return square(r, w0.re, w0.im)
})
const niceStep = (r: number) => {
  const raw = r / 2
  const p = 10 ** Math.floor(Math.log10(raw))
  const m = raw / p
  return (m < 2 ? 1 : m < 5 ? 2 : 5) * p
}

// Angles.
const deg = (t: number) => `${((t * 180) / Math.PI).toFixed(2)}°`
const DfU = computed(() => applyDifferential(L.value, dirU.value))
const DfV = computed(() => applyDifferential(L.value, dirV.value))
const holo = computed(() => abs(L.value.dzbar) < 1e-6 * (1 + abs(L.value.dz)))

const rows = computed(() => {
  const l = L.value
  const [[a, b], [cc, d]] = l.jacobian
  const fx = (x: number) => (Math.abs(x) < 5e-9 ? 0 : x).toFixed(4)
  return [
    { tex: 'f(z_0)', value: format(l.w0, 4) },
    { tex: '\\partial f(z_0)', value: format(l.dz, 4) },
    { tex: '\\dbar f(z_0)', value: format(l.dzbar, 4), emphasis: holo.value ? ('good' as const) : ('bad' as const) },
    { tex: 'Df(z_0)', value: `[[${fx(a)}, ${fx(b)}], [${fx(cc)}, ${fx(d)}]]` },
    { tex: 'u_x - v_y,\\; u_y + v_x', value: `${fx(a - d)}, ${fx(b + cc)}` },
    { tex: '\\det Df = |\\partial f|^2 - |\\dbar f|^2', value: fx(l.det) },
    { tex: '|\\mu| = |\\dbar f / \\partial f|', value: Number.isFinite(l.mu.re) ? abs(l.mu).toFixed(4) : '∞' },
    { tex: '\\angle(u, v) \\mapsto \\angle(Df\\,u, Df\\,v)', value: `${deg(angleBetween(dirU.value, dirV.value))} ↦ ${deg(angleBetween(DfU.value, DfV.value))}` },
  ]
})
</script>

<template>
  <Figure wide>
    <div class="chips" style="margin-bottom: 0.8rem">
      <button v-for="p in presets" :key="p.id" class="chip" :class="{ active: selected === p.id }" type="button" @click="selected = p.id">
        <Tex :tex="`f(z) = ${p.tex}`" />
      </button>
    </div>
    <div class="two">
      <div>
        <p class="pane-title">domain: neighbourhood of <i>z</i>₀</p>
        <Plane :view="square(2.5)" :grid="0.5" label="Domain with draggable z0">
          <PlanePath v-for="(l, k) in gridLines" :key="k" :points="l" style="stroke: var(--c1); stroke-width: 1; opacity: 0.7" />
          <PlanePath :points="circle" style="stroke: var(--c2); stroke-width: 1.6" />
          <PlaneArrow :from="z0" :to="add(z0, dirU)" color="var(--c3)" :head="7" />
          <PlaneArrow :from="z0" :to="add(z0, dirV)" color="var(--c4)" :head="7" />
          <PlanePoint v-model="z0" label="z₀" color="var(--ink)" />
        </Plane>
      </div>
      <div>
        <p class="pane-title">image: f (solid) vs. w₀ + Df(z₀)(z − z₀) (dashed)</p>
        <Plane v-if="valid" :view="imageView" :grid="niceStep(imageView.xMax - imageView.xMin)" :ticks="false" label="Image of the neighbourhood">
          <PlanePath v-for="(l, k) in linGrid" :key="'l' + k" :points="l" style="stroke: var(--muted); stroke-width: 1; stroke-dasharray: 3 3" />
          <PlanePath v-for="(l, k) in imgGrid" :key="'i' + k" :points="l" style="stroke: var(--c1); stroke-width: 1; opacity: 0.8" />
          <PlanePath :points="linCircle" style="stroke: var(--c2); stroke-width: 1.2; stroke-dasharray: 4 3" />
          <PlanePath :points="imgCircle" style="stroke: var(--c2); stroke-width: 1.8" />
          <PlaneArrow :from="L.w0" :to="add(L.w0, DfU)" color="var(--c3)" :head="7" />
          <PlaneArrow :from="L.w0" :to="add(L.w0, DfV)" color="var(--c4)" :head="7" />
          <PlanePoint :model-value="L.w0" fixed color="var(--ink)" label="f(z₀)" />
        </Plane>
        <p v-else class="error-text">f is not defined (or not finite) at z₀. Move the point.</p>
      </div>
    </div>
    <div class="two" style="margin-top: 1rem">
      <Readout v-if="valid" :rows="rows" />
      <div class="verdict">
        <p v-if="valid && holo"><strong class="good">∂̄f(z₀) = 0:</strong> f is complex-differentiable at z₀. The circle goes to a circle to first order, and angles are preserved with their orientation<template v-if="abs(L.dz) > 1e-9">: Df(z₀) is multiplication by f′(z₀)</template>.</p>
        <p v-else-if="valid"><strong class="bad">∂̄f(z₀) ≠ 0:</strong> Df(z₀) is ℝ-linear but not ℂ-linear. The circle goes to an ellipse with semi-axes |∂f| ± |∂̄f|, and angles are distorted<template v-if="L.det < 0">, with orientation reversed (det &lt; 0)</template>.</p>
        <p class="muted">
          Shrink h: the solid and dashed pictures merge, because f is differentiable as a map ℝ² → ℝ². Complex
          differentiability asks more: the limiting picture must be a rotated and scaled copy of the domain.
        </p>
      </div>
    </div>
    <template #controls>
      <Slider v-model="logH" label="log₁₀ h" :min="-3" :max="0" :step="0.05" :digits="2" />
      <span class="muted">h = {{ h.toPrecision(3) }}</span>
    </template>
  </Figure>
</template>

<style scoped>
.pane-title {
  margin: 0 0 0.4rem;
  font-size: 0.8rem;
  color: var(--muted);
}
.verdict p {
  margin: 0 0 0.6rem;
  font-size: 0.9rem;
}
.good {
  color: var(--good);
}
.bad {
  color: var(--bad);
}
</style>
