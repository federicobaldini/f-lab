<script setup lang="ts">
/**
 * Upper and lower tail envelopes U_n = sup_{k≥n} a_k (decreasing) and L_n = inf_{k≥n} a_k (increasing).
 * Their limits are limsup and liminf. The number line shows the tail {a_k : n₀ ≤ k < n₀ + 600}.
 */
import { computed, ref } from 'vue'
import { type Datum, Figure, NumberLine, Plot, PlotRule, PlotSeries, Readout, Slider, Tex } from '@/viz'
import { presets, tailEnvelopes } from '../model'

const selected = ref('alt-one')
const preset = computed(() => presets.find((p) => p.id === selected.value)!)
const COUNT = 120
const HORIZON = 100_000
const env = computed(() => tailEnvelopes(preset.value.a, COUNT, HORIZON))
const terms = computed<Datum[]>(() => Array.from({ length: COUNT }, (_, k) => [k + 1, preset.value.a(k + 1)]))
const upper = computed<Datum[]>(() => [...env.value.upper].map((v, k) => [k + 1, v]))
const lower = computed<Datum[]>(() => [...env.value.lower].map((v, k) => [k + 1, v]))
const logStart = ref(0)
const start = computed(() => Math.round(10 ** logStart.value))
const tail = computed(() => Array.from({ length: 600 }, (_, j) => preset.value.a(start.value + j)))
const rows = computed(() => [
  { tex: '\\limsup a_n', value: preset.value.limsup.toPrecision(8) },
  { tex: '\\liminf a_n', value: preset.value.liminf.toPrecision(8) },
  { tex: '\\lim a_n', value: preset.value.limit === null ? 'does not exist (limsup ≠ liminf)' : preset.value.limit.toPrecision(8), emphasis: preset.value.limit === null ? ('bad' as const) : ('good' as const) },
])
</script>

<template>
  <Figure wide>
    <div class="chips" style="margin-bottom: 0.8rem">
      <button v-for="p in presets" :key="p.id" class="chip" :class="{ active: selected === p.id }" type="button" @click="selected = p.id">
        <Tex :tex="p.tex" />
      </button>
    </div>
    <Plot :x="{ min: 0, max: COUNT, integer: true, label: 'n' }" :y="{ min: preset.view[0], max: preset.view[1] }" label="Sequence with tail envelopes">
      <PlotRule :y="preset.limsup" label="limsup" color="var(--c2)" />
      <PlotRule v-if="preset.liminf !== preset.limsup" :y="preset.liminf" label="liminf" color="var(--c5)" />
      <PlotSeries :data="terms" color="var(--muted)" :radius="2.2" />
      <PlotSeries :data="upper" mode="line" color="var(--c2)" :width="2.2" />
      <PlotSeries :data="lower" mode="line" color="var(--c5)" :width="2.2" />
    </Plot>
    <p class="pane-title">the tail {a<sub>k</sub> : {{ start }} ≤ k &lt; {{ start + 600 }}} on the real line</p>
    <NumberLine :min="preset.view[0]" :max="preset.view[1]" :height="56" label="Tail of the sequence on the real line">
      <template #default="{ X, y }">
        <circle v-for="(v, k) in tail" :key="k" :cx="X(v)" :cy="y" r="3" fill="var(--c1)" fill-opacity="0.25" />
        <line :x1="X(preset.limsup)" :x2="X(preset.limsup)" :y1="y - 14" :y2="y + 6" stroke="var(--c2)" stroke-width="2" />
        <line :x1="X(preset.liminf)" :x2="X(preset.liminf)" :y1="y - 14" :y2="y + 6" stroke="var(--c5)" stroke-width="2" />
      </template>
    </NumberLine>
    <Readout :rows="rows" style="margin-top: 0.6rem" />
    <template #controls>
      <Slider v-model="logStart" label="tail starts at 10^" :min="0" :max="4" :step="0.1" :digits="1" />
    </template>
    <template #caption>
      The red curve is U<sub>n</sub> = sup<sub>k≥n</sub> a<sub>k</sub>: it can only decrease, so it converges, and its
      limit is limsup a<sub>n</sub>. The purple curve L<sub>n</sub> = inf<sub>k≥n</sub> a<sub>k</sub> increases to
      liminf a<sub>n</sub>. The sequence converges exactly when the two curves meet. Move the tail further out: the
      terms crowd around the subsequential limits, and the outermost of those are limsup and liminf. The envelopes are
      computed over the first 10⁵ terms.
    </template>
  </Figure>
</template>

<style scoped>
.pane-title {
  margin: 0.8rem 0 0.2rem;
  font-size: 0.8rem;
  color: var(--muted);
}
</style>
