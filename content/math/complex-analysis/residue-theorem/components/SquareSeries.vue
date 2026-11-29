<script setup lang="ts">
/**
 * Σ f(n) by residues: (1/2πi)∮_{C_N} π cot(πz) f(z) dz = Σ_{|n|≤N} f(n) + Σ Res at the poles of f,
 * and the left side tends to 0 as the squares C_N grow.
 */
import { computed, ref } from 'vue'
import { abs, c, format } from '@/numerics/complex'
import { Figure, Plane, PlanePath, PlanePoint, Plot, PlotSeries, Readout, Slider, square as view, Tex } from '@/viz'
import { type SeriesId, seriesById, seriesPresets, square, squareBound, squareIntegral, symmetricPartialSum } from '../model'

const selected = ref<SeriesId>('basel')
const preset = computed(() => seriesById(selected.value))
const a = ref(0.7)
const N = ref(3)

const integral = computed(() => squareIntegral(preset.value, a.value, N.value))
const partial = computed(() => symmetricPartialSum(preset.value, a.value, N.value))
const resF = computed(() => preset.value.residueAtPolesOfF(a.value))
const exact = computed(() => preset.value.exactSum(a.value))
const ints = computed(() => Array.from({ length: 2 * N.value + 1 }, (_, j) => j - N.value))

const Ns = Array.from({ length: 30 }, (_, j) => j + 1)
const curve = computed(() => Ns.map((n) => [n, abs(squareIntegral(preset.value, a.value, n))] as const))
const bound = computed(() => Ns.map((n) => [n, squareBound(preset.value, a.value, n)] as const))

const sumTex = computed(() => (selected.value === 'basel' ? '\\sum_{0<|n|\\le N}\\frac1{n^2}' : `\\sum_{|n|\\le N}\\frac1{n^2+${a.value}^2}`))
const rows = computed(() => [
  { tex: '\\frac1{2\\pi i}\\oint_{C_N}\\pi\\cot(\\pi z)f(z)\\,\\d z', value: format(integral.value, 8) },
  { tex: sumTex.value, value: partial.value.toFixed(8) },
  { tex: '\\textstyle\\sum\\Res_{\\text{poles of } f}', value: resF.value.toFixed(8) },
  { tex: '\\text{partial sum} + \\text{residues}', value: (partial.value + resF.value).toFixed(8), emphasis: abs(c(partial.value + resF.value - integral.value.re, integral.value.im)) < 1e-8 ? ('good' as const) : ('bad' as const) },
  { tex: selected.value === 'basel' ? '\\sum_{n\\ne0}\\frac1{n^2}=\\frac{\\pi^2}{3}' : `\\sum_n\\frac1{n^2+a^2}=\\frac{\\pi}{a}\\coth\\pi a`, value: exact.value.toFixed(8) },
])
</script>

<template>
  <Figure wide>
    <div class="chips" style="margin-bottom: 0.7rem">
      <button v-for="p in seriesPresets" :key="p.id" class="chip" :class="{ active: selected === p.id }" type="button" @click="selected = p.id">
        <Tex :tex="`f(z) = ${p.id === 'basel' ? p.tex(0) : '\\frac{1}{z^2+a^2}'}`" />
      </button>
    </div>
    <div class="two">
      <div>
        <p class="pane-title">the square C<sub>N</sub>, the poles of π cot πz at the integers (green) and of f (red)</p>
        <Plane imag-unit="i" :view="view(N + 1.2)" :grid="N > 10 ? 5 : 1" :ticks="N > 10 ? 5 : 1" label="Square contour and poles">
          <PlanePath :points="square(N)" closed style="stroke: var(--c1); stroke-width: 2; fill: var(--c1); fill-opacity: 0.07" />
          <PlanePoint v-for="n in ints" :key="n" :model-value="c(n, 0)" fixed :radius="n === 0 && selected === 'basel' ? 0 : 3" color="var(--c3)" />
          <PlanePoint v-for="(p, j) in preset.poles(a)" :key="'p' + j" :model-value="p" fixed :radius="5.5" color="var(--c2)" :aria-label="`pole of f ${j + 1}`" />
        </Plane>
      </div>
      <div>
        <p class="pane-title">|(1/2πi)∮<sub>C<sub>N</sub></sub>| against N (log scale), with its ML bound</p>
        <Plot :x="{ min: 1, max: 30, label: 'N', integer: true }" :y="{ min: 1e-4, max: 10, scale: 'log' }" :width="480" :height="330" label="Square integral against N">
          <PlotSeries :data="bound" mode="line" color="var(--ink-2)" :width="1.2" />
          <PlotSeries :data="curve" mode="both" color="var(--c3)" :radius="2" />
          <PlotSeries :data="[[N, abs(integral)]]" mode="points" color="var(--c4)" :radius="5" />
        </Plot>
      </div>
    </div>
    <Readout :rows="rows" style="margin-top: 0.8rem" />
    <template #controls>
      <Slider v-model="N" label="N" :min="1" :max="30" />
      <Slider v-if="selected === 'shifted'" v-model="a" label="a" :min="0.1" :max="2" :step="0.05" :digits="2" />
    </template>
    <template #caption>
      π cot πz has a simple pole with residue 1 at every integer, so the residue theorem turns the square integral
      into the partial sum plus the residues at the poles of f (exact for every N, green). The integral tends to 0
      like 1/N, so the series equals minus the residues at the poles of f. For f = 1/z² that is π²/3, i.e. Σ 1/n² = π²/6.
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
