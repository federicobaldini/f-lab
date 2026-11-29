<script setup lang="ts">
/** f against its Taylor polynomial P_n at 0, the Lagrange envelope P_n ± bound, and a pointwise readout. */
import { computed, ref, watch } from 'vue'
import { Figure, Plot, PlotFunction, PlotRule, Readout, Slider, Tex } from '@/viz'
import { presets, taylorPolynomial } from '../model'

const selected = ref('exp')
const preset = computed(() => presets.find((p) => p.id === selected.value)!)
const n = ref(3)
const xs = ref(1.5)
watch(selected, () => {
  xs.value = +(preset.value.window[1] * 0.6).toFixed(2)
})
const P = (x: number) => taylorPolynomial(preset.value.coeff, n.value, x)
const upper = (x: number) => P(x) + preset.value.bound!(n.value, x)
const lower = (x: number) => P(x) - preset.value.bound!(n.value, x)
const fmt = (v: number) => (Math.abs(v) >= 1e5 || (Math.abs(v) < 1e-4 && v !== 0) ? v.toExponential(3) : v.toFixed(6))
const rows = computed(() => {
  const x = xs.value
  const err = Math.abs(preset.value.f(x) - P(x))
  const out: { tex: string; value: string; emphasis?: 'good' | 'bad' }[] = [
    { tex: 'x', value: x.toFixed(2) },
    { tex: 'f(x)', value: fmt(preset.value.f(x)) },
    { tex: `P_{${n.value}}(x)`, value: fmt(P(x)) },
    { tex: `|f(x) - P_{${n.value}}(x)|`, value: fmt(err) },
  ]
  if (preset.value.bound) out.push({ tex: '\\text{Lagrange bound}', value: fmt(preset.value.bound(n.value, x)), emphasis: err <= preset.value.bound(n.value, x) ? ('good' as const) : ('bad' as const) })
  out.push({ tex: '\\text{radius of convergence}', value: Number.isFinite(preset.value.radius) ? String(preset.value.radius) : '∞' })
  return out
})
</script>

<template>
  <Figure wide>
    <div class="chips" style="margin-bottom: 0.8rem">
      <button v-for="p in presets" :key="p.id" class="chip" :class="{ active: selected === p.id }" type="button" @click="selected = p.id">
        <Tex :tex="p.tex" />
      </button>
    </div>
    <Plot :x="{ min: preset.window[0], max: preset.window[1], label: 'x' }" :y="{ min: preset.view[0], max: preset.view[1] }" :height="330" label="Function and Taylor polynomial">
      <template v-if="preset.bound">
        <PlotFunction :f="upper" color="var(--c4)" :width="1" />
        <PlotFunction :f="lower" color="var(--c4)" :width="1" />
      </template>
      <PlotRule v-if="Number.isFinite(preset.radius)" :x="-preset.radius" label="−R" color="var(--c5)" />
      <PlotRule v-if="Number.isFinite(preset.radius)" :x="preset.radius" label="R" color="var(--c5)" />
      <PlotRule :x="xs" color="var(--ink-2)" />
      <PlotFunction :f="preset.f" color="var(--c1)" :width="2.6" />
      <PlotFunction :f="P" color="var(--c2)" :width="1.8" />
    </Plot>
    <div class="two" style="margin-top: 0.6rem">
      <Readout :rows="rows" />
      <p class="muted" style="font-size: 0.86rem; margin: 0">{{ preset.note }}</p>
    </div>
    <template #controls>
      <Slider v-model="n" label="degree n" :min="0" :max="40" />
      <Slider v-model="xs" label="x" :min="preset.window[0]" :max="preset.window[1]" :step="0.01" :digits="2" />
    </template>
    <template #caption>
      Blue: f. Red: its Taylor polynomial P<sub>n</sub> at 0. Orange: the envelope P<sub>n</sub> ± (Lagrange bound),
      which is guaranteed to contain f, drawn when a bound is available. Purple lines: the radius of convergence of the
      Taylor series.
    </template>
  </Figure>
</template>
