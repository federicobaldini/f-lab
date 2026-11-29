<script setup lang="ts">
/**
 * Continue a germ disc by disc along a circle. Left: the discs of the function elements up to the chosen
 * step. Right: the values of the continued function along the path, in the w-plane. After a loop around
 * a branch point the value at the start has changed.
 */
import { computed, ref } from 'vue'
import { abs, c, type C, format, sub } from '@/numerics/complex'
import { arcPoints, Figure, Plane, PlanePath, PlanePoint, Readout, Slider, square, Tex } from '@/viz'
import { niceStep } from '@/viz/axis'
import { continueAlong, evalElement, germById, germs, type GermId, stepsFor } from '../model'

const selected = ref<GermId>('log')
const g = computed(() => germById(selected.value))
const P = ref<C>(c(0, 0))
const R = ref(1)
const loops = ref(1)
const a = ref<C>(c(-0.6, 0))
const b = ref<C>(c(0.6, 0))
const progress = ref(1)

const steps = computed(() => stepsFor(g.value, a.value, b.value, P.value, R.value))
const cont = computed(() => continueAlong(g.value, a.value, b.value, { center: P.value, R: R.value, loops: loops.value, steps: steps.value }))
const shown = computed(() => {
  const els = cont.value?.elements ?? []
  return els.slice(0, Math.max(1, Math.round(progress.value * els.length)))
})
const last = computed(() => shown.value[shown.value.length - 1])
const path = computed(() => arcPoints(P.value, R.value, 0, 2 * Math.PI * loops.value, 240 * loops.value))
const sing = computed(() => g.value.singular(a.value, b.value))
const z0 = computed(() => c(P.value.re + R.value, P.value.im))

/** The continued values along the shown part of the path (each element evaluated at its centre and between). */
const wPath = computed(() => shown.value.map((e) => evalElement(e, e.center)))
const wView = computed(() => {
  const all = (cont.value?.elements ?? []).map((e) => evalElement(e, e.center))
  if (!all.length) return square(2)
  const xs = all.map((w) => w.re)
  const ys = all.map((w) => w.im)
  const half = Math.max(1, (Math.max(...xs) - Math.min(...xs)) * 0.6, (Math.max(...ys) - Math.min(...ys)) * 0.6)
  return square(half, (Math.max(...xs) + Math.min(...xs)) / 2, (Math.max(...ys) + Math.min(...ys)) / 2)
})
const wStep = computed(() => niceStep(wView.value.xMax - wView.value.xMin, 6))

const rows = computed(() => {
  const r = cont.value
  if (!r) return [{ tex: '\\text{status}', value: 'the path passes (too) close to a branch point', emphasis: 'bad' as const }]
  const now = last.value ? evalElement(last.value, z0.value) : r.startValue
  const done = progress.value >= 0.999
  return [
    { tex: 'f(z_0)\\ \\text{(start)}', value: format(r.startValue, 5) },
    { tex: done ? 'f(z_0)\\ \\text{after the loop(s)}' : '\\text{current element at } z_0', value: done ? format(r.endValue, 5) : last.value && abs(sub(last.value.center, z0.value)) < last.value.radius ? format(now, 5) : 'z₀ outside the current disc' },
    { tex: '\\text{difference}', value: done ? format(sub(r.endValue, r.startValue), 5) : '—', emphasis: done ? (abs(sub(r.endValue, r.startValue)) < 1e-9 ? ('good' as const) : ('bad' as const)) : undefined },
    { tex: '\\max_j |f_j - f_{j+1}|\\ \\text{on overlaps}', value: r.overlapError.toExponential(1) },
  ]
})
</script>

<template>
  <Figure wide>
    <div class="chips" style="margin-bottom: 0.7rem">
      <button v-for="q in germs" :key="q.id" class="chip" :class="{ active: selected === q.id }" type="button" @click="selected = q.id">
        <Tex :tex="q.tex" />
      </button>
    </div>
    <div class="two">
      <div>
        <p class="pane-title">discs of the elements along the path (drag its centre<template v-if="selected === 'twoPoints'"> and a, b</template>)</p>
        <Plane imag-unit="i" :view="square(2.4)" :grid="0.5" :ticks="1" clip label="Discs of the function elements">
          <PlanePath :points="path" style="stroke: var(--c1); stroke-width: 1.5; fill: none; opacity: 0.6" />
          <PlanePath
            v-for="(e, k) in shown"
            :key="'d' + k"
            :points="arcPoints(e.center, e.radius, 0, 2 * Math.PI, 72)"
            :style="{ stroke: 'var(--c3)', strokeWidth: k === shown.length - 1 ? 2 : 0.7, fill: 'var(--c3)', fillOpacity: k === shown.length - 1 ? 0.12 : 0.015 }"
          />
          <PlanePoint v-for="(s, k) in sing" :key="'s' + k" :model-value="s" fixed :radius="5.5" color="var(--c2)" />
          <PlanePoint :model-value="z0" fixed :radius="5" color="var(--ink)" label="z₀" />
          <PlanePoint v-model="P" :radius="4" color="var(--c1)" aria-label="centre of the path" />
          <template v-if="selected === 'twoPoints'">
            <PlanePoint v-model="a" :radius="6" color="var(--c2)" label="a" />
            <PlanePoint v-model="b" :radius="6" color="var(--c2)" label="b" />
          </template>
        </Plane>
      </div>
      <div>
        <p class="pane-title">w-plane: the values f(centre) of the elements so far</p>
        <Plane imag-unit="i" :view="wView" :grid="wStep" :ticks="wStep * 2" label="Values of the continued function">
          <PlanePath :points="wPath" style="stroke: var(--c3); stroke-width: 2; fill: none" />
          <PlanePoint v-if="cont" :model-value="cont.startValue" fixed :radius="6" color="var(--ink)" label="start" />
          <PlanePoint v-if="wPath.length" :model-value="wPath[wPath.length - 1]!" fixed :radius="5" color="var(--c3)" />
        </Plane>
        <Readout :rows="rows" style="margin-top: 0.6rem" />
      </div>
    </div>
    <template #controls>
      <Slider v-model="progress" label="progress" :min="0" :max="1" :step="0.005" :digits="2" />
      <Slider v-model="R" label="radius" :min="0.3" :max="2" :step="0.01" :digits="2" />
      <Slider v-model="loops" label="loops" :min="1" :max="3" />
    </template>
    <template #caption>
      Each disc carries a power series, the Taylor series of the continued branch at its centre, valid up to the
      nearest branch point (red). Consecutive series agree on the overlaps (readout), so each is the direct
      continuation of the previous one. Move the progress slider to the end. Around 0, log z returns with 2πi added,
      √z with its sign flipped. A loop that encloses no branch point, or both branch points of √((z − a)(z − b)),
      returns the original value.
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
