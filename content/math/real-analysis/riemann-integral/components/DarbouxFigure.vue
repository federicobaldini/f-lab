<script setup lang="ts">
/** Upper and lower Darboux sums on the uniform partition into n pieces, computed exactly. */
import { computed, ref } from 'vue'
import { cantorLevel } from '@/numerics/cantor'
import { thomaePoints } from '@/numerics/thomae'
import { type Datum, Figure, Plot, PlotBand, PlotFunction, PlotSeries, Readout, Slider, Tex } from '@/viz'
import { darbouxSums, presets } from '../model'

const selected = ref('square')
const preset = computed(() => presets.find((p) => p.id === selected.value)!)
const logN = ref(1)
const n = computed(() => Math.max(1, Math.round(10 ** logN.value)))
const sums = computed(() => darbouxSums(preset.value, n.value))
const drawBoxes = computed(() => n.value <= 300)
const thomae = thomaePoints(40) as Datum[]
const cantorSegments = cantorLevel(6)
const rows = computed(() => [
  { tex: 'n', value: String(n.value) },
  { tex: 'U(f, P_n)', value: sums.value.upper.toFixed(6) },
  { tex: 'L(f, P_n)', value: sums.value.lower.toFixed(6) },
  { tex: 'U - L', value: (sums.value.upper - sums.value.lower).toExponential(3), emphasis: preset.value.integral === null ? ('bad' as const) : ('good' as const) },
  { tex: '\\int_0^1 f', value: preset.value.integral === null ? 'does not exist (U − L = 1 for every partition)' : preset.value.integral.toFixed(6) },
])
</script>

<template>
  <Figure wide>
    <div class="chips" style="margin-bottom: 0.8rem">
      <button v-for="p in presets" :key="p.id" class="chip" :class="{ active: selected === p.id }" type="button" @click="selected = p.id">
        <Tex :tex="p.tex" />
      </button>
    </div>
    <Plot :x="{ min: 0, max: 1, label: 'x' }" :y="{ min: -0.05, max: 1.1 }" :height="320" label="Upper and lower Darboux sums">
      <template v-if="drawBoxes">
        <PlotBand v-for="([lo, hi], k) in sums.ranges" :key="'u' + k" :x0="k / n" :x1="(k + 1) / n" :y0="0" :y1="hi" color="var(--c4)" :opacity="0.22" />
        <PlotBand v-for="([lo], k) in sums.ranges" :key="'l' + k" :x0="k / n" :x1="(k + 1) / n" :y0="0" :y1="lo" color="var(--c1)" :opacity="0.35" />
      </template>
      <PlotFunction v-if="preset.f" :f="preset.f" :samples="1200" :breaks="preset.kind === 'step'" color="var(--ink)" :width="1.6" />
      <PlotSeries v-if="preset.kind === 'thomae'" :data="thomae" color="var(--ink)" :radius="1.6" />
      <template v-if="preset.kind === 'cantor'">
        <PlotFunction v-for="([a, b], k) in cantorSegments" :key="k" :f="() => 1" :from="a" :to="b" :samples="2" color="var(--ink)" :width="2" />
      </template>
      <template v-if="preset.kind === 'dirichlet'">
        <PlotFunction :f="() => 1" color="var(--ink)" :width="1.2" />
        <PlotFunction :f="() => 0" color="var(--ink)" :width="1.2" />
      </template>
    </Plot>
    <div class="two" style="margin-top: 0.6rem">
      <Readout :rows="rows" />
      <p class="muted" style="font-size: 0.86rem; margin: 0">{{ preset.note }}</p>
    </div>
    <template #controls>
      <Slider v-model="logN" label="pieces log₁₀ n" :min="0" :max="3.4" :step="0.02" :digits="2" />
    </template>
    <template #caption>
      Orange: the upper sum, built on sup f over each piece. Blue: the lower sum, built on inf f. f is integrable exactly
      when U − L can be made as small as we like. The sums are computed exactly: for Thomae's function the sup over
      [k/n, (k+1)/n] is 1/q for the smallest denominator q of a fraction in it, and for 1<sub>C</sub> whether a piece
      meets the Cantor set is decided in exact rational arithmetic. Rectangles are drawn for n ≤ 300.
    </template>
  </Figure>
</template>
