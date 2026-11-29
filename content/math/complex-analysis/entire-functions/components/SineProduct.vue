<script setup lang="ts">
/** Phase portraits of the partial products P_N(z) = πz Π_{n≤N}(1 − z²/n²) next to sin πz. */
import { computed, ref } from 'vue'
import { abs, c, sub } from '@/numerics/complex'
import { Figure, Readout, Slider } from '@/viz'
import DomainColoring from '@/viz/complex/DomainColoring.vue'
import { sinePartialProduct, sineProductExpr, sinPi, wallis } from '../model'

const N = ref(8)
const expr = computed(() => sineProductExpr(N.value))
const view = { cx: 0, cy: 0, span: 9 }
const probe = c(2.5, 0.8)
const rows = computed(() => {
  const rel = abs(sub(sinePartialProduct(probe, N.value), sinPi(probe))) / abs(sinPi(probe))
  return [
    { tex: `\\frac{|P_{${N.value}}(z) - \\sin\\pi z|}{|\\sin\\pi z|}\\ \\text{at}\\ z = 2.5 + 0.8i`, value: rel.toExponential(2) },
    { tex: `\\prod_{n\\le ${N.value}}\\frac{4n^2}{4n^2-1}\\ \\text{(Wallis)}`, value: wallis(N.value).toFixed(6) },
    { tex: '\\pi/2', value: (Math.PI / 2).toFixed(6), emphasis: 'good' as const },
  ]
})
</script>

<template>
  <Figure wide>
    <div class="two">
      <div>
        <p class="pane-title">P<sub>N</sub>(z) = πz Π<sub>n≤N</sub>(1 − z²/n²), N = {{ N }}</p>
        <DomainColoring :view="view" :expr="expr" :options="{ modulus: true }" :aspect="0.75" :interactive="false" label="Phase portrait of the partial product" />
      </div>
      <div>
        <p class="pane-title">sin πz</p>
        <DomainColoring :view="view" expr="sin(pi*z)" :options="{ modulus: true }" :aspect="0.75" :interactive="false" label="Phase portrait of sin πz" />
      </div>
    </div>
    <Readout :rows="rows" style="margin-top: 0.8rem" />
    <template #controls>
      <Slider v-model="N" label="N" :min="1" :max="40" />
    </template>
    <template #caption>
      P<sub>N</sub> has exactly the zeros 0, ±1, …, ±N, each simple: the points where all colours meet. Increase N:
      inside |Re z| &lt; N the portraits become indistinguishable, while far out P<sub>N</sub> still looks like a
      polynomial of degree 2N + 1. The convergence is slow (the relative error falls like 1/N), and at z = ½ the
      product is the Wallis product for π/2.
    </template>
  </Figure>
</template>

<style scoped>
.pane-title {
  margin: 0 0 0.4rem;
  font-size: 0.8rem;
  color: var(--muted);
}
</style>
