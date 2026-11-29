<script setup lang="ts">
/**
 * The open cover U_x = (x − δ(x), x + δ(x)), δ(x) = a x + c, of [0, 1] (c > 0) or (0, 1] (c = 0),
 * and the greedy finite subcover. As c → 0 the number of sets needed grows like log(1/c).
 */
import { computed, ref } from 'vue'
import { Figure, NumberLine, Readout, Slider } from '@/viz'
import { greedySubcover } from '../model'

const a = ref(0.5)
const logC = ref(-2)
const zero = ref(false)
const c = computed(() => (zero.value ? 0 : 10 ** logC.value))
const logStart = ref(-3)
const start = computed(() => (zero.value ? 10 ** logStart.value : 0))
const cover = computed(() => greedySubcover(a.value, c.value, start.value, 400))
const ROW = 9
const shown = computed(() => cover.value.sets.slice(-24))
const lambda = computed(() => (1 + a.value) / (1 - a.value))
const rows = computed(() => [
  { tex: '\\delta(x)', value: zero.value ? `${a.value.toFixed(2)}·x   (a cover of (0, 1], not of [0, 1])` : `${a.value.toFixed(2)}·x + ${c.value.toExponential(1)}` },
  {
    tex: zero.value ? `\\#\\,\\text{sets to cover } [s, 1],\\ s = ${start.value.toExponential(0)}` : '\\#\\,\\text{sets in the greedy subcover}',
    value: String(cover.value.sets.length),
    emphasis: cover.value.covered ? ('good' as const) : ('bad' as const),
  },
  { tex: '\\lambda = \\tfrac{1+a}{1-a}', value: `${lambda.value.toFixed(3)}  (reach grows by this factor per set)` },
])
</script>

<template>
  <Figure>
    <NumberLine :min="-0.05" :max="1.05" :ticks="10" :height="40 + ROW * shown.length" label="Greedy finite subcover">
      <template #default="{ X, y }">
        <line
          v-for="(s, k) in shown"
          :key="k"
          :x1="X(Math.max(-0.05, s.x - s.delta))"
          :x2="X(Math.min(1.05, s.x + s.delta))"
          :y1="y - 10 - ROW * (shown.length - 1 - k)"
          :y2="y - 10 - ROW * (shown.length - 1 - k)"
          stroke="var(--c3)"
          stroke-width="5"
          stroke-opacity="0.75"
        />
        <line :x1="X(0)" :x2="X(1)" :y1="y" :y2="y" stroke="var(--c1)" stroke-width="3" />
        <circle :cx="X(0)" :cy="y" r="4" :fill="zero ? 'var(--surface)' : 'var(--c1)'" stroke="var(--c1)" stroke-width="2" />
        <circle :cx="X(1)" :cy="y" r="4" fill="var(--c1)" />
      </template>
    </NumberLine>
    <Readout :rows="rows" style="margin-top: 0.6rem" />
    <template #controls>
      <Slider v-model="a" label="a" :min="0.1" :max="0.9" :step="0.05" :digits="2" />
      <Slider v-if="!zero" v-model="logC" label="log₁₀ c" :min="-12" :max="-0.5" :step="0.1" :digits="1" />
      <Slider v-else v-model="logStart" label="log₁₀ s" :min="-12" :max="-0.5" :step="0.1" :digits="1" />
      <label class="control"><input v-model="zero" type="checkbox" /> c = 0: the set (0, 1]</label>
    </template>
    <template #caption>
      Every point x of the set gets an open interval of radius δ(x). The greedy choice moves from left to right, each
      time taking the set that contains the current point and reaches furthest right. With c &gt; 0 the set is [0, 1]
      and finitely many sets always suffice, though the count grows like log(1/c). With c = 0 the intervals cover only
      (0, 1]: covering [s, 1] takes more and more sets as s → 0, so no finite subfamily covers (0, 1]. (Only the last 24
      chosen sets are drawn.)
    </template>
  </Figure>
</template>
