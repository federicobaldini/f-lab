<script setup lang="ts">
/**
 * A rational function f = P/Q (blue), its partial fraction decomposition, and the primitive F built from
 * it (red). On [a, b] the readout compares F(b) − F(a) with an independent quadrature of ∫ₐᵇ f; across a
 * pole it flags that the fundamental theorem does not apply.
 */
import { computed, ref, watch } from 'vue'
import { integrateReal } from '@/numerics/quadrature'
import { Figure, Plot, PlotBand, PlotFunction, PlotRule, Readout, Slider, Tex } from '@/viz'
import { crossesPole, evaluate, partialFractions, poles, primitive, rationalPresets, texDecomposition } from '../model'

const selected = ref('cubic')
const preset = computed(() => rationalPresets.find((p) => p.id === selected.value)!)
const a = ref(preset.value.interval[0])
const b = ref(preset.value.interval[1])
watch(selected, () => {
  ;[a.value, b.value] = preset.value.interval
})

const D = computed(() => partialFractions(preset.value.r))
const f = (x: number) => evaluate(preset.value.r, x)
const F = (x: number) => primitive(D.value, x)
const tex = computed(() => `${preset.value.tex} = ${texDecomposition(D.value)}`)
const crossing = computed(() => crossesPole(preset.value.r, a.value, b.value))
const diff = computed(() => F(b.value) - F(a.value))
const quad = computed(() => (crossing.value ? NaN : integrateReal(f, a.value, b.value, { panels: 128 })))
const fmt = (v: number) => (Number.isFinite(v) ? v.toFixed(10) : '—')
const rows = computed(() => [
  { tex: 'F(b) - F(a)', value: fmt(diff.value), emphasis: crossing.value ? ('bad' as const) : undefined },
  {
    tex: '\\int_a^b f(x)\\,\\d x\\ \\text{(quadrature)}',
    value: crossing.value ? 'does not exist' : fmt(quad.value),
    emphasis: crossing.value ? ('bad' as const) : Math.abs(diff.value - quad.value) < 1e-9 ? ('good' as const) : ('bad' as const),
  },
])
</script>

<template>
  <Figure wide>
    <div class="chips" style="margin-bottom: 0.8rem">
      <button v-for="p in rationalPresets" :key="p.id" class="chip" :class="{ active: selected === p.id }" type="button" @click="selected = p.id">
        <Tex :tex="p.tex" />
      </button>
    </div>
    <div class="decomposition"><Tex :tex="tex" display /></div>
    <Plot :x="{ min: preset.window[0], max: preset.window[1], label: 'x' }" :y="{ min: preset.view[0], max: preset.view[1] }" :height="330" label="Rational function and its primitive">
      <PlotBand :x0="Math.min(a, b)" :x1="Math.max(a, b)" :color="crossing ? 'var(--bad)' : 'var(--c3)'" />
      <PlotRule v-for="p in poles(preset.r)" :key="p" :x="p" color="var(--muted)" />
      <PlotFunction :f="F" color="var(--c2)" :width="2" breaks :jump="0.5" />
      <PlotFunction :f="f" color="var(--c1)" :width="2.6" breaks :jump="0.5" />
    </Plot>
    <div class="two" style="margin-top: 0.6rem">
      <Readout :rows="rows" />
      <p class="muted" style="font-size: 0.86rem; margin: 0">
        <template v-if="crossing">
          A pole lies in [a, b]. There f is unbounded, so it has no Riemann integral (not even an improper one here), and F
          is not differentiable on all of [a, b], so the fundamental theorem does not apply. The number F(b) − F(a) means
          nothing.
        </template>
        <template v-else>
          No pole lies in [a, b], so F is a primitive of f on the whole interval, and F(b) − F(a) equals the integral, which is
          computed independently by Gauss–Legendre quadrature.
        </template>
      </p>
    </div>
    <template #controls>
      <Slider v-model="a" label="a" :min="preset.window[0]" :max="preset.window[1]" :step="0.01" :digits="2" />
      <Slider v-model="b" label="b" :min="preset.window[0]" :max="preset.window[1]" :step="0.01" :digits="2" />
    </template>
    <template #caption>
      Blue: f = P/Q. Red: the primitive F assembled from the decomposition shown above, term by term (logarithms, powers
      and arctangents). Grey lines: the real poles. Move a and b: while the shaded interval avoids the poles, the readout
      agrees to ten digits. The preset 1/x² on [−1, 1] gives F(b) − F(a) = −2 for a positive integrand.
    </template>
  </Figure>
</template>

<style scoped>
.decomposition {
  overflow-x: auto;
  margin-bottom: 0.6rem;
}
</style>
