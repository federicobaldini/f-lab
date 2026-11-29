<script setup lang="ts">
/**
 * Laurent coefficients c_n = (1/2πi)∮_{|w|=ρ} f(w) w^{−n−1} dw, computed from samples on the circle
 * |w| = ρ, next to the phase portrait of f with that circle drawn.
 */
import { computed, ref } from 'vue'
import { abs, c, format } from '@/numerics/complex'
import { laurentCoefficients } from '@/numerics/circle'
import { arcPoints, Figure, pathData, Plot, PlotRule, PlotSeries, Readout, Slider, Tex } from '@/viz'
import DomainColoring from '@/viz/complex/DomainColoring.vue'
import { annulusIndex, distToSingular, type Kind, presetById, presets } from '../model'

const selected = ref<Kind>('two-poles')
const preset = computed(() => presetById(selected.value))
const rho = ref(preset.value.rho0)
const RANGE = 10
const FLOOR = 1e-16

function choose(id: Kind) {
  selected.value = id
  rho.value = presetById(id).rho0
}

const span = computed(() => (selected.value === 'two-poles' ? 6 : 2.6))
const view = computed(() => ({ cx: 0, cy: 0, span: span.value }))
const circle = computed(() => arcPoints(c(), rho.value, 0, 2 * Math.PI, 160))
const guides = computed(() => preset.value.singularRadii.map((r) => arcPoints(c(), r, 0, 2 * Math.PI, 160)))

const coeffs = computed(() => laurentCoefficients(preset.value.f, c(), rho.value, -RANGE, RANGE, 256))
const numData = computed(() => coeffs.value.map((v, j) => [j - RANGE, Math.max(abs(v), FLOOR)] as const))
const exactData = computed(() => Array.from({ length: 2 * RANGE + 1 }, (_, j) => [j - RANGE, Math.max(Math.abs(preset.value.coeff(j - RANGE, rho.value)), FLOOR)] as const))
const tooClose = computed(() => distToSingular(preset.value, rho.value) < 0.04)

const annulusTex = computed(() => {
  const radii = [0, ...preset.value.singularRadii, Infinity]
  const k = annulusIndex(preset.value, rho.value)
  const lo = radii[k]!
  const hi = radii[k + 1]!
  return `${lo} < |z| < ${hi === Infinity ? '\\infty' : hi}`
})
const principal = computed(() => {
  const neg = exactData.value.filter(([n, v]) => n < 0 && v > 1e-15).length
  if (neg === 0) return 'none: the expansion is a power series'
  if (selected.value === 'essential' || (selected.value === 'two-poles' && annulusIndex(preset.value, rho.value) > 0)) return 'infinitely many terms'
  return `${neg} terms`
})
const rows = computed(() => [
  { tex: '\\text{annulus}', value: '', tex2: annulusTex.value },
  { tex: 'c_{-1}', value: tooClose.value ? 'circle passes through a singularity' : format(coeffs.value[RANGE - 1]!, 6), emphasis: tooClose.value ? ('bad' as const) : undefined },
  { tex: '\\text{negative powers}', value: principal.value },
])
</script>

<template>
  <Figure wide>
    <div class="chips" style="margin-bottom: 0.7rem">
      <button v-for="p in presets" :key="p.id" class="chip" :class="{ active: selected === p.id }" type="button" @click="choose(p.id)">
        <Tex :tex="p.tex" />
      </button>
    </div>
    <div class="two">
      <div>
        <p class="pane-title">phase portrait of <Tex :tex="`f(z) = ${preset.tex}`" /> with the circle |z| = ρ</p>
        <DomainColoring :view="view" :expr="preset.expr" :options="{ modulus: true }" :aspect="1" :interactive="false" label="Phase portrait with the integration circle">
          <template #overlay="{ X, Y }">
            <path v-for="(g, k) in guides" :key="k" :d="pathData({ X, Y }, g, true)" class="guide" />
            <path :d="pathData({ X, Y }, circle, true)" class="halo" />
            <path :d="pathData({ X, Y }, circle, true)" class="curve" />
          </template>
        </DomainColoring>
      </div>
      <div>
        <p class="pane-title">|c<sub>n</sub>| for −10 ≤ n ≤ 10 (log scale): dots from 256 samples on the circle, line exact</p>
        <Plot :x="{ min: -RANGE, max: RANGE, label: 'n', integer: true }" :y="{ min: FLOOR, max: 10, scale: 'log', ticks: 6 }" :width="480" :height="380" label="Laurent coefficients">
          <PlotRule :x="-0.5" label="principal part ←" color="var(--c2)" />
          <PlotSeries :data="exactData" mode="line" color="var(--c1)" :width="1.4" />
          <PlotSeries :data="numData" mode="points" color="var(--c3)" :radius="3" />
        </Plot>
      </div>
    </div>
    <dl class="readout" style="margin-top: 0.8rem">
      <template v-for="r in rows" :key="r.tex">
        <dt><Tex :tex="r.tex" /></dt>
        <dd :class="r.emphasis"><Tex v-if="r.tex2" :tex="r.tex2" />{{ r.value }}</dd>
      </template>
    </dl>
    <p class="muted" style="font-size: 0.86rem">{{ preset.note }}</p>
    <template #controls>
      <Slider v-model="rho" label="radius ρ" :min="0.1" :max="selected === 'two-poles' ? 2.9 : 1.2" :step="0.01" :digits="2" />
    </template>
    <template #caption>
      Coefficients at the floor 10⁻¹⁶ are zero. For 1/((z − 1)(z − 2)), slide ρ across 1 and across 2 (thin circles): the
      coefficients do not change while the circle stays inside one annulus (Cauchy’s theorem), and jump when it
      crosses a pole. For the singularities at 0, shrink ρ: the negative-index coefficients do not change, and their
      number classifies the singularity.
    </template>
  </Figure>
</template>

<style scoped>
.pane-title {
  margin: 0 0 0.4rem;
  font-size: 0.8rem;
  color: var(--muted);
}
.halo {
  fill: none;
  stroke: var(--surface);
  stroke-width: 4;
  opacity: 0.8;
}
.curve {
  fill: none;
  stroke: var(--ink);
  stroke-width: 1.6;
}
.guide {
  fill: none;
  stroke: var(--ink);
  stroke-width: 1;
  stroke-dasharray: 3 4;
  opacity: 0.7;
}
</style>
