<script setup lang="ts">
/**
 * y = aˣ and its mirror image y = log_a x across y = x, with the tangent at x₀ and its mirror.
 * The readout checks (aˣ)′ / aˣ = log a: the ratio does not depend on x₀, and equals 1 only for a = e.
 */
import { computed, ref } from 'vue'
import { Figure, Plane, PlanePath, PlanePoint, Readout, Slider, square, Tex, vec2, type Vec2 } from '@/viz'
import { E, slope } from '../model'

const presets = [
  { id: '2', a: 2, tex: 'a = 2' },
  { id: 'e', a: Math.E, tex: 'a = e' },
  { id: '10', a: 10, tex: 'a = 10' },
  { id: 'half', a: 0.5, tex: 'a = 1/2' },
]
const a = ref(2)
const x0 = ref(0.5)
const logA = computed(() => Math.log(a.value))
/** aˣ = exp(x log a), the definition in the text. */
const pow = (x: number) => E(x * logA.value)
const logBase = (y: number) => (y > 0 ? Math.log(y) / logA.value : NaN)

const R = 3
const xs = Array.from({ length: 301 }, (_, i) => -R + (2 * R * i) / 300)
const graph = computed<Vec2[]>(() => xs.map((x) => vec2(x, pow(x))))
const mirror = computed<Vec2[]>(() => graph.value.map((p) => vec2(p.y, p.x)))
const diagonal = [vec2(-R, -R), vec2(R, R)]

const y0 = computed(() => pow(x0.value))
const m = computed(() => slope(pow, x0.value))
const tangent = computed(() => [vec2(x0.value - 4, y0.value - 4 * m.value), vec2(x0.value + 4, y0.value + 4 * m.value)])
const tangentMirror = computed(() => tangent.value.map((p) => vec2(p.y, p.x)))

const fmt = (v: number) => (Math.abs(v) < 1e-12 ? '0' : v.toFixed(6))
const isE = computed(() => Math.abs(logA.value - 1) < 5e-3)
const rows = computed(() => [
  { tex: 'a^{x_0}', value: fmt(y0.value) },
  { tex: '(a^x)^\\prime(x_0)', value: fmt(m.value) },
  { tex: '(a^x)^\\prime(x_0)\\,/\\,a^{x_0}', value: fmt(m.value / y0.value) },
  { tex: '\\log a', value: fmt(logA.value), emphasis: isE.value ? ('good' as const) : undefined },
  { tex: '(\\log_a)^\\prime(a^{x_0}) = 1/(a^{x_0}\\log a)', value: fmt(1 / (y0.value * logA.value)) },
])
</script>

<template>
  <Figure>
    <div class="chips" style="margin-bottom: 0.8rem">
      <button v-for="p in presets" :key="p.id" class="chip" :class="{ active: Math.abs(a - p.a) < 1e-9 }" type="button" @click="a = p.a">
        <Tex :tex="p.tex" />
      </button>
    </div>
    <Plane :view="square(R)" :grid="1" clip label="Graph of a to the x, its mirror image log base a, and tangent lines">
      <PlanePath :points="diagonal" style="stroke: var(--muted); stroke-width: 1; stroke-dasharray: 4 4" />
      <PlanePath :points="tangentMirror" style="stroke: var(--c4); stroke-width: 1.2; stroke-dasharray: 5 3" />
      <PlanePath :points="tangent" style="stroke: var(--c4); stroke-width: 1.4" />
      <PlanePath :points="mirror" style="stroke: var(--c2); stroke-width: 2.2" />
      <PlanePath :points="graph" style="stroke: var(--c1); stroke-width: 2.6" />
      <PlanePoint :model-value="vec2(y0, x0)" fixed color="var(--c2)" />
      <PlanePoint :model-value="vec2(x0, y0)" fixed color="var(--ink)" label="x₀" />
    </Plane>
    <Readout :rows="rows" style="margin-top: 0.6rem" />
    <template #controls>
      <Slider v-model="a" label="base a" :min="0.2" :max="10" :step="0.01" :digits="3" />
      <Slider v-model="x0" label="x₀" :min="-2" :max="1.5" :step="0.01" :digits="2" />
    </template>
    <template #caption>
      Blue: y = a<sup>x</sup> = exp(x log a). Red: its inverse log<sub>a</sub>, the mirror image across the dashed
      diagonal. Orange: the tangent at x₀ and its mirror. Move x₀: the ratio slope / height stays equal to log a.
      Move a until the ratio is 1, at a = e ≈ 2.718. For a &lt; 1 the ratio is negative and the graph falls.
    </template>
  </Figure>
</template>
