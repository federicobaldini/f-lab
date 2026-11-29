<script setup lang="ts">
/** Phase portrait of ζ (or Γ) with the critical strip and the first zeros on the critical line marked. */
import { computed, ref } from 'vue'
import { Figure } from '@/viz'
import type { PortraitView } from '@/viz/complex/client'
import DomainColoring from '@/viz/complex/DomainColoring.vue'

/** Imaginary parts of the first nontrivial zeros (checked in crates/special: |ζ(½ + it)| < 1e-9 there). */
const ZEROS = [14.134725141734693, 21.022039638771555, 25.010857580145688, 30.424876125859513, 32.93506158773919, 37.58617815882567]

const windows = [
  { label: 'critical strip, 0 ≤ t ≤ 40', view: { cx: 0.5, cy: 20, span: 14 }, expr: 'zeta(z)' },
  { label: 'the pole at s = 1', view: { cx: 1, cy: 0, span: 4 }, expr: 'zeta(z)' },
  { label: 'trivial zeros −2, −4, …', view: { cx: -6, cy: 0, span: 14 }, expr: 'zeta(z)' },
  { label: 'Γ(s): poles at 0, −1, −2, …', view: { cx: -2, cy: 0, span: 12 }, expr: 'gamma(z)' },
]
const selected = ref(0)
const view = ref<PortraitView>({ ...windows[0]!.view })
const expr = computed(() => windows[selected.value]!.expr)
const modulus = ref(true)
function choose(k: number) {
  selected.value = k
  view.value = { ...windows[k]!.view }
}
</script>

<template>
  <Figure wide>
    <div class="chips" style="margin-bottom: 0.7rem">
      <button v-for="(w, k) in windows" :key="k" class="chip" :class="{ active: selected === k }" type="button" @click="choose(k)">{{ w.label }}</button>
    </div>
    <DomainColoring v-model:view="view" :expr="expr" :options="{ modulus }" :aspect="1.15" label="Phase portrait of the zeta function">
      <template #overlay="{ X, Y }">
        <g v-if="expr === 'zeta(z)'">
          <line :x1="X(0)" :x2="X(0)" :y1="Y(-1000)" :y2="Y(1000)" class="edge" />
          <line :x1="X(1)" :x2="X(1)" :y1="Y(-1000)" :y2="Y(1000)" class="edge" />
          <line :x1="X(0.5)" :x2="X(0.5)" :y1="Y(-1000)" :y2="Y(1000)" class="critical" />
          <circle v-for="t in ZEROS" :key="t" :cx="X(0.5)" :cy="Y(t)" r="7" class="zero" />
        </g>
      </template>
    </DomainColoring>
    <template #controls>
      <label class="control"><input v-model="modulus" type="checkbox" /> modulus bands</label>
      <span class="muted" style="font-size: 0.85rem">drag to pan, scroll or pinch to zoom</span>
    </template>
    <template #caption>
      Dashed lines: the critical strip 0 &lt; Re s &lt; 1. Dotted: the critical line Re s = ½, with rings at the first six
      nontrivial zeros. At each of them all colours meet exactly once: these zeros are simple. To the right of the strip ζ
      has no zeros, and the colours vary slowly, because ζ(s) → 1 as Re s → ∞. Rendered in Rust: Euler–Maclaurin
      summation, with the functional equation for Re s &lt; −10. Accurate while |s| ≲ 60, so do not pan too far up.
    </template>
  </Figure>
</template>

<style scoped>
.edge {
  stroke: var(--surface);
  stroke-width: 1.5;
  stroke-dasharray: 6 5;
}
.critical {
  stroke: var(--surface);
  stroke-width: 1.5;
  stroke-dasharray: 2 4;
}
.zero {
  fill: none;
  stroke: var(--surface);
  stroke-width: 2;
}
</style>
