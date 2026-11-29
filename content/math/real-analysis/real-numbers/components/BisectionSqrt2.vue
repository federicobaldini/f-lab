<script setup lang="ts">
/** Nested dyadic intervals [a_k, b_k] with a_k² < 2 ≤ b_k²: all endpoints rational, intersection {√2}. */
import { computed, ref } from 'vue'
import { Figure, NumberLine, Slider } from '@/viz'
import { bisectSqrt2 } from '../model'

const steps = ref(6)
const all = computed(() => bisectSqrt2(steps.value))
const current = computed(() => all.value.at(-1)!)
const shown = computed(() => all.value.slice(-9))
const zoom = computed(() => {
  const w = current.value.b - current.value.a
  return [current.value.a - 0.6 * w, current.value.b + 0.6 * w] as const
})
const frac = (p: number, k: number) => (k === 0 ? `${p}` : `${p}/2^${k}`)
const digits = computed(() => Math.min(16, Math.max(4, Math.ceil(current.value.k * 0.31) + 3)))
</script>

<template>
  <Figure>
    <p class="pane-title">the intervals on [1, 2] (last {{ shown.length }} shown, newest at the bottom)</p>
    <NumberLine :min="0.95" :max="2.05" :ticks="10" :height="40 + 9 * shown.length" label="Nested intervals on [1, 2]">
      <template #default="{ X, y }">
        <line
          v-for="(I, j) in shown"
          :key="I.k"
          :x1="X(I.a)"
          :x2="X(I.b)"
          :y1="y - 8 - 9 * (shown.length - 1 - j)"
          :y2="y - 8 - 9 * (shown.length - 1 - j)"
          stroke="var(--c1)"
          :stroke-opacity="0.35 + (0.65 * (j + 1)) / shown.length"
          stroke-width="5"
        />
        <line :x1="X(Math.SQRT2)" :x2="X(Math.SQRT2)" :y1="y - 12 - 9 * shown.length" :y2="y + 4" stroke="var(--c2)" stroke-dasharray="3 3" />
      </template>
    </NumberLine>
    <p class="pane-title">zoom on [a<sub>{{ current.k }}</sub>, b<sub>{{ current.k }}</sub>] (width 2<sup>−{{ current.k }}</sup>)</p>
    <NumberLine :min="zoom[0]" :max="zoom[1]" :ticks="4" :labels="false" :height="46" label="Zoom on the current interval">
      <template #default="{ X, y }">
        <line :x1="X(current.a)" :x2="X(current.b)" :y1="y" :y2="y" stroke="var(--c1)" stroke-width="6" />
        <circle :cx="X(Math.SQRT2)" :cy="y" r="4.5" fill="var(--c2)" />
        <text :x="X(Math.SQRT2)" :y="y - 10" text-anchor="middle" class="nl-label" fill="var(--c2)">√2</text>
      </template>
    </NumberLine>
    <table class="steps">
      <thead>
        <tr><th>k</th><th>a<sub>k</sub></th><th>b<sub>k</sub></th><th>decimal a<sub>k</sub></th></tr>
      </thead>
      <tbody>
        <tr v-for="I in all.slice(-5)" :key="I.k">
          <td>{{ I.k }}</td>
          <td>{{ frac(I.pa, I.k) }}</td>
          <td>{{ frac(I.pb, I.k) }}</td>
          <td>{{ I.a.toFixed(digits) }}</td>
        </tr>
      </tbody>
    </table>
    <template #controls>
      <Slider v-model="steps" label="steps k" :min="0" :max="25" />
    </template>
    <template #caption>
      Each step keeps the half [a, b] with a² &lt; 2 ≤ b². Every endpoint is a rational number p/2<sup>k</sup>, and the
      lengths halve. The intersection of all the intervals is the single point √2, which is irrational. So in ℚ these
      nested intervals have <em>empty</em> intersection, and the nested-interval property fails. All the arithmetic is
      exact integer arithmetic.
    </template>
  </Figure>
</template>

<style scoped>
.pane-title {
  margin: 0.2rem 0;
  font-size: 0.8rem;
  color: var(--muted);
}
.nl-label {
  font: italic 14px var(--font-prose);
}
.steps {
  margin-top: 0.6rem;
  border-collapse: collapse;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  width: 100%;
  display: block;
  overflow-x: auto;
}
.steps th,
.steps td {
  text-align: left;
  padding: 0.2rem 0.8rem 0.2rem 0;
  border-bottom: 1px solid var(--line);
  white-space: nowrap;
}
.steps th {
  font-family: var(--font-ui);
  color: var(--muted);
  font-weight: 500;
}
</style>
