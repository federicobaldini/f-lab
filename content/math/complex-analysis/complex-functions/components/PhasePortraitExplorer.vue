<script setup lang="ts">
/** Free-form phase-portrait explorer: type f(z), pan/zoom, toggle overlays, read values under the cursor. */
import { computed, ref, watch } from 'vue'
import { abs, arg, type C, format } from '@/numerics/complex'
import { Figure } from '@/viz'
import type { PortraitView } from '@/viz/complex/client'
import DomainColoring from '@/viz/complex/DomainColoring.vue'

const props = withDefaults(defineProps<{ initial?: string; presets?: { label: string; expr: string; span?: number }[] }>(), {
  initial: '(z^2 - 1)(z - 2 - i)^2 / (z^2 + 2 + 2i)',
  presets: () => [
    { label: 'z', expr: 'z' },
    { label: 'z³ − 1', expr: 'z^3 - 1' },
    { label: 'zeros & poles', expr: '(z^2 - 1)(z - 2 - i)^2 / (z^2 + 2 + 2i)' },
    { label: 'e^z', expr: 'exp(z)', span: 14 },
    { label: 'Log z', expr: 'log(z)' },
    { label: '√z', expr: 'sqrt(z)' },
    { label: 'e^{1/z}', expr: 'exp(1/z)', span: 1.5 },
    { label: 'sin z', expr: 'sin(z)', span: 12 },
    { label: 'Γ(z)', expr: 'gamma(z)', span: 10 },
    { label: 'z̄ (not holomorphic)', expr: 'conj(z)' },
  ],
})

const draft = ref(props.initial)
const expr = ref(props.initial)
const error = ref<string | null>(null)
const view = ref<PortraitView>({ cx: 0, cy: 0, span: 6 })
const options = ref({ modulus: true, phaseLines: false, grid: false })
const hover = ref<{ z: C; w: C } | null>(null)

let timer: ReturnType<typeof setTimeout> | undefined
watch(draft, (d) => {
  clearTimeout(timer)
  timer = setTimeout(() => (expr.value = d.trim() || 'z'), 250)
})
function choose(p: { expr: string; span?: number }) {
  draft.value = p.expr
  expr.value = p.expr
  view.value = { cx: 0, cy: 0, span: p.span ?? 6 }
}
const reading = computed(() => {
  const h = hover.value
  if (!h) return null
  return { z: format(h.z, 3), w: format(h.w, 3), mod: abs(h.w).toPrecision(4), arg: ((arg(h.w) * 180) / Math.PI).toFixed(1) }
})
</script>

<template>
  <Figure wide>
    <div class="pp-input">
      <label class="control" style="flex: 1">
        <span class="control-label"><i>f</i>(<i>z</i>) =</span>
        <input v-model="draft" class="text-input" :class="{ invalid: error }" style="flex: 1" spellcheck="false" aria-label="Expression in z" />
      </label>
      <button class="btn" type="button" @click="view = { cx: 0, cy: 0, span: 6 }">reset view</button>
    </div>
    <p v-if="error" class="error-text">{{ error }}</p>
    <div class="chips" style="margin: 0.6rem 0">
      <button v-for="p in presets" :key="p.expr" class="chip" :class="{ active: expr === p.expr }" type="button" @click="choose(p)">{{ p.label }}</button>
    </div>
    <DomainColoring v-model:view="view" :expr="expr" :options="options" :aspect="0.62" @error="error = $event" @hover="hover = $event" />
    <template #controls>
      <label class="control"><input v-model="options.modulus" type="checkbox" /> modulus bands (log₂|f|)</label>
      <label class="control"><input v-model="options.phaseLines" type="checkbox" /> phase lines (π/6)</label>
      <label class="control"><input v-model="options.grid" type="checkbox" /> level lines of Re f, Im f</label>
      <span class="pp-reading muted">
        <template v-if="reading">z = {{ reading.z }} → f = {{ reading.w }} · |f| = {{ reading.mod }} · arg = {{ reading.arg }}°</template>
        <template v-else>hover over the portrait to read values · drag to pan · scroll to zoom</template>
      </span>
    </template>
    <template #caption>
      Colour encodes arg f(z): red at 0, then yellow, green, cyan, blue, magenta, counter-clockwise. Each brightness
      band is one doubling of |f|. Syntax: + − * / ^, implicit products (2z, (z−1)(z+1)), i, pi, e, and exp, log, sqrt,
      sin, cos, tan, sinh, cosh, tanh, asin, acos, atan, gamma, conj, re, im, abs, arg. log, sqrt and ^ use principal
      branches. Rendered off the main thread by Rust/WebAssembly.
    </template>
  </Figure>
</template>

<style scoped>
.pp-input {
  display: flex;
  gap: 0.6rem;
  align-items: center;
  flex-wrap: wrap;
}
.pp-reading {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  flex-basis: 100%;
}
</style>
