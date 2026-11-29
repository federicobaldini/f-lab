<script setup lang="ts">
/**
 * Drag z and w. Sum: parallelogram law. Product: the triangle (0, 1, w) is similar to (0, z, zw),
 * i.e. multiplication by z is the rotation-scaling that maps 1 ↦ z.
 */
import { computed, ref } from 'vue'
import { abs, add, arg, c, div, format, mul } from '@/numerics/complex'
import { arcPoints, Figure, Plane, PlaneArrow, PlanePath, PlanePoint, Readout, square } from '@/viz'

type Op = 'sum' | 'product' | 'quotient'
const op = ref<Op>('product')
const z = ref(c(1.4, 0.7))
const w = ref(c(0.5, 1.1))
const one = c(1, 0)

const result = computed(() => (op.value === 'sum' ? add(z.value, w.value) : op.value === 'product' ? mul(z.value, w.value) : div(z.value, w.value)))
const deg = (t: number) => `${((t * 180) / Math.PI).toFixed(1)}°`

/** Small angle arcs from the positive real axis. */
const arcs = computed(() => {
  if (op.value === 'sum') return []
  const a = (p: { re: number; im: number }, r: number) => arcPoints(c(), r, 0, arg(p), 32)
  return [
    { pts: a(z.value, 0.35), color: 'var(--c1)' },
    { pts: a(w.value, 0.5), color: 'var(--c2)' },
    { pts: a(result.value, 0.65), color: 'var(--c3)' },
  ]
})

const rows = computed(() => {
  const base = [
    { tex: 'z', value: `${format(z.value, 2)}   |z| = ${abs(z.value).toFixed(3)}, arg = ${deg(arg(z.value))}` },
    { tex: 'w', value: `${format(w.value, 2)}   |w| = ${abs(w.value).toFixed(3)}, arg = ${deg(arg(w.value))}` },
  ]
  const r = result.value
  const label = op.value === 'sum' ? 'z+w' : op.value === 'product' ? 'zw' : 'z/w'
  base.push({ tex: label, value: `${format(r, 3)}   |·| = ${abs(r).toFixed(3)}, arg = ${deg(arg(r))}` })
  if (op.value === 'product') base.push({ tex: '|z|\\,|w|', value: (abs(z.value) * abs(w.value)).toFixed(3) })
  if (op.value === 'quotient') base.push({ tex: '|z|/|w|', value: (abs(z.value) / abs(w.value)).toFixed(3) })
  return base
})
</script>

<template>
  <Figure wide>
    <div class="two">
      <Plane imag-unit="i" :view="square(3.2)" label="Complex plane with z, w and the chosen operation" unit-circle>
        <template v-if="op === 'sum'">
          <PlanePath :points="[z, result, w]" style="stroke-dasharray: 4 4" />
        </template>
        <template v-else-if="op === 'product'">
          <PlanePath :points="[c(), one, w]" closed style="fill: var(--c2); fill-opacity: 0.12; stroke: var(--c2)" />
          <PlanePath :points="[c(), z, result]" closed style="fill: var(--c3); fill-opacity: 0.12; stroke: var(--c3)" />
        </template>
        <template v-else>
          <PlanePath :points="[c(), w, z]" closed style="fill: var(--c2); fill-opacity: 0.12; stroke: var(--c2)" />
          <PlanePath :points="[c(), one, result]" closed style="fill: var(--c3); fill-opacity: 0.12; stroke: var(--c3)" />
        </template>
        <PlanePath v-for="(a, k) in arcs" :key="k" :points="a.pts" :style="{ stroke: a.color }" />
        <PlaneArrow :to="z" color="var(--c1)" />
        <PlaneArrow :to="w" color="var(--c2)" />
        <PlaneArrow :to="result" color="var(--c3)" :width="2.5" />
        <PlanePoint :model-value="result" fixed color="var(--c3)" :label="op === 'sum' ? 'z + w' : op === 'product' ? 'zw' : 'z / w'" />
        <PlanePoint v-model="z" color="var(--c1)" label="z" />
        <PlanePoint v-model="w" color="var(--c2)" label="w" />
      </Plane>
      <div>
        <div class="chips" role="radiogroup" aria-label="Operation">
          <button v-for="o in ['sum', 'product', 'quotient'] as const" :key="o" class="chip" :class="{ active: op === o }" role="radio" :aria-checked="op === o" @click="op = o">
            {{ o }}
          </button>
        </div>
        <Readout :rows="rows" style="margin-top: 1rem" />
        <p v-if="op === 'product'" class="muted" style="font-size: 0.85rem">
          The shaded triangles (0, 1, w) and (0, z, zw) are directly similar. Multiplying by z rotates the plane by
          arg z and scales it by |z|.
        </p>
        <p v-else-if="op === 'quotient'" class="muted" style="font-size: 0.85rem">
          (0, w, z) is similar to (0, 1, z/w). Division undoes the rotation-scaling by w.
        </p>
        <p v-else class="muted" style="font-size: 0.85rem">Addition is vector addition in ℝ² (parallelogram law).</p>
      </div>
    </div>
    <template #caption>
      Drag <i>z</i> and <i>w</i> (or focus them and use the arrow keys). The arcs mark the arguments. In the product
      the green arc equals the sum of the other two modulo 2π, and the moduli multiply.
    </template>
  </Figure>
</template>
