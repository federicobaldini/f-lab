<script setup lang="ts">
/**
 * Best approximation: ‖qα‖, the distance from qα to the nearest integer, for q = 1, …, Q. The records (values smaller
 * than every earlier one) fall exactly on the convergent denominators q_n, and each lies below the curve 1/q.
 */
import { computed, ref, shallowRef } from 'vue'
import { Figure, Plot, PlotFunction, PlotRule, PlotSeries, Readout, Slider } from '@/viz'
import { approximationRecords, type CFPreset, convergents, presets } from '../model'

const choices: CFPreset[] = [presets.sqrt2, presets.phi, presets.e, presets.pi, presets.sqrt61]
const pick = shallowRef<CFPreset>(presets.pi)
const Q = ref(120)
const data = computed(() => approximationRecords(pick.value.alpha, Q.value))
const all = computed(() => data.value.map((d) => [d.q, d.dist] as const))
const records = computed(() => data.value.filter((d) => d.record).map((d) => [d.q, d.dist] as const))
const qs = computed(() => [...new Set(convergents(pick.value.as).map((c) => c.q))].filter((q) => q <= Q.value))
const yMin = computed(() => Math.min(1e-3, ...data.value.map((d) => d.dist).filter((v) => v > 0)) / 2)
const rows = computed(() => {
  const rec = records.value.map(([q]) => q)
  const same = rec.length === qs.value.length && rec.every((q, i) => q === qs.value[i])
  return [
    { tex: '\\text{records of } \\|q\\alpha\\|', value: rec.join(', ') },
    { tex: 'q_n \\le Q', value: qs.value.join(', '), emphasis: same ? ('good' as const) : ('bad' as const) },
  ]
})
</script>

<template>
  <Figure>
    <div class="chips">
      <button v-for="c in choices" :key="c.label" class="chip" :class="{ active: pick === c }" type="button" @click="pick = c">α = {{ c.label }}</button>
    </div>
    <Plot
      :x="{ min: 0, max: Q + 1, label: 'q', integer: true }"
      :y="{ min: yMin, max: 0.6, scale: 'log', label: '‖qα‖' }"
      :label="`Distance from q times ${pick.label} to the nearest integer for q up to ${Q}; records at q = ${records.map(([q]) => q).join(', ')}`"
    >
      <PlotRule v-for="q in qs" :key="q" :x="q" color="var(--c4)" />
      <PlotFunction :f="(q: number) => 1 / q" :from="1" color="var(--c2)" :width="1.4" />
      <PlotSeries :data="all" color="var(--muted)" :radius="1.8" />
      <PlotSeries :data="records" color="var(--c1)" :radius="4" />
    </Plot>
    <Readout :rows="rows" style="margin-top: 0.6rem" />
    <template #controls>
      <Slider v-model="Q" label="Q" :min="10" :max="400" />
    </template>
    <template #caption>
      Grey dots: ‖qα‖ for each q ≤ Q, on a logarithmic scale. Blue dots: the records, values smaller than every earlier
      one. Dashed lines: the convergent denominators q_n. The records sit exactly on the dashed lines (best approximation),
      and they all lie below the curve 1/q (Dirichlet). For π, nothing between q = 7 and q = 106 does better than 22/7, and
      113 is a deep record because the next quotient is a₄ = 292. For φ the records are the Fibonacci numbers, and they
      stay close to the curve: no number is approximated worse.
    </template>
  </Figure>
</template>
