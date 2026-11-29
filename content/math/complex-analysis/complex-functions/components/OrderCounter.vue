<script setup lang="ts">
/**
 * f(z) = (z − a)^m (z − b)^{−n}: drag nothing, choose m and n, and count colour cycles around each point.
 */
import { computed, ref } from 'vue'
import { Figure, Slider } from '@/viz'
import DomainColoring from '@/viz/complex/DomainColoring.vue'

const m = ref(2)
const n = ref(3)
const expr = computed(() => `(z + 1)^${m.value} / (z - 1)^${n.value}`)
</script>

<template>
  <Figure>
    <DomainColoring :expr="expr" :view="{ cx: 0, cy: 0, span: 4.4 }" :aspect="0.55" :options="{ modulus: true }" :interactive="false" label="Zero and pole of chosen orders">
      <template #overlay="{ X, Y }">
        <g style="font: italic 14px var(--font-prose); fill: #fff; paint-order: stroke; stroke: #0008; stroke-width: 3px">
          <text :x="X(-1) - 4" :y="Y(-0.25) + 14">−1</text>
          <text :x="X(1) - 4" :y="Y(-0.25) + 14">1</text>
        </g>
      </template>
    </DomainColoring>
    <template #controls>
      <Slider v-model="m" label="zero order m" :min="0" :max="5" />
      <Slider v-model="n" label="pole order n" :min="0" :max="5" />
      <span class="muted">f(z) = (z + 1)<sup>{{ m }}</sup> / (z − 1)<sup>{{ n }}</sup></span>
    </template>
    <template #caption>
      Around the zero at −1 the colours run counter-clockwise m times (red → yellow → green → …). Around the pole at 1
      they run n times in the opposite order. Far away, f(z) ≈ z<sup>m−n</sup>, so a large circle shows m − n cycles.
    </template>
  </Figure>
</template>
