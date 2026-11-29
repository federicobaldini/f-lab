<script setup lang="ts">
/** Γ(s) on (0, 5], computed as an integral, interpolating the factorials (n − 1)! — and log Γ is convex. */
import { computed, ref } from 'vue'
import { type Datum, Figure, Plot, PlotFunction, PlotSeries, Readout, Slider } from '@/viz'
import { gamma } from '../model'

const s = ref(2.5)
const factorials: Datum[] = [1, 2, 3, 4, 5].map((n) => [n, [1, 1, 2, 6, 24][n - 1]!])
const halves: Datum[] = [
  [0.5, Math.sqrt(Math.PI)],
  [1.5, Math.sqrt(Math.PI) / 2],
]
const rows = computed(() => [
  { tex: 's', value: s.value.toFixed(2) },
  { tex: '\\Gamma(s)', value: gamma(s.value).toPrecision(10) },
  { tex: '\\Gamma(s+1) / (s\\,\\Gamma(s))', value: (gamma(s.value + 1) / (s.value * gamma(s.value))).toFixed(12) },
])
</script>

<template>
  <Figure>
    <div class="two">
      <Plot :x="{ min: 0, max: 5, label: 's' }" :y="{ min: 0, max: 26, label: 'Γ(s)' }" :height="260" label="Gamma function">
        <PlotFunction :f="gamma" :from="0.12" :to="5" :samples="160" color="var(--c1)" :width="2.2" />
        <PlotSeries :data="factorials" color="var(--c2)" :radius="4" />
        <PlotSeries :data="halves" color="var(--c3)" :radius="4" />
        <PlotSeries :data="[[s, gamma(s)]]" color="var(--ink)" :radius="4.5" />
      </Plot>
      <Plot :x="{ min: 0, max: 5, label: 's' }" :y="{ min: -1, max: 3.4, label: 'log Γ(s)' }" :height="260" label="log Gamma is convex">
        <PlotFunction :f="(t: number) => Math.log(gamma(t))" :from="0.12" :to="5" :samples="160" color="var(--c5)" :width="2.2" />
      </Plot>
    </div>
    <Readout :rows="rows" style="margin-top: 0.6rem" />
    <template #controls>
      <Slider v-model="s" label="s" :min="0.15" :max="4.9" :step="0.01" :digits="2" />
    </template>
    <template #caption>
      Every value is computed from the definition Γ(s) = ∫₀<sup>∞</sup> t<sup>s−1</sup>e<sup>−t</sup> dt by
      quadrature, with no special-function library. Red: Γ(n) = (n − 1)!. Green: Γ(1/2) = √π and Γ(3/2) = √π/2. Right: log Γ is convex. By the
      Bohr–Mollerup theorem, Γ is the only log-convex function on (0, ∞) with Γ(1) = 1 and Γ(s + 1) = sΓ(s).
    </template>
  </Figure>
</template>
