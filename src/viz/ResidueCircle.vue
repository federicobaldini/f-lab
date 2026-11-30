<script setup lang="ts">
/**
 * The residues 0, …, n − 1 placed clockwise on a circle (0 at the top), with labels and arrows between residues.
 * Used for maps x ↦ f(x) on ℤ/nℤ. Colours and sizes are chosen per residue by the caller; extra SVG can be
 * drawn in the default slot with { X, Y, at } (at(k) is the position of residue k).
 */
import { computed } from 'vue'
import Plane from './Plane.vue'
import PlaneArrow from './PlaneArrow.vue'
import PlanePoint from './PlanePoint.vue'
import { square, vec2, type Vec2 } from './plane'

const props = withDefaults(
  defineProps<{
    n: number
    /** Arrows [from, to] between residues; arrows with from = to are skipped. */
    arrows?: readonly (readonly [number, number])[]
    /** Colour of each arrow, by index (default var(--c4)). */
    arrowColor?: (index: number) => string
    /** Colour of each residue's dot. */
    color?: (k: number) => string
    /** Radius of each residue's dot in SVG units. */
    radius?: (k: number) => number
    width?: number
    label: string
  }>(),
  { arrows: () => [], arrowColor: () => 'var(--c4)', color: () => 'var(--c1)', radius: () => 5, width: 420 },
)

const angle = (k: number) => Math.PI / 2 - (2 * Math.PI * k) / props.n
const at = (k: number, r = 1): Vec2 => vec2(r * Math.cos(angle(k)), r * Math.sin(angle(k)))
const residues = computed(() => Array.from({ length: props.n }, (_, k) => k))
const drawn = computed(() => props.arrows.map(([a, b], i) => ({ a, b, i })).filter(({ a, b }) => a !== b))
</script>

<template>
  <Plane :view="square(1.35)" :grid="false" :ticks="false" :axes="false" :width="width" :label="label">
    <template #default="{ X, Y }">
      <PlaneArrow v-for="ar in drawn" :key="ar.i" :from="at(ar.a)" :to="at(ar.b)" :color="arrowColor(ar.i)" :width="1.2" :head="6" />
      <slot :X="X" :Y="Y" :at="at" />
      <PlanePoint v-for="k in residues" :key="k" :model-value="at(k)" fixed :color="color(k)" :radius="radius(k)" />
      <text v-for="k in residues" :key="'t' + k" :x="X(at(k, 1.17).x)" :y="Y(at(k, 1.17).y) + 4" text-anchor="middle" class="res-label">{{ k }}</text>
    </template>
  </Plane>
</template>

<style scoped>
.res-label {
  font-size: 12px;
  fill: var(--ink-2);
}
</style>
