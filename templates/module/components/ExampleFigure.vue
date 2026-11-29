<script setup lang="ts">
import { computed, ref } from 'vue'
import { c } from '@/numerics/complex'
import { Figure, Plane, PlaneArrow, PlanePoint, Readout, square } from '@/viz'

const z = ref(c(1, 1))
const rows = computed(() => [{ tex: '|z|', value: Math.hypot(z.value.re, z.value.im).toFixed(3) }])
</script>

<template>
  <Figure caption="TODO: what to try, and what to notice.">
    <div class="two">
      <Plane :view="square(3)" label="TODO: accessible description">
        <PlaneArrow :to="z" color="var(--c1)" />
        <PlanePoint v-model="z" label="z" />
      </Plane>
      <Readout :rows="rows" />
    </div>
  </Figure>
</template>
