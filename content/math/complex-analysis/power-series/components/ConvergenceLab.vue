<script setup lang="ts">
/**
 * Drag z and watch the partial sums S₀, …, S_N of Σ aₙ zⁿ in the w-plane: inside the disc of
 * convergence they spiral into f(z) at the geometric rate (|z|/R)ⁿ, outside they run away.
 */
import { computed, ref } from 'vue'
import { abs, c, type C, format, sub } from '@/numerics/complex'
import { arcPoints, Figure, Plane, PlanePath, PlanePoint, Plot, PlotSeries, Readout, Slider, square, Tex } from '@/viz'
import { niceStep } from '@/viz/axis'
import { partialSums, presetById, presets, radiusEstimate, referenceSum } from '../model'

const selected = ref('geometric')
const preset = computed(() => presetById(selected.value))
const z = ref<C>(preset.value.z0)
const N = ref(24)

function choose(id: string) {
  selected.value = id
  z.value = presetById(id).z0
}

const sums = computed(() => partialSums(preset.value.coeff, z.value, N.value))
const target = computed(() => referenceSum(preset.value, z.value))
/** Continuation value outside the disc, where the closed form exists but the series diverges. */
const continuation = computed(() => (target.value === null && preset.value.sum ? preset.value.sum(z.value) : null))
const R = computed(() => preset.value.radius)
const ratio = computed(() => (R.value === Infinity ? 0 : R.value === 0 ? Infinity : abs(z.value) / R.value))

const terms = computed(() => {
  let zn = 1
  const r = abs(z.value)
  return Array.from({ length: N.value + 1 }, (_, n) => {
    const t = Math.abs(preset.value.coeff(n)) * zn
    zn *= r
    return t
  })
})

const wView = computed(() => {
  const pts: C[] = [c(), ...sums.value.slice(0, 6)]
  if (target.value) pts.push(target.value)
  if (continuation.value) pts.push(continuation.value)
  let r = 1
  let cx = 0
  let cy = 0
  const finite = pts.filter((p) => Number.isFinite(p.re) && Number.isFinite(p.im) && abs(p) < 1e3)
  const xs = finite.map((p) => p.re)
  const ys = finite.map((p) => p.im)
  cx = (Math.min(...xs) + Math.max(...xs)) / 2
  cy = (Math.min(...ys) + Math.max(...ys)) / 2
  r = Math.max(r, (Math.max(...xs) - Math.min(...xs)) * 0.65, (Math.max(...ys) - Math.min(...ys)) * 0.65)
  return square(r, cx, cy)
})
const wStep = computed(() => niceStep(wView.value.xMax - wView.value.xMin, 6))

const circle = computed(() => (R.value > 0 && R.value < Infinity ? arcPoints(c(), R.value, 0, 2 * Math.PI, 160) : []))

const errorData = computed(() => {
  const t = target.value
  if (!t) return []
  return sums.value.map((s, n) => [n, abs(sub(s, t))] as const)
})
const termData = computed(() => terms.value.map((t, n) => [n, t] as const))
const rateData = computed(() => {
  if (!(ratio.value > 0 && ratio.value < Infinity) || !errorData.value.length) return []
  const k = Math.max(1, Math.floor(N.value / 3))
  const e0 = errorData.value[k]![1]
  return Array.from({ length: N.value + 1 }, (_, n) => [n, e0 * ratio.value ** (n - k)] as const)
})

const regime = computed(() => {
  const q = ratio.value
  if (R.value === 0) return abs(z.value) === 0 ? 'z = 0' : 'R = 0: diverges'
  if (Math.abs(q - 1) < 1e-3) return 'on the circle |z| = R: no general rule'
  return q < 1 ? 'inside: converges absolutely' : 'outside: terms unbounded, diverges'
})

const rows = computed(() => {
  const out: { tex: string; value: string; emphasis?: 'good' | 'bad' }[] = [
    { tex: 'R', value: R.value === Infinity ? '∞' : String(R.value) },
    { tex: '|z|/R', value: `${ratio.value === Infinity ? '∞' : ratio.value.toFixed(3)} · ${regime.value}`, emphasis: ratio.value < 0.999 ? 'good' : ratio.value > 1.001 ? 'bad' : undefined },
    { tex: `|a_{${N.value}} z^{${N.value}}|`, value: terms.value[N.value]!.toExponential(2) },
    { tex: `S_{${N.value}}(z)`, value: format(sums.value[N.value]!, 5) },
  ]
  if (target.value) out.push({ tex: `|S_{${N.value}}(z) - f(z)|`, value: abs(sub(sums.value[N.value]!, target.value)).toExponential(2), emphasis: 'good' })
  else if (continuation.value) out.push({ tex: preset.value.sumTex! + '\\ \\text{(exists here)}', value: format(continuation.value, 4), emphasis: 'bad' })
  out.push({ tex: `1\\big/\\max_{N/2\\le n\\le N}|a_n|^{1/n}`, value: (() => {
    const e = radiusEstimate(preset.value.coeff, Math.max(N.value, 2))
    return e === Infinity ? '∞' : e.toPrecision(4)
  })() })
  return out
})

