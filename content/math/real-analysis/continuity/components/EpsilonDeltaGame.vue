<script setup lang="ts">
/**
 * You choose ε, the figure answers with the largest δ. Top: the ε-band around f(x₀) and the δ-window.
 * Bottom: δ(ε, x₀) as a function of x₀ — uniform continuity means this profile stays away from 0.
 */
import { computed, ref, watch } from 'vue'
import { type Datum, Figure, Plot, PlotBand, PlotFunction, PlotRule, PlotSeries, Readout, Slider, Tex } from '@/viz'
import { deltaProfile, numericDelta, presets } from '../model'

const selected = ref('square')
const preset = computed(() => presets.find((p) => p.id === selected.value)!)
const x0 = ref(1.2)
const logEps = ref(-0.5)
const eps = computed(() => 10 ** logEps.value)
watch(selected, () => {
  const [a, b] = preset.value.domain
  x0.value = +(a + 0.6 * (b - a)).toFixed(3)
})
const y0 = computed(() => preset.value.f(x0.value))
const delta = computed(() =>
  preset.value.exactDelta ? preset.value.exactDelta(x0.value, eps.value) : numericDelta(preset.value.f, x0.value, eps.value, preset.value.domain),
)
const profile = computed(() => deltaProfile(preset.value, eps.value))
const finiteProfile = computed<Datum[]>(() => profile.value.map(([x, d]) => [x, Number.isFinite(d) ? d : NaN]))
const profileMax = computed(() => {
  const ds = profile.value.map(([, d]) => d).filter(Number.isFinite)
  return ds.length ? Math.max(...ds) * 1.15 || 1 : 1
})
const infDelta = computed(() => Math.min(...profile.value.map(([, d]) => d)))
const fmt = (d: number) => (d === Infinity ? '∞ (every δ works)' : d === 0 ? '0 — no δ works' : d.toPrecision(5))
const rows = computed(() => [
  { tex: 'x_0,\\ f(x_0)', value: `${x0.value.toFixed(3)}, ${y0.value.toFixed(5)}` },
  { tex: '\\varepsilon', value: eps.value.toPrecision(3) },
  { tex: '\\delta_{\\max}(\\varepsilon, x_0)', value: `${fmt(delta.value)}${preset.value.exactDelta ? '  (exact formula)' : '  (numerical)'}`, emphasis: delta.value > 0 ? ('good' as const) : ('bad' as const) },
  { tex: '\\inf_{x_0} \\delta(\\varepsilon, x_0)\\ \\text{(on the grid)}', value: fmt(infDelta.value) },
])
const [dLo, dHi] = [computed(() => x0.value - (Number.isFinite(delta.value) ? delta.value : 1e9)), computed(() => x0.value + (Number.isFinite(delta.value) ? delta.value : 1e9))]
</script>

<template>
  <Figure wide>
    <div class="chips" style="margin-bottom: 0.8rem">
      <button v-for="p in presets" :key="p.id" class="chip" :class="{ active: selected === p.id }" type="button" @click="selected = p.id">
        <Tex :tex="p.tex" />
      </button>
    </div>
    <Plot :x="{ min: preset.domain[0], max: preset.domain[1], label: 'x' }" :y="{ min: preset.view[0], max: preset.view[1], label: 'f(x)' }" :height="300" label="ε–δ game">
      <PlotBand :y0="y0 - eps" :y1="y0 + eps" color="var(--c3)" :opacity="0.14" />
      <PlotBand v-if="delta > 0" :x0="dLo" :x1="dHi" color="var(--c1)" :opacity="0.12" />
      <PlotFunction :f="preset.f" :samples="2400" :breaks="selected === 'sign'" />
      <PlotRule :x="x0" label="x₀" color="var(--ink-2)" />
      <PlotSeries :data="[[x0, y0]]" color="var(--c2)" :radius="5" />
    </Plot>
    <p class="pane-title">δ(ε, x₀) across the domain — uniformly continuous ⇔ bounded away from 0</p>
    <Plot :x="{ min: preset.domain[0], max: preset.domain[1], label: 'x₀' }" :y="{ min: 0, max: profileMax }" :height="150" label="δ profile">
      <PlotSeries :data="finiteProfile" mode="both" color="var(--c1)" :radius="1.8" :width="1.4" />
      <PlotRule :x="x0" color="var(--ink-2)" />
    </Plot>
    <div class="two" style="margin-top: 0.6rem">
      <Readout :rows="rows" />
      <p class="muted" style="font-size: 0.86rem; margin: 0">
        <strong>{{ preset.continuous ? 'Continuous' : 'Not continuous' }}, {{ preset.uniformlyContinuous ? 'uniformly continuous' : 'not uniformly continuous' }}.</strong>
        {{ preset.why }}
      </p>
    </div>
    <template #controls>
      <Slider v-model="x0" label="x₀" :min="preset.domain[0]" :max="preset.domain[1]" :step="0.001" :digits="3" />
      <Slider v-model="logEps" label="log₁₀ ε" :min="-3" :max="0.3" :step="0.05" :digits="2" />
    </template>
    <template #caption>
      Continuity at x₀ is a game: you choose ε (the green band), and a δ must exist such that the graph over
      (x₀ − δ, x₀ + δ) (the blue window) stays inside the band. The figure computes the <em>largest</em> such δ, exactly
      where a formula is known and otherwise on a grid of 2·10⁵ points, so a failure narrower than one grid step could be
      missed. The lower plot repeats the game at every x₀.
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
