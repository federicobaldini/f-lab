<script setup lang="ts">
/** Compact table of live quantities; labels are TeX. */
import Tex from './Tex.vue'

defineProps<{ rows: readonly { tex: string; value: string; emphasis?: 'good' | 'bad' }[] }>()
</script>

<template>
  <dl class="readout">
    <template v-for="r in rows" :key="r.tex">
      <dt><Tex :tex="r.tex" /></dt>
      <dd :class="r.emphasis">{{ r.value }}</dd>
    </template>
  </dl>
</template>
