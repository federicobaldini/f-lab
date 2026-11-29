<script setup lang="ts">
/** Truncated integrals I(R) on a log-R axis, the limit, and the proved tail bound as a shrinking band. */
import { computed, ref, watch } from 'vue'
import { type Datum, Figure, Plot, PlotRule, PlotSeries, Readout, Slider, Tex } from '@/viz'
import { presets } from '../model'

const selected = ref('sinc')
const preset = computed(() => presets.find((p) => p.id === selected.value)!)
const param = ref(1.5)
watch(selected, () => {
  if (preset.value.param) param.value = preset.value.param.initial
}, { immediate: true })
const RMAX = 1000
const Rs = Array.from(new Set(Array.from({ length: 220 }, (_, j) => +(10 ** ((j / 219) * 3)).toFixed(4)))).sort((a, b) => a - b)
const values = computed(() => preset.value.values(Rs, param.value))
const series = computed<Datum[]>(() => Rs.map((R, k) => [R, values.value[k]!]))
const limit = computed(() => preset.value.limit(param.value))
const upper = computed<Datum[]>(() => (preset.value.tail && Number.isFinite(limit.value) ? Rs.map((R) => [R, limit.value + preset.value.tail!(R, param.value)]) : []))
const lower = computed<Datum[]>(() => (preset.value.tail && Number.isFinite(limit.value) ? Rs.map((R) => [R, limit.value - preset.value.tail!(R, param.value)]) : []))
const yRange = computed(() => {
  const vs = values.value.filter(Number.isFinite)
  const lo = Math.min(...vs, Number.isFinite(limit.value) ? limit.value : Infinity)
  const hi = Math.max(...vs, Number.isFinite(limit.value) ? limit.value : -Infinity)
  const pad = 0.15 * (hi - lo || 1)
  return [lo - pad, hi + pad] as const
})
const last = computed(() => values.value.at(-1)!)
const rows = computed(() => {
  const out: { tex: string; value: string; emphasis?: 'good' | 'bad' }[] = [
    { tex: `I(${RMAX})`, value: last.value.toPrecision(10) },
    { tex: '\\lim_{R\\to\\infty} I(R)', value: Number.isFinite(limit.value) ? limit.value.toPrecision(10) : '+∞ (diverges)', emphasis: Number.isFinite(limit.value) ? 'good' : 'bad' },
  ]
  if (preset.value.tail && Number.isFinite(limit.value)) {
    out.push({ tex: '|\\lim - I(R)|', value: Math.abs(limit.value - last.value).toExponential(3) })
    out.push({ tex: '\\text{proved tail bound}', value: preset.value.tail(RMAX, param.value).toExponential(3) })
  }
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
    <Plot :x="{ min: 1, max: RMAX, scale: 'log', label: preset.rLabel }" :y="{ min: yRange[0], max: yRange[1], label: 'I(R)' }" :height="320" label="Truncated integrals">
      <PlotRule v-if="Number.isFinite(limit)" :y="limit" label="limit" color="var(--c3)" />
      <PlotSeries :data="upper" mode="line" color="var(--c4)" :width="1.2" />
      <PlotSeries :data="lower" mode="line" color="var(--c4)" :width="1.2" />
      <PlotSeries :data="series" mode="line" color="var(--c1)" :width="2.2" />
    </Plot>
    <Readout :rows="rows" style="margin-top: 0.6rem" />
    <template #controls>
      <Slider v-if="preset.param" v-model="param" :label="preset.param.label" :min="preset.param.min" :max="preset.param.max" :step="preset.param.step" :digits="2" />
    </template>
    <template #caption>
      Blue: the truncated integral as the cut-off R grows (log axis). Green: the limit, when it exists. Orange: limit ±
      the tail bound proved in the text. For ∫ sin x / x this is 2/R: the integral converges, slowly and with
      oscillations. Its absolute version grows like (2/π) log R, a straight line on this axis, so the convergence is
      only conditional. Move p across 1 to see the p-integrals switch between convergence and divergence.
    </template>
  </Figure>
</template>
