<script setup lang="ts">
/**
 * Phase portrait of the partial sum S_N next to the function it approximates. The zeros of S_N
 * (points where all colours meet) crowd onto the circle of convergence (Jentzsch); for exp, the
 * zeros of S_N(Nz) approach the Szegő curve.
 */
import { computed, ref } from 'vue'
import { c } from '@/numerics/complex'
import { arcPoints, Figure, pathData, Slider, Tex } from '@/viz'
import DomainColoring from '@/viz/complex/DomainColoring.vue'
import { partialSumExpr, presetById, szegoCurve } from '../model'

const choices = [
  { id: 'geometric', scaled: false },
  { id: 'log', scaled: false },
  { id: 'lorentz', scaled: false },
  { id: 'lacunary', scaled: false },
  { id: 'exp', scaled: true },
] as const
const selected = ref<(typeof choices)[number]>(choices[1])
const N = ref(30)
const preset = computed(() => presetById(selected.value.id))
const scaled = computed(() => selected.value.scaled)

const expr = computed(() => partialSumExpr(preset.value.coeff, N.value, scaled.value ? N.value : 1))
const view = { cx: 0, cy: 0, span: 3.2 }
const unit = arcPoints(c(), 1, 0, 2 * Math.PI, 160)
const szego = szegoCurve(240)
const curve = computed(() => (scaled.value ? szego : unit))
const titleTex = computed(() => (scaled.value ? `S_{${N.value}}(${N.value}\\,z)\\ \\text{for } e^z` : `S_{${N.value}}(z)`))
</script>

<template>
  <Figure wide>
    <div class="chips" style="margin-bottom: 0.7rem">
      <button v-for="ch in choices" :key="ch.id" class="chip" :class="{ active: selected.id === ch.id }" type="button" @click="selected = ch">
        <Tex :tex="ch.scaled ? 'e^z,\\ \\text{zeros scaled by } 1/N' : presetById(ch.id).tex" />
      </button>
    </div>
    <div class="two">
      <div>
        <p class="pane-title"><Tex :tex="titleTex" /></p>
        <DomainColoring :view="view" :expr="expr" :options="{ modulus: true }" :aspect="1" :interactive="false" label="Phase portrait of the partial sum">
          <template #overlay="{ X, Y }">
            <path :d="pathData({ X, Y }, curve, true)" class="halo" />
            <path :d="pathData({ X, Y }, curve, true)" class="curve" />
          </template>
        </DomainColoring>
      </div>
      <div v-if="!scaled && preset.sumExpr">
        <p class="pane-title"><Tex :tex="`f(z) = ${preset.sumTex}`" /></p>
        <DomainColoring :view="view" :expr="preset.sumExpr" :options="{ modulus: true }" :aspect="1" :interactive="false" label="Phase portrait of the sum">
          <template #overlay="{ X, Y }">
            <path :d="pathData({ X, Y }, unit, true)" class="halo" />
            <path :d="pathData({ X, Y }, unit, true)" class="curve" />
          </template>
        </DomainColoring>
      </div>
      <div v-else class="aside muted">
        <p v-if="scaled">
          The partial sums of e<sup>z</sup> have their zeros near |z| ≈ N/e, far outside any fixed window, so the left pane
          shows S<sub>N</sub>(Nz). Its zeros line up along the Szegő curve |z e<sup>1−z</sup>| = 1, |z| ≤ 1 (drawn).
        </p>
        <p v-else>
          Σ z<sup>2<sup>k</sup></sup> has no closed form and no continuation across any arc of the circle. Every
          point of the circle is singular. The zeros of the partial sums still crowd onto it.
        </p>
      </div>
    </div>
    <template #controls>
      <Slider v-model="N" label="N" :min="2" :max="64" />
    </template>
    <template #caption>
      A zero is a point where all colours meet. Increase N: inside the drawn unit circle the left portrait settles to the
      right one, outside it looks like a<sub>N</sub>z<sup>N</sup> (N colour cycles around a large circle), and the
      zeros of S<sub>N</sub> line up along the circle of convergence. Jentzsch’s theorem says this always happens: every
      point of that circle is a limit of zeros of partial sums.
    </template>
  </Figure>
</template>

<style scoped>
.pane-title {
  margin: 0 0 0.4rem;
  font-size: 0.85rem;
  color: var(--muted);
}
.halo {
  fill: none;
  stroke: var(--surface);
  stroke-width: 4;
  opacity: 0.8;
}
.curve {
  fill: none;
  stroke: var(--ink);
  stroke-width: 1.6;
  stroke-dasharray: 6 4;
}
.aside {
  font-size: 0.9rem;
  align-self: center;
}
</style>
