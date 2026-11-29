<script setup lang="ts">
/**
 * Pick a target value w; all solutions of e^{1/z} = w near 0 are shown, in a window that can be
 * shrunk around the essential singularity. Every window still contains infinitely many of them,
 * except for w = 0, the one omitted value.
 */
import { computed, ref } from 'vue'
import { abs, c, type C, format } from '@/numerics/complex'
import { Figure, Plane, PlanePoint, Readout, Slider, square } from '@/viz'
import { preimagesOfExpInv } from '../model'

const w = ref<C>(c(-1.5, 1))
const zoom = ref(1) // window half-width 10^{-zoom}
const half = computed(() => 10 ** -zoom.value)
const isZero = computed(() => abs(w.value) < 0.05)

const kMax = computed(() => Math.min(3000, Math.ceil(1 / (2 * Math.PI * half.value * 0.05)) + 4))
const zs = computed(() => (isZero.value ? [] : preimagesOfExpInv(w.value, kMax.value)))
const inWindow = computed(() => zs.value.filter((z) => Math.abs(z.re) <= half.value && Math.abs(z.im) <= half.value))
const smallest = computed(() => zs.value[zs.value.length - 1])

const rows = computed(() => [
  { tex: 'w', value: isZero.value ? '0: omitted, e^{1/z} ≠ 0' : format(w.value, 3), emphasis: isZero.value ? ('bad' as const) : undefined },
  { tex: '\\text{window}', value: `|Re z|, |Im z| ≤ ${half.value.toPrecision(2)}` },
  {
    tex: '\\#\\{z: e^{1/z} = w\\}\\ \\text{drawn in window}',
    value: isZero.value ? '0' : `${inWindow.value.length} (and infinitely many more closer to 0)`,
    emphasis: isZero.value ? undefined : ('good' as const),
  },
  { tex: '\\min |z_k|\\ \\text{drawn}', value: smallest.value ? abs(smallest.value).toExponential(2) : '—' },
])
</script>

<template>
  <Figure wide>
    <div class="two">
      <div>
        <p class="pane-title">w-plane: drag the target value w (try w = 0)</p>
        <Plane imag-unit="i" :view="square(3)" :grid="1" :ticks="1" label="Target value">
          <PlanePoint :model-value="c()" fixed :radius="5" color="var(--c2)" label="omitted value 0" />
          <PlanePoint v-model="w" :radius="7" color="var(--c4)" label="w" />
        </Plane>
      </div>
      <div>
        <p class="pane-title">z-plane near the essential singularity 0: the solutions of e<sup>1/z</sup> = w</p>
        <Plane imag-unit="i" :view="square(half)" :grid="false" :ticks="false" label="Preimages of w near 0">
          <template #default="{ X, Y }">
            <circle v-for="(z, j) in inWindow" :key="j" :cx="X(z.re)" :cy="Y(z.im)" r="3" class="pre" />
            <circle :cx="X(0)" :cy="Y(0)" r="4" class="origin" />
          </template>
        </Plane>
      </div>
    </div>
    <Readout :rows="rows" style="margin-top: 0.8rem" />
    <template #controls>
      <Slider v-model="zoom" label="zoom (window 10^−zoom)" :min="0" :max="4" :step="0.25" :digits="2" />
    </template>
    <template #caption>
      The solutions are z = 1/(Log w + 2πik), k ∈ ℤ: points on a circle through 0 that pile up at 0. Zoom in as far as
      you like: the window always contains infinitely many (only those with |k| ≤ 3000 are drawn). Move w to 0 and
      they all disappear. This is the big Picard theorem for e<sup>1/z</sup>, with exactly one omitted value.
    </template>
  </Figure>
</template>

<style scoped>
.pane-title {
  margin: 0 0 0.4rem;
  font-size: 0.8rem;
  color: var(--muted);
}
.pre {
  fill: var(--c3);
}
.origin {
  fill: none;
  stroke: var(--ink);
  stroke-width: 1.5;
}
</style>
