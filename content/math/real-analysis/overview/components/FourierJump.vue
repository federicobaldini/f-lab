<script setup lang="ts">
/**
 * Fourier partial sums S_N of the square wave: every S_N is smooth, the limit jumps, and the first
 * peak keeps overshooting by about 9% of the jump however large N is (the Wilbraham–Gibbs phenomenon).
 */
import { computed, ref } from 'vue'
import { Figure, Plot, PlotFunction, PlotRule, Readout, Slider } from '@/viz'
import { firstPeak, squareWave, squareWavePartialSum, wilbrahamGibbsLimit } from '../model'

const N = ref(6)
const S = computed(() => (x: number) => squareWavePartialSum(N.value, x))
const peak = computed(() => squareWavePartialSum(N.value, firstPeak(N.value)))
const rows = computed(() => [
  { tex: 'S_N(\\pi/2)', value: squareWavePartialSum(N.value, Math.PI / 2).toFixed(5), emphasis: 'good' as const },
  { tex: 'S_N(0)', value: '0 for every N, while f jumps from −1 to 1 there' },
  { tex: '\\text{first peak at } x=\\pi/(2N)', value: firstPeak(N.value).toFixed(4) },
  { tex: 'S_N(\\pi/(2N))', value: `${peak.value.toFixed(5)} → ${wilbrahamGibbsLimit.toFixed(5)}`, emphasis: 'bad' as const },
])
</script>

<template>
  <Figure wide>
    <Plot :x="{ min: -Math.PI, max: Math.PI, label: 'x' }" :y="{ min: -1.4, max: 1.4 }" :height="320" label="Fourier partial sums of the square wave">
      <PlotRule :y="wilbrahamGibbsLimit" color="var(--c2)" />
      <PlotFunction :f="squareWave" breaks color="var(--ink)" :width="2.4" />
      <PlotFunction :f="S" :samples="2000" color="var(--c1)" :width="2" />
    </Plot>
    <Readout :rows="rows" style="margin-top: 0.6rem" />
    <template #controls>
      <Slider v-model="N" label="N" :min="1" :max="150" />
    </template>
    <template #caption>
      Black: the square wave f. Blue: the partial sum S<sub>N</sub>(x) = (4/π) Σ<sub>k&lt;N</sub> sin((2k+1)x)/(2k+1), a
      finite sum of smooth waves. Raise N: at each fixed x ≠ 0 the sums settle on f, yet near the jump the first peak
      only moves closer to 0 and never drops below the dashed line at height 1.179. A limit of continuous functions can be
      discontinuous, and "converges at every point" does not mean "converges everywhere at once".
    </template>
  </Figure>
</template>
