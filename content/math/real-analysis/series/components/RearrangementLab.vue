<script setup lang="ts">
/** Riemann's greedy rearrangement: steer the partial sums to any target t. */
import { computed, ref } from 'vue'
import { type Datum, Figure, Plot, PlotRule, PlotSeries, Readout, Slider, Tex } from '@/viz'
import { greedyRearrangement, presets } from '../model'

const selected = ref('alt-harmonic')
const preset = computed(() => presets.find((p) => p.id === selected.value)!)
const target = ref(1.5)
const logSteps = ref(4)
const steps = computed(() => Math.round(10 ** logSteps.value))
const r = computed(() => greedyRearrangement(preset.value.term, target.value, Math.max(steps.value, 300)))
const SHOW = 150
const head = computed(() => {
  const pos: Datum[] = []
  const neg: Datum[] = []
  const line: Datum[] = [[0, 0]]
  for (let k = 0; k < SHOW; k++) {
    const d: Datum = [k + 1, r.value.sums[k]!]
    line.push(d)
    ;(r.value.signs[k]! > 0 ? pos : neg).push(d)
  }
  return { pos, neg, line }
})
const yRange = computed(() => {
  const vals = head.value.line.map((d) => d[1]).concat([target.value, preset.value.sum])
  const lo = Math.min(...vals)
  const hi = Math.max(...vals)
  const pad = 0.12 * (hi - lo || 1)
  return [lo - pad, hi + pad] as const
})
const error = computed<Datum[]>(() => {
  const out: Datum[] = []
  const n = steps.value
  for (let j = 0; j <= 160; j++) {
    const k = Math.max(1, Math.round(10 ** ((j / 160) * Math.log10(n))))
    out.push([k, Math.abs(r.value.sums[k - 1]! - target.value)])
  }
  return out
})
const final = computed(() => r.value.sums[steps.value - 1]!)
const stalled = computed(() => {
  const half = greedyRearrangement(preset.value.term, target.value, Math.max(150, Math.floor(steps.value / 2)))
  return half.negativesUsed === r.value.negativesUsed || half.positivesUsed === r.value.positivesUsed
})
const pringsheim = computed(() => Math.LN2 + 0.5 * Math.log(r.value.positivesUsed / r.value.negativesUsed))
const rows = computed(() => {
  const rows = [
    { tex: 't', value: target.value.toFixed(4) },
    { tex: `S_{${steps.value}}`, value: final.value.toFixed(8) },
    { tex: '|S - t|', value: Math.abs(final.value - target.value).toExponential(2), emphasis: stalled.value ? ('bad' as const) : ('good' as const) },
    { tex: '\\#\\,\\text{positive terms used}', value: String(r.value.positivesUsed) },
    { tex: '\\#\\,\\text{negative terms used}', value: `${r.value.negativesUsed}${stalled.value ? ' (stopped growing: not a rearrangement)' : ''}` },
    { tex: '\\text{natural-order sum}', value: preset.value.sum.toFixed(8) },
  ]
  if (selected.value === 'alt-harmonic') rows.push({ tex: '\\log 2 + \\tfrac12\\log(P/N)', value: pringsheim.value.toFixed(6) })
  return rows
})
</script>

<template>
  <Figure wide>
    <div class="chips" style="margin-bottom: 0.8rem">
      <button v-for="p in presets" :key="p.id" class="chip" :class="{ active: selected === p.id }" type="button" @click="selected = p.id">
        <Tex :tex="p.tex" />
        <span class="muted" style="margin-left: 0.3rem">{{ p.absolutelyConvergent ? 'absolute' : 'conditional' }}</span>
      </button>
    </div>
    <div class="two">
      <div>
        <p class="pane-title">partial sums of the rearranged series (first {{ SHOW }} terms)</p>
        <Plot :x="{ min: 0, max: SHOW, integer: true, label: 'k' }" :y="{ min: yRange[0], max: yRange[1], label: 'Sₖ' }" :height="300" label="Partial sums of the rearrangement">
          <PlotRule :y="target" label="t" color="var(--c3)" />
          <PlotRule :y="preset.sum" label="natural sum" color="var(--muted)" />
          <PlotSeries :data="head.line" mode="line" color="var(--line-strong)" :width="1" />
          <PlotSeries :data="head.pos" color="var(--c1)" :radius="2.6" />
          <PlotSeries :data="head.neg" color="var(--c2)" :radius="2.6" />
        </Plot>
      </div>
      <div>
        <p class="pane-title">error |Sₖ − t| (log–log)</p>
        <Plot :x="{ min: 1, max: steps, scale: 'log', label: 'k' }" :y="{ min: 1e-7, max: 10, scale: 'log' }" :height="300" label="Error of the rearrangement">
          <PlotSeries :data="error" mode="line" color="var(--c3)" :width="1.8" />
        </Plot>
      </div>
    </div>
    <Readout :rows="rows" style="margin-top: 0.8rem" />
    <template #controls>
      <Slider v-model="target" label="target t" :min="-2" :max="3" :step="0.01" :digits="2" />
      <Slider v-model="logSteps" label="terms 10^" :min="2.5" :max="5.5" :step="0.1" :digits="1" />
    </template>
    <template #caption>
      Blue dots are positive terms and red dots are negative terms, both taken in their original order: add positive
      terms while S ≤ t and negative terms while S &gt; t. For a conditionally convergent series this uses every term
      exactly once and reaches any target. For the absolutely convergent Σ(−1)<sup>n+1</sup>/n² the construction
      stalls. Try t = 1.5: after a while no further negative terms are used, so the result is not a rearrangement, and
      every genuine rearrangement sums to π²/12.
    </template>
  </Figure>
</template>

<style scoped>
.pane-title {
  margin: 0 0 0.3rem;
  font-size: 0.8rem;
  color: var(--muted);
}
</style>
