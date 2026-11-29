<script setup lang="ts">
/**
 * Brownian motion started at z exits the disc at a random point; its distribution is the Poisson kernel
 * P(z, ·)/2π, the harmonic measure seen from z. Simulated by walk on spheres.
 */
import { computed, ref } from 'vue'
import { c, type C, format } from '@/numerics/complex'
import { arcPoints, Figure, Plane, PlanePath, PlanePoint, Plot, PlotSeries, Readout, square } from '@/viz'
import { exitAngle, exitHistogram, poissonKernel, rng } from '../model'

const z = ref<C>(c(0.45, 0.3))
const seed = ref(1)
const N = 6000
const BINS = 36
const hist = computed(() => exitHistogram(z.value, N, BINS, seed.value))
const w = (2 * Math.PI) / BINS
const histData = computed(() => hist.value.density.flatMap((d, k) => [[k * w, d], [(k + 1) * w, d]] as const))
const exact = computed(() => Array.from({ length: 361 }, (_, k) => [(2 * Math.PI * k) / 360, poissonKernel(z.value, (2 * Math.PI * k) / 360) / (2 * Math.PI)] as const))
const yMax = computed(() => Math.max(...exact.value.map(([, v]) => v), ...hist.value.density) * 1.15)

/** A few exit points to draw (separate stream so the picture is stable under small moves). */
const dots = computed(() => {
  const r = rng(seed.value + 1000)
  return Array.from({ length: 400 }, () => {
    const t = exitAngle(z.value, r).theta
    return c(Math.cos(t), Math.sin(t))
  })
})
const unit = arcPoints(c(), 1, 0, 2 * Math.PI, 160)
const rows = computed(() => [
  { tex: '\\text{mean exit point}', value: format(hist.value.meanExit, 3) },
  { tex: 'z', value: format(z.value, 3), emphasis: 'good' as const },
  { tex: '\\text{mean number of jumps}', value: hist.value.meanSteps.toFixed(1) },
])
</script>

<template>
  <Figure wide>
    <div class="two">
      <div>
        <p class="pane-title">drag the starting point z; dots: 400 exit positions</p>
        <Plane imag-unit="i" :view="square(1.12)" :grid="false" :ticks="false" :axes="false" label="Exit positions from the disc">
          <template #default="{ X, Y }">
            <PlanePath :points="unit" style="stroke: var(--ink); stroke-width: 1.5; fill: var(--c1); fill-opacity: 0.05" />
            <circle v-for="(p, k) in dots" :key="k" :cx="X(p.re * 1.04)" :cy="Y(p.im * 1.04)" r="2.2" class="dot" />
            <PlanePoint v-model="z" :radius="6.5" color="var(--c4)" label="z" />
          </template>
        </Plane>
      </div>
      <div>
        <p class="pane-title">density of the exit angle: histogram of {{ N }} walks, and P(z, e<sup>iθ</sup>)/2π</p>
        <Plot :x="{ min: 0, max: 2 * Math.PI, label: 'θ' }" :y="{ min: 0, max: yMax }" :width="480" :height="300" label="Exit-angle histogram and Poisson kernel">
          <PlotSeries :data="histData" mode="line" color="var(--c3)" :width="1.6" />
          <PlotSeries :data="exact" mode="line" color="var(--c2)" :width="2" />
        </Plot>
        <Readout :rows="rows" style="margin-top: 0.6rem" />
        <button class="btn" type="button" style="margin-top: 0.5rem" @click="seed++">new sample</button>
      </div>
    </div>
    <template #caption>
      Each walk jumps to a uniformly random point of the largest circle around its position inside 𝔻, until it is
      within 10⁻⁴ of the boundary (walk on spheres). By the rotation invariance of Brownian motion this samples its
      exit position exactly, up to the stopping tolerance. Move z towards the boundary: the exits concentrate in a
      narrow arc, and P(z, ·) becomes a spike.
    </template>
  </Figure>
</template>

<style scoped>
.pane-title {
  margin: 0 0 0.4rem;
  font-size: 0.8rem;
  color: var(--muted);
}
.dot {
  fill: var(--c3);
  opacity: 0.5;
}
</style>
