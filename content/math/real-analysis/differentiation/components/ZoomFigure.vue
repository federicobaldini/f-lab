<script setup lang="ts">
/** Zoom into the graph at x₀ with equal scales: differentiable graphs straighten, others never do. */
import { computed, ref, watch } from 'vue'
import { Figure, Plot, PlotFunction, PlotSeries, Readout, Slider, Tex } from '@/viz'
import { dyadicSlopes, zoomPresets } from '../model'

const selected = ref('sin')
const preset = computed(() => zoomPresets.find((p) => p.id === selected.value)!)
const x0 = ref(1)
const logW = ref(0)
watch(selected, () => {
  x0.value = preset.value.x0
  logW.value = 0
})
const w = computed(() => 10 ** logW.value)
const y0 = computed(() => preset.value.f(x0.value))
const yWindow = computed(() => {
  let lo = Infinity
  let hi = -Infinity
  for (let i = 0; i <= 400; i++) {
    const v = preset.value.f(x0.value - w.value + (2 * w.value * i) / 400)
    if (Number.isFinite(v)) {
      lo = Math.min(lo, v)
      hi = Math.max(hi, v)
    }
  }
  const half = Math.max(0.6 * w.value, 0.6 * Math.max(hi - y0.value, y0.value - lo))
  return [y0.value - half, y0.value + half] as const
})
const deriv = computed(() => preset.value.derivative(x0.value))
const quotient = (h: number) => (preset.value.f(x0.value + h) - preset.value.f(x0.value)) / h
const fmt = (v: number) => (Number.isFinite(v) ? v.toPrecision(6) : '∞')
const rows = computed(() => {
  const h = w.value / 4
  const out = [
    { tex: 'h = w/4', value: h.toExponential(2) },
    { tex: '\\frac{f(x_0+h)-f(x_0)}{h}', value: fmt(quotient(h)) },
    { tex: '\\frac{f(x_0-h)-f(x_0)}{-h}', value: fmt(quotient(-h)) },
    { tex: "f'(x_0)", value: deriv.value === null ? 'does not exist' : deriv.value.toPrecision(6), emphasis: deriv.value === null ? ('bad' as const) : ('good' as const) },
  ]
  if (selected.value === 'takagi') {
    const n = Math.max(1, Math.round(-Math.log2(w.value)))
    const s = dyadicSlopes(x0.value, n + 4).slice(n)
    out.push({ tex: `s_{${n}}, \\dots, s_{${n + 4}}\\ \\text{(dyadic slopes)}`, value: s.join(', ') })
  }
  return out
})
</script>

<template>
  <Figure wide>
    <div class="chips" style="margin-bottom: 0.8rem">
      <button v-for="p in zoomPresets" :key="p.id" class="chip" :class="{ active: selected === p.id }" type="button" @click="selected = p.id">
        <Tex :tex="p.tex" />
      </button>
    </div>
    <div class="two">
      <Plot :x="{ min: -w, max: w, label: 'x − x₀', ticks: 4 }" :y="{ min: yWindow[0] - y0, max: yWindow[1] - y0, label: 'f(x) − f(x₀)', ticks: 4 }" :width="420" :height="420" label="Zoomed graph">
        <PlotFunction v-if="deriv !== null" :f="(t: number) => deriv! * t" color="var(--c3)" :width="1.4" />
        <PlotFunction :f="(t: number) => preset.f(x0 + t) - y0" :samples="1600" :width="1.8" />
        <PlotSeries :data="[[0, 0]]" color="var(--c2)" :radius="4.5" />
      </Plot>
      <div>
        <Readout :rows="rows" />
        <p class="muted" style="font-size: 0.86rem">{{ preset.note }}</p>
      </div>
    </div>
    <template #controls>
      <Slider v-model="logW" label="zoom: log₁₀ w" :min="-7" :max="0" :step="0.05" :digits="2" />
      <Slider v-model="x0" label="x₀" :min="-1" :max="1.5" :step="0.001" :digits="3" />
    </template>
    <template #caption>
      The axes show the offsets x − x₀ ∈ [−w, w] and f(x) − f(x₀), on the same scale whenever the graph allows it. The green line is
      the tangent, drawn when f′(x₀) exists. Differentiability means exactly that, zooming in, the graph becomes
      indistinguishable from a non-vertical line. Corners, cusps and the nowhere-differentiable functions never
      straighten.
    </template>
  </Figure>
</template>
