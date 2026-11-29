<script setup lang="ts">
/** f_n (with two earlier terms faded), the limit f, and the band f ± ‖f_n − f‖∞. */
import { computed, ref } from 'vue'
import { Figure, Plot, PlotBand, PlotFunction, Readout, Slider, Tex } from '@/viz'
import { presets } from '../model'

const selected = ref('power01')
const preset = computed(() => presets.find((p) => p.id === selected.value)!)
const n = ref(8)
const sup = computed(() => preset.value.supExact(n.value))
const fn = (k: number) => (x: number) => preset.value.fn(k, x)
const earlier = computed(() => [Math.max(1, Math.floor(n.value / 4)), Math.max(1, Math.floor(n.value / 2))])
const rows = computed(() => {
  const p = preset.value
  const out: { tex: string; value: string; emphasis?: 'good' | 'bad' }[] = [
    { tex: '\\|f_n - f\\|_\\infty', value: `${sup.value.toPrecision(6)}${p.id === 'power01' ? ' (sup, not attained)' : ''}`, emphasis: p.uniform ? 'good' : 'bad' },
    { tex: '\\text{uniform?}', value: p.uniform ? 'yes: ‖fₙ − f‖∞ → 0' : 'no: ‖fₙ − f‖∞ does not tend to 0' },
  ]
  if (p.integral) out.push({ tex: '\\int f_n \;\\to\; \\int f\\,?', value: `${p.integral(n.value).toPrecision(6)} vs ${p.limitIntegral!.toPrecision(6)}` })
  return out
})
const bandTop = computed(() => (selected.value === 'power01' ? 1 : sup.value))
</script>

<template>
  <Figure wide>
    <div class="chips" style="margin-bottom: 0.8rem">
      <button v-for="p in presets" :key="p.id" class="chip" :class="{ active: selected === p.id }" type="button" @click="selected = p.id">
        <Tex :tex="p.tex" />
      </button>
    </div>
    <Plot :x="{ min: preset.domain[0], max: preset.domain[1], label: 'x' }" :y="{ min: preset.view[0], max: preset.view[1] }" :height="320" label="Sequence of functions and its limit">
      <PlotBand v-if="preset.id !== 'exp'" :y0="-bandTop" :y1="bandTop" color="var(--c3)" :opacity="0.12" />
      <PlotFunction v-for="k in earlier" :key="k" :f="fn(k)" color="var(--c1)" :width="1" />
      <PlotFunction :f="preset.limit" :breaks="preset.id === 'power01'" color="var(--ink)" :width="2.4" />
      <PlotFunction :f="fn(n)" :samples="1600" color="var(--c2)" :width="2" />
    </Plot>
    <Readout :rows="rows" style="margin-top: 0.6rem" />
    <p class="muted" style="font-size: 0.86rem">{{ preset.note }}</p>
    <template #controls>
      <Slider v-model="n" label="n" :min="1" :max="120" />
    </template>
    <template #caption>
      Black: the pointwise limit f. Red: fₙ, with f<sub>n/4</sub> and f<sub>n/2</sub> faded. Green band: the strip of
      half-width ‖fₙ − f‖∞ around the zero limit. Uniform convergence means that the whole graph of fₙ eventually lies
      in an arbitrarily thin strip around the graph of f, not just that each point eventually gets close. The sup
      norms shown are exact (derived in closed form, and tested numerically).
    </template>
  </Figure>
</template>
