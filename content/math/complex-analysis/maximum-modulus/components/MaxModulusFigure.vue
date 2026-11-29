<script setup lang="ts">
/**
 * The landscape of |f| (bands of log₂|f|) and a draggable circle. For holomorphic f the value at
 * the centre never exceeds the maximum on the circle; the non-holomorphic bump shows the opposite.
 */
import { computed, ref } from 'vue'
import { c, type C } from '@/numerics/complex'
import { arcPoints, Figure, Plane, PlanePath, PlanePoint, Plot, PlotRule, PlotSeries, Readout, Slider, square, Tex } from '@/viz'
import { circleStats, modulusPresets } from '../model'

const selected = ref('cubic')
const preset = computed(() => modulusPresets.find((p) => p.id === selected.value)!)
const z0 = ref<C>(c(0.3, 0.2))
const r = ref(0.6)
const VIEW = 1.8
const CELLS = 48

const cells = computed(() => {
  const h = (2 * VIEW) / CELLS
  const out: { x: number; y: number; o: number }[] = []
  for (let i = 0; i < CELLS; i++) {
    for (let j = 0; j < CELLS; j++) {
      const z = c(-VIEW + (i + 0.5) * h, -VIEW + (j + 0.5) * h)
      const m = Math.hypot(preset.value.f(z).re, preset.value.f(z).im)
      const t = Math.log2(Math.max(m, 1e-300))
      out.push({ x: -VIEW + i * h, y: -VIEW + (j + 1) * h, o: 0.06 + 0.42 * (t - Math.floor(t)) })
    }
  }
  return { list: out, h }
})
const stats = computed(() => circleStats(preset.value.f, z0.value, r.value))
const circle = computed(() => arcPoints(z0.value, r.value, 0, 2 * Math.PI, 160))
const yMax = computed(() => Math.max(stats.value.max, stats.value.center) * 1.15 + 1e-9)
const ok = computed(() => stats.value.center <= stats.value.max + 1e-12)
const rows = computed(() => [
  { tex: '|f(z_0)|', value: stats.value.center.toPrecision(5) },
  { tex: '\\Big|\\frac1{2\\pi}\\int_0^{2\\pi}f(z_0+re^{it})\\,\\d t\\Big|', value: stats.value.meanOfF.toPrecision(5), emphasis: preset.value.holomorphic ? ('good' as const) : undefined },
  { tex: '\\frac1{2\\pi}\\int_0^{2\\pi}|f(z_0+re^{it})|\\,\\d t', value: stats.value.mean.toPrecision(5) },
  { tex: '\\max_{|z-z_0|=r}|f|', value: stats.value.max.toPrecision(5), emphasis: ok.value ? ('good' as const) : ('bad' as const) },
])
</script>

<template>
  <Figure wide>
    <div class="chips" style="margin-bottom: 0.7rem">
      <button v-for="p in modulusPresets" :key="p.id" class="chip" :class="{ active: selected === p.id }" type="button" @click="selected = p.id">
        <Tex :tex="p.tex" />
      </button>
    </div>
    <div class="two">
      <div>
        <p class="pane-title">bands of log₂|f| (each band one doubling); drag the centre z₀</p>
        <Plane imag-unit="i" :view="square(VIEW)" :grid="false" :ticks="1" label="Modulus landscape and a circle">
          <template #default="{ X, Y, scale }">
            <rect v-for="(q, k) in cells.list" :key="k" :x="X(q.x)" :y="Y(q.y)" :width="cells.h * scale + 0.5" :height="cells.h * scale + 0.5" class="cell" :style="{ fillOpacity: q.o }" />
            <PlanePath :points="circle" style="stroke: var(--c2); stroke-width: 2.2; fill: none" />
            <PlanePoint v-model="z0" :radius="6" color="var(--c4)" label="z₀" />
          </template>
        </Plane>
      </div>
      <div>
        <p class="pane-title">|f| along the circle, t ∈ [0, 1); dashed: |f(z₀)|</p>
        <Plot :x="{ min: 0, max: 1, label: 't' }" :y="{ min: 0, max: yMax }" :width="480" :height="300" label="Modulus along the circle">
          <PlotRule :y="stats.center" label="|f(z₀)|" color="var(--c4)" />
          <PlotSeries :data="stats.profile" mode="line" color="var(--c2)" :width="2" />
        </Plot>
        <Readout :rows="rows" style="margin-top: 0.6rem" />
      </div>
    </div>
    <template #controls>
      <Slider v-model="r" label="radius r" :min="0.05" :max="1.5" :step="0.01" :digits="2" />
    </template>
    <template #caption>
      For the holomorphic presets the red curve always reaches above the dashed line, wherever z₀ is and however small
      the circle: the average of f over the circle is exactly f(z₀), so |f| cannot be largest at the centre. The bump
      e<sup>−|z|²</sup> is smooth but not holomorphic, and at z₀ = 0 its centre value beats the whole circle.
    </template>
  </Figure>
</template>

<style scoped>
.pane-title {
  margin: 0 0 0.4rem;
  font-size: 0.8rem;
  color: var(--muted);
}
.cell {
  fill: var(--c1);
}
</style>