const label = (k: number) => `S${String(k).replace(/\d/g, (d) => '₀₁₂₃₄₅₆₇₈₉'[+d]!)}`
</script>

<template>
  <Figure wide>
    <div class="chips" style="margin-bottom: 0.7rem">
      <button v-for="p in presets" :key="p.id" class="chip" :class="{ active: selected === p.id }" type="button" @click="choose(p.id)">
        <Tex :tex="p.sumTex ? `${p.tex} = ${p.sumTex}` : p.tex" />
      </button>
    </div>
    <div class="two">
      <div>
        <p class="pane-title">z-plane: drag z; dashed circle |z| = R; red dots are singular points</p>
        <Plane imag-unit="i" :view="square(2.2)" :grid="0.5" :ticks="1" label="Disc of convergence and the point z">
          <PlanePath v-if="circle.length" :points="circle" style="stroke: var(--c1); stroke-width: 1.8; stroke-dasharray: 6 4; fill: var(--c1); fill-opacity: 0.07" />
          <template v-for="(s, k) in preset.singularities" :key="'s' + k">
            <PlanePoint :model-value="s" fixed :radius="5" color="var(--c2)" :aria-label="`singular point ${k + 1}`" />
          </template>
          <PlanePoint v-model="z" :radius="7" color="var(--c4)" label="z" />
        </Plane>
      </div>
      <div>
        <p class="pane-title">w-plane: partial sums S₀, S₁, …, S<sub>N</sub>; ring = f(z)</p>
        <Plane imag-unit="i" :view="wView" :grid="wStep" :ticks="wStep * 2" label="Partial sums in the w-plane">
          <PlanePath :points="sums" style="stroke: var(--c3); stroke-width: 1.5; fill: none" />
          <PlanePoint v-for="(s, k) in sums" :key="'p' + k" :model-value="s" fixed :radius="k === N ? 4.5 : 2.2" color="var(--c3)" :label="k === N ? label(k) : undefined" />
          <PlanePoint v-if="target" :model-value="target" fixed :radius="9" color="transparent" style="stroke: var(--ink); stroke-width: 1.6" label="f(z)" />
          <PlanePoint v-if="continuation" :model-value="continuation" fixed :radius="9" color="transparent" style="stroke: var(--c2); stroke-width: 1.6; stroke-dasharray: 3 3" label="f(z), series diverges" />
        </Plane>
      </div>
    </div>
    <Plot
      :x="{ min: 0, max: Math.max(N, 4), label: 'n', integer: true }"
      :y="{ min: 1e-16, max: 1e8, scale: 'log' }"
      :width="760"
      :height="250"
      label="Term size and error against n, logarithmic scale"
      style="margin-top: 0.8rem"
    >
      <PlotSeries :data="termData" mode="points" color="var(--c4)" :radius="2.4" />
      <PlotSeries v-if="errorData.length" :data="errorData" mode="line" color="var(--c3)" :width="2" />
      <PlotSeries v-if="rateData.length" :data="rateData" mode="line" color="var(--ink-2)" :width="1" />
    </Plot>
    <p class="legend muted">
      <span class="key" style="background: var(--c4)" /> |aₙ zⁿ| · <span class="key" style="background: var(--c3)" /> |Sₙ(z) − f(z)| ·
      <span class="key" style="background: var(--ink-2)" /> slope (|z|/R)ⁿ
    </p>
    <Readout :rows="rows" />
    <p class="muted" style="font-size: 0.86rem">{{ preset.note }}</p>
    <template #controls>
      <Slider v-model="N" label="N" :min="0" :max="80" />
    </template>
    <template #caption>
      Move z inside the dashed circle: the partial sums spiral into f(z), and on the log plot the error falls along a
      straight line of slope (|z|/R)ⁿ. Move z outside: the terms |aₙzⁿ| grow and the partial sums leave the picture,
      even where f(z) itself is finite (dashed red ring). Put z on the circle to see the presets behave differently there.
    </template>
  </Figure>
</template>

<style scoped>
.pane-title {
  margin: 0 0 0.4rem;
  font-size: 0.8rem;
  color: var(--muted);
}
.legend {
  font-size: 0.8rem;
  margin: 0.2rem 0 0.6rem;
}
.key {
  display: inline-block;
  width: 0.7rem;
  height: 0.7rem;
  border-radius: 50%;
  vertical-align: -0.05rem;
}
</style>
