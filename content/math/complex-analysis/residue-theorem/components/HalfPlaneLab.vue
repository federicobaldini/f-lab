<script setup lang="ts">
/**
 * Close [−R, R] with the upper half-circle: segment + arc = 2πi Σ enclosed residues for every R.
 * When the arc integral tends to 0, the segment converges to the real integral.
 */
import { computed, ref } from 'vue'
import { abs, add, c, format } from '@/numerics/complex'
import { arcPoints, Figure, Plane, PlanePath, PlanePoint, Plot, PlotSeries, Readout, Slider, square, Tex } from '@/viz'
import { arcIntegral, enclosedResidueSum, halfPlaneById, halfPlanePresets, type LabId, panelsFor, segmentIntegral } from '../model'

const selected = ref<LabId>('rational')
const preset = computed(() => halfPlaneById(selected.value))
const k = ref(1)
const R = ref(2.5)
const kk = computed(() => (selected.value === 'fourier' ? k.value : 0))

const f = computed(() => preset.value.f(kk.value))
const seg = computed(() => segmentIntegral(f.value, R.value, panelsFor(R.value, kk.value)))
const arc = computed(() => arcIntegral(f.value, R.value, panelsFor(R.value, kk.value)))
const res = computed(() => enclosedResidueSum(preset.value, kk.value, R.value))
const limit = computed(() => preset.value.lineLimit(kk.value))
const poles = computed(() => preset.value.poles(kk.value))
const onContour = computed(() => poles.value.some(({ a }) => Math.abs(abs(a) - R.value) < 0.03))

const contour = computed(() => arcPoints(c(), R.value, 0, Math.PI, 120))
const view = computed(() => square(Math.max(R.value, 1.6) * 1.12, 0, Math.max(R.value, 1.6) * 0.45))
const step = computed(() => (R.value > 12 ? 5 : R.value > 5 ? 2 : 1))

const Rs = Array.from({ length: 36 }, (_, j) => 1.2 * (30 / 1.2) ** (j / 35))
const arcCurve = computed(() => Rs.map((r) => [r, abs(arcIntegral(f.value, r, panelsFor(r, kk.value)))] as const))
const boundCurve = computed(() => Rs.map((r) => [r, preset.value.arcBound(r, kk.value)] as const))
const yRange = computed(() => {
  const vals = [...arcCurve.value, ...boundCurve.value].map(([, v]) => v).filter((v) => v > 0 && Number.isFinite(v))
  return { min: 10 ** Math.floor(Math.log10(Math.min(...vals))), max: 10 ** Math.ceil(Math.log10(Math.max(...vals))) }
})

const rows = computed(() => [
  { tex: '\\int_{-R}^{R} f(x)\\,\\d x', value: format(seg.value, 6) },
  { tex: '\\int_{C_R^+} f(z)\\,\\d z', value: format(arc.value, 6) },
  { tex: '\\text{sum}', value: onContour.value ? 'a pole lies on the contour' : format(add(seg.value, arc.value), 6) },
  { tex: '2\\pi i\\sum_{\\text{enclosed}}\\Res f', value: format(res.value, 6), emphasis: onContour.value ? ('bad' as const) : ('good' as const) },
  { tex: '\\lim_{R\\to\\infty}\\int_{-R}^{R}f(x)\\,\\d x', value: format(limit.value, 6) },
])
</script>

<template>
  <Figure wide>
    <div class="chips" style="margin-bottom: 0.7rem">
      <button v-for="p in halfPlanePresets" :key="p.id" class="chip" :class="{ active: selected === p.id }" type="button" @click="selected = p.id">
        <Tex :tex="p.id === 'fourier' ? '\\frac{e^{ikz}}{1+z^2}' : p.tex(0)" />
      </button>
    </div>
    <p style="margin: 0 0 0.6rem"><Tex :tex="`f(z) = ${preset.tex(kk)}`" /></p>
    <div class="two">
      <div>
        <p class="pane-title">the contour: segment [−R, R] and the half-circle C<sub>R</sub><sup>+</sup>; red poles are enclosed</p>
        <Plane imag-unit="i" :view="view" :grid="step" :ticks="step" label="Half-disc contour and the poles">
          <PlanePath :points="contour" closed style="stroke: var(--c1); stroke-width: 2; fill: var(--c1); fill-opacity: 0.08" />
          <PlanePoint
            v-for="(p, j) in poles"
            :key="j"
            :model-value="p.a"
            fixed
            :radius="5.5"
            :color="p.a.im > 0 && abs(p.a) < R ? 'var(--c2)' : 'var(--muted)'"
            :aria-label="`pole ${j + 1}`"
          />
        </Plane>
      </div>
      <div>
        <p class="pane-title">|∫ over the arc| against R (log–log), with its bound <Tex :tex="preset.boundTex(kk)" /></p>
        <Plot :x="{ min: 1.2, max: 30, scale: 'log', label: 'R' }" :y="{ ...yRange, scale: 'log', ticks: 6 }" :width="480" :height="330" label="Arc integral against R">
          <PlotSeries :data="boundCurve" mode="line" color="var(--ink-2)" :width="1.2" />
          <PlotSeries :data="arcCurve" mode="both" color="var(--c3)" :radius="2" />
          <PlotSeries :data="[[R, abs(arc)]]" mode="points" color="var(--c4)" :radius="5" />
        </Plot>
      </div>
    </div>
    <Readout :rows="rows" style="margin-top: 0.8rem" />
    <template #controls>
      <Slider v-model="R" label="R" :min="0.5" :max="30" :step="0.1" :digits="1" />
      <Slider v-if="selected === 'fourier'" v-model="k" label="k" :min="-2" :max="3" :step="0.5" :digits="1" />
    </template>
    <template #caption>
      For every R the segment plus the arc equals 2πi times the enclosed residues (Cauchy, or the residue theorem). The
      real integral appears only if the arc tends to 0. That happens for 1/(1 + z⁴) (ML) and for e<sup>ikz</sup>/(1 + z²) with
      k &gt; 0 (Jordan). With k &lt; 0 the arc explodes, and one must close in the lower half-plane instead. For z/(1 + z²)
      the arc tends to iπ, so the principal value 0 differs from 2πi Σ Res = iπ.
    </template>
  </Figure>
</template>

<style scoped>
.pane-title {
  margin: 0 0 0.4rem;
  font-size: 0.8rem;
  color: var(--muted);
}
</style>
