<script setup lang="ts">
/** f and its Bernstein polynomial B_n f; the error ‖B_n f − f‖∞ against n with the proved bound. */
import { computed, ref } from 'vue'
import { supDistance } from '@/numerics/sup-norm'
import { type Datum, Figure, Plot, PlotFunction, PlotSeries, Readout, Slider, Tex } from '@/viz'
import { bernsteinAt, piecewiseLinear, presets, provedBound, sampleAtNodes } from '../model'

const selected = ref('abs')
const heights = ref([0, 0.8, -0.4, 0.3, 1, -0.2])
const user = computed(() => {
  const h = heights.value
  const slope = Math.max(...h.slice(1).map((v, i) => Math.abs(v - h[i]!))) * (h.length - 1)
  return { f: piecewiseLinear([...h]), omega: (d: number) => slope * d, supNorm: Math.max(...h.map(Math.abs)) }
})
const current = computed(() => (selected.value === 'user' ? { id: 'user', tex: '', note: 'Your continuous function: a broken line through the six heights below. Polynomials approximate it uniformly all the same.', ...user.value } : presets.find((p) => p.id === selected.value)!))
const logN = ref(1.3)
const n = computed(() => Math.max(1, Math.round(10 ** logN.value)))
const samples = computed(() => sampleAtNodes(current.value.f, n.value))
const Bn = (x: number) => bernsteinAt(samples.value, x)
const ns = [1, 2, 3, 4, 6, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192, 256, 384, 512]
const curve = computed(() => ns.map((m) => {
  const s = sampleAtNodes(current.value.f, m)
  return [m, supDistance((x) => bernsteinAt(s, x), current.value.f, 0, 1, 300).value] as Datum
}))
const bound = computed<Datum[]>(() => ('omega' in current.value && current.value.omega ? ns.map((m) => [m, provedBound(current.value.omega!, current.value.supNorm!, m)] as Datum) : []))
const err = computed(() => supDistance(Bn, current.value.f, 0, 1, 600).value)
const yRange = computed(() => {
  const vals = Array.from({ length: 101 }, (_, i) => current.value.f(i / 100))
  const lo = Math.min(...vals)
  const hi = Math.max(...vals)
  const pad = 0.15 * (hi - lo || 1)
  return [lo - pad, hi + pad] as const
})
const rows = computed(() => [
  { tex: 'n', value: String(n.value) },
  { tex: '\\|B_n f - f\\|_\\infty', value: err.value.toExponential(3) },
  ...(bound.value.length ? [{ tex: '\\min_\\delta\\, \\omega(\\delta) + \\frac{\\|f\\|_\\infty}{2n\\delta^2}', value: provedBound(current.value.omega!, current.value.supNorm!, n.value).toExponential(3) }] : []),
])
</script>

<template>
  <Figure wide>
    <div class="chips" style="margin-bottom: 0.8rem">
      <button v-for="p in presets" :key="p.id" class="chip" :class="{ active: selected === p.id }" type="button" @click="selected = p.id">
        <Tex :tex="p.tex" />
      </button>
      <button class="chip" :class="{ active: selected === 'user' }" type="button" @click="selected = 'user'">your function</button>
    </div>
    <div class="two">
      <Plot :x="{ min: 0, max: 1, label: 'x' }" :y="{ min: yRange[0], max: yRange[1] }" :height="300" label="Function and Bernstein polynomial">
        <PlotFunction :f="current.f" color="var(--c1)" :width="2.4" :samples="1200" />
        <PlotFunction :f="Bn" color="var(--c2)" :width="1.8" :samples="400" />
      </Plot>
      <Plot :x="{ min: 1, max: 512, scale: 'log', label: 'n' }" :y="{ min: 1e-4, max: 2, scale: 'log', label: '‖Bₙf − f‖∞' }" :height="300" label="Error against n">
        <PlotSeries :data="bound" mode="line" color="var(--c4)" :width="1.4" />
        <PlotSeries :data="curve" mode="both" color="var(--c2)" :radius="2.4" />
        <PlotSeries :data="[[n, err]]" color="var(--ink)" :radius="4.5" />
      </Plot>
    </div>
    <div class="two" style="margin-top: 0.6rem">
      <Readout :rows="rows" />
      <p class="muted" style="font-size: 0.86rem; margin: 0">{{ current.note }}</p>
    </div>
    <template #controls>
      <Slider v-model="logN" label="degree log₁₀ n" :min="0" :max="3" :step="0.05" :digits="2" />
      <template v-if="selected === 'user'">
        <Slider v-for="(_, i) in heights" :key="i" v-model="heights[i]!" :label="`f(${(i / 5).toFixed(1)})`" :min="-1" :max="1" :step="0.05" :digits="2" />
      </template>
    </template>
    <template #caption>
      Left: f (blue) and B<sub>n</sub>f (red). Right, on log–log axes: the measured error (red) and the bound proved in
      the text (orange), whenever the modulus of continuity is known in closed form. The bound is uniform in x and
      always lies above the error, but it is not sharp: for a Lipschitz f its slope is −1/3, while for |x − ½| the
      error falls like n<sup>−1/2</sup>.
    </template>
  </Figure>
</template>
