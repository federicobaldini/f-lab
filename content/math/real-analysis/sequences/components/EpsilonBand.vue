<script setup lang="ts">
/**
 * ε–N: choose ε, see the band (L − ε, L + ε), the N(ε) from the proof, and the terms outside the band.
 * The observed N (checked up to a finite horizon) is never larger than the proven one.
 */
import { computed, ref } from 'vue'
import { type Datum, Figure, Plot, PlotBand, PlotRule, PlotSeries, Readout, Slider, Tex } from '@/viz'
import { observedN, presets } from '../model'

const convergent = presets.filter((p) => p.limit !== null)
const selected = ref('alt-harmonic')
const preset = computed(() => convergent.find((p) => p.id === selected.value)!)
const logEps = ref(-1)
const eps = computed(() => 10 ** logEps.value)
const L = computed(() => preset.value.limit!)
const Nproof = computed(() => preset.value.proofN!(eps.value))
const horizon = computed(() => Nproof.value + 20_000)
const Nobs = computed(() => observedN(preset.value.a, L.value, eps.value, horizon.value))
const nMax = computed(() => Math.max(40, Math.min(3000, Math.ceil(Nproof.value * 1.35))))

const data = computed(() => {
  const inside: Datum[] = []
  const outside: Datum[] = []
  for (let n = 1; n <= nMax.value; n++) {
    const v = preset.value.a(n)
    ;(Math.abs(v - L.value) < eps.value ? inside : outside).push([n, v])
  }
  return { inside, outside }
})
const dense = computed(() => nMax.value > 400)
const rows = computed(() => [
  { tex: 'L', value: `${preset.value.limitTex === 'e' ? 'e = ' : preset.value.limitTex === '\\pi^2/6' ? 'π²/6 = ' : ''}${L.value.toPrecision(10)}` },
  { tex: '\\varepsilon', value: eps.value.toPrecision(3) },
  { tex: 'N(\\varepsilon)\\ \\text{(proof)}', value: String(Nproof.value), emphasis: 'good' as const },
  { tex: 'N\\ \\text{(observed up to } n = ' + horizon.value + ')', value: String(Nobs.value) },
  { tex: '\\#\\{n : |a_n - L| \\ge \\varepsilon\\}', value: `${data.value.outside.length}${nMax.value < horizon.value ? ' (in the plotted range)' : ''}` },
])
</script>

<template>
  <Figure wide>
    <div class="chips" style="margin-bottom: 0.8rem">
      <button v-for="p in convergent" :key="p.id" class="chip" :class="{ active: selected === p.id }" type="button" @click="selected = p.id">
        <Tex :tex="`a_n = ${p.tex}`" />
      </button>
    </div>
    <Plot :x="{ min: 0, max: nMax, integer: true, label: 'n' }" :y="{ min: preset.view[0], max: preset.view[1], label: 'aₙ' }" label="Sequence with ε-band">
      <PlotBand :y0="L - eps" :y1="L + eps" :from="Nproof" />
      <PlotBand :y0="L - eps" :y1="L + eps" color="var(--c3)" :opacity="0.06" />
      <PlotRule :y="L" :label="`L`" color="var(--c3)" />
      <PlotRule :x="Nproof" :label="`N(ε) = ${Nproof}`" color="var(--c3)" />
      <PlotSeries :data="data.inside" :mode="dense ? 'line' : 'points'" color="var(--c1)" :radius="2.6" :width="1" />
      <PlotSeries :data="data.outside" mode="points" color="var(--c2)" :radius="dense ? 1.8 : 3" />
    </Plot>
    <div class="two" style="margin-top: 0.6rem">
      <Readout :rows="rows" />
      <div class="muted" style="font-size: 0.86rem">
        <p style="margin: 0 0 0.4rem">Estimate used in the proof: <Tex :tex="preset.proofTex!" /></p>
        <p style="margin: 0">
          Red terms lie outside the band. Every term from the proven N(ε) on is inside it. The computer can only check
          finitely many terms, so the observed N is evidence and the proof is the guarantee.
        </p>
      </div>
    </div>
    <template #controls>
      <Slider v-model="logEps" label="log₁₀ ε" :min="-3" :max="-0.3" :step="0.05" :digits="2" />
    </template>
    <template #caption>
      Convergence means: whatever ε you choose, there is an index after which <em>all</em> terms stay in the band
      (L − ε, L + ε). Shrinking ε moves N(ε) to the right, but it always exists.
    </template>
  </Figure>
</template>
