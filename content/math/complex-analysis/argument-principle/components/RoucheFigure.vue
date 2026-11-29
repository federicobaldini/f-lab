<script setup lang="ts">
/**
 * Rouché with a dominant term: on |z| = r, if |a_k z^k| > |p(z) − a_k z^k| everywhere, then p has
 * exactly k zeros in |z| < r. The circle is coloured where the inequality holds or fails; the roots
 * (Durand–Kerner) confirm the count.
 */
import { computed, ref } from 'vue'
import { abs, add, c, powi, scale } from '@/numerics/complex'
import { circleNodes } from '@/numerics/circle'
import { Figure, Plane, PlanePoint, Slider, square, Tex } from '@/viz'
import { dominantTerm, polyRoots, roucheTest, rouchePresets } from '../model'

const selected = ref('p5')
const preset = computed(() => rouchePresets.find((p) => p.id === selected.value)!)
const r = ref(1)
const k = computed(() => dominantTerm(preset.value.coeffs, r.value))
const test = computed(() => roucheTest(preset.value.coeffs, r.value, k.value))
const roots = computed(() => polyRoots(preset.value.coeffs))
const inside = computed(() => roots.value.filter((z) => abs(z) < r.value).length)

/** Circle samples, each marked by whether the dominant term wins there. */
const marks = computed(() =>
  circleNodes(c(), r.value, 240).map((z) => {
    let rest = c()
    preset.value.coeffs.forEach((a, j) => {
      if (j !== k.value) rest = add(rest, scale(powi(z, j), a))
    })
    return { z, ok: Math.abs(preset.value.coeffs[k.value]!) * r.value ** k.value > abs(rest) }
  }),
)
const termTex = computed(() => {
  const a = preset.value.coeffs[k.value]!
  const mono = k.value === 0 ? '' : k.value === 1 ? 'z' : `z^${k.value}`
  return `${a === 1 && mono ? '' : a === -1 && mono ? '-' : a}${mono}`
})
const rows = computed(() => [
  { tex: '\\text{dominant term on } |z| = r', value: '', tex2: termTex.value },
  {
    tex: '\\min_{|z|=r}\\big(|a_kz^k| - |p(z) - a_kz^k|\\big)',
    value: test.value.margin.toFixed(4),
    emphasis: test.value.holds ? ('good' as const) : ('bad' as const),
  },
  { tex: '\\text{Rouché}', value: test.value.holds ? `certifies exactly ${k.value} zeros in |z| < r` : 'no conclusion on this circle' },
  { tex: '\\#\\{\\text{roots with } |z| < r\\}', value: String(inside.value) },
])
</script>

<template>
  <Figure>
    <div class="chips" style="margin-bottom: 0.7rem">
      <button v-for="p in rouchePresets" :key="p.id" class="chip" :class="{ active: selected === p.id }" type="button" @click="selected = p.id">
        <Tex :tex="`p(z) = ${p.tex}`" />
      </button>
    </div>
    <Plane imag-unit="i" :view="square(2.4)" :grid="0.5" :ticks="1" label="Roots and the Rouché circle">
      <template #default="{ X, Y }">
        <circle v-for="(m, j) in marks" :key="j" :cx="X(m.z.re)" :cy="Y(m.z.im)" r="2.2" :class="m.ok ? 'ok' : 'fail'" />
        <PlanePoint v-for="(z, j) in roots" :key="'r' + j" :model-value="z" fixed :radius="5" color="var(--c4)" :aria-label="`root ${j + 1}`" />
      </template>
    </Plane>
    <dl class="readout" style="margin-top: 0.8rem">
      <template v-for="row in rows" :key="row.tex">
        <dt><Tex :tex="row.tex" /></dt>
        <dd :class="row.emphasis"><Tex v-if="row.tex2" :tex="row.tex2" />{{ row.value }}</dd>
      </template>
    </dl>
    <template #controls>
      <Slider v-model="r" label="r" :min="0.3" :max="2.3" :step="0.01" :digits="2" />
    </template>
    <template #caption>
      Green circle points: the largest term on |z| = r is larger than the rest of p together. If the whole circle is
      green, p has exactly as many zeros inside as that term, k (orange dots: the roots, computed independently).
      Where the circle turns red no term dominates and Rouché says nothing, even though the roots are still there.
    </template>
  </Figure>
</template>

<style scoped>
.ok {
  fill: var(--c3);
}
.fail {
  fill: var(--c2);
}
</style>
