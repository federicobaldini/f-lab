<script setup lang="ts">
/**
 * Pick a set, move a candidate bound b and a tolerance ε.
 * b is an upper bound iff b ≥ sup S; the band (sup S − ε, sup S] always contains an element of S.
 */
import { computed, ref } from 'vue'
import { Figure, NumberLine, Readout, Slider, Tex } from '@/viz'
import { presets } from '../model'

const selected = ref('one-minus')
const preset = computed(() => presets.find((p) => p.id === selected.value)!)
const b = ref(0.8)
const logEps = ref(-1) // ε = 10^logEps
const eps = computed(() => 10 ** logEps.value)
const witness = computed(() => preset.value.witness(eps.value))
const isUpper = computed(() => b.value >= preset.value.sup)
const counter = computed(() => (preset.value.elements ?? []).find((x) => x > b.value))

function choose(id: string) {
  selected.value = id
  const p = presets.find((q) => q.id === id)!
  b.value = +(p.sup - 0.25 * (p.view[1] - p.view[0]) * 0.5).toFixed(2)
}
const fmt = (x: number) => (Number.isFinite(x) ? x.toFixed(6).replace(/0+$/, '').replace(/\.$/, '').replace('-', '−') : '—')
const rows = computed(() => [
  { tex: 'b', value: `${fmt(b.value)}  ${isUpper.value ? '— an upper bound' : '— not an upper bound'}`, emphasis: isUpper.value ? ('good' as const) : ('bad' as const) },
  {
    tex: '\\exists\\, s \\in S,\\ s > b',
    value: isUpper.value ? 'no' : counter.value !== undefined ? `yes: s = ${fmt(counter.value)}` : 'yes (an element of the interval)',
  },
  { tex: '\\sup S', value: `${fmt(preset.value.sup)}${preset.value.maxAttained ? ' = max S' : ' (not attained)'}` },
  { tex: '\\inf S', value: `${fmt(preset.value.inf)}${preset.value.minAttained ? ' = min S' : ' (not attained)'}` },
  { tex: '\\varepsilon', value: eps.value.toExponential(1).replace('-', '−') },
  { tex: 's \\in S,\\ \\sup S - \\varepsilon < s \\le \\sup S', value: `${fmt(witness.value.s)}  (${witness.value.how})`, emphasis: 'good' as const },
])
</script>

<template>
  <Figure wide>
    <div class="chips" style="margin-bottom: 0.8rem">
      <button v-for="p in presets" :key="p.id" class="chip" :class="{ active: selected === p.id }" type="button" @click="choose(p.id)">
        <Tex :tex="p.tex" />
      </button>
    </div>
    <NumberLine :min="preset.view[0]" :max="preset.view[1]" :height="110" label="The set S on the real line, with sup S and the candidate bound b">
      <template #default="{ X, y }">
        <!-- ε-band below the supremum -->
        <rect :x="X(preset.sup - eps)" :y="y - 46" :width="Math.max(0, X(preset.sup) - X(preset.sup - eps))" height="56" fill="var(--c3)" fill-opacity="0.16" />
        <!-- the set -->
        <template v-if="preset.interval">
          <line :x1="X(preset.interval.a)" :x2="X(preset.interval.b)" :y1="y" :y2="y" stroke="var(--c1)" stroke-width="6" stroke-linecap="butt" />
          <circle :cx="X(preset.interval.a)" :cy="y" r="5" :fill="preset.interval.closedA ? 'var(--c1)' : 'var(--surface)'" stroke="var(--c1)" stroke-width="2" />
          <circle :cx="X(preset.interval.b)" :cy="y" r="5" :fill="preset.interval.closedB ? 'var(--c1)' : 'var(--surface)'" stroke="var(--c1)" stroke-width="2" />
        </template>
        <circle v-for="(x, k) in preset.elements" :key="k" :cx="X(x)" :cy="y" r="3.2" fill="var(--c1)" fill-opacity="0.75" />
        <!-- supremum -->
        <path :d="`M${X(preset.sup)},${y - 10} l-6,-10 h12 z`" fill="var(--c3)" />
        <text :x="X(preset.sup)" :y="y - 26" text-anchor="middle" class="nl-label" fill="var(--c3)">sup S</text>
        <!-- witness -->
        <circle v-if="Number.isFinite(witness.s)" :cx="X(witness.s)" :cy="y" r="5.5" fill="none" stroke="var(--c3)" stroke-width="2" />
        <!-- candidate bound -->
        <line :x1="X(b)" :x2="X(b)" :y1="y - 60" :y2="y + 8" :stroke="isUpper ? 'var(--good)' : 'var(--bad)'" stroke-width="2" />
        <text :x="X(b) + 5" :y="y - 50" class="nl-label" :fill="isUpper ? 'var(--good)' : 'var(--bad)'">b</text>
      </template>
    </NumberLine>
    <div class="two" style="margin-top: 0.6rem">
      <Readout :rows="rows" />
      <p class="muted" style="font-size: 0.86rem; margin: 0">{{ preset.note ?? 'Move b to the left of sup S: an element of S always appears to its right. Shrink ε: the shaded band (sup S − ε, sup S] always still contains an element of S.' }}</p>
    </div>
    <template #controls>
      <Slider v-model="b" label="candidate bound b" :min="preset.view[0]" :max="preset.view[1]" :step="0.005" :digits="3" />
      <Slider v-model="logEps" label="log₁₀ ε" :min="-6" :max="0" :step="0.1" :digits="1" />
    </template>
    <template #caption>
      sup S is the least upper bound. Every b ≥ sup S is an upper bound (green). Every b &lt; sup S is beaten by
      some element of S (red). However small ε is, the band (sup S − ε, sup S] contains an element of S: the circled
      witness, computed explicitly. Whether sup S belongs to S does not matter.
    </template>
  </Figure>
</template>

<style scoped>
.nl-label {
  font: italic 14px var(--font-prose);
}
</style>
