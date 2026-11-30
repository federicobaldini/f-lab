<script setup lang="ts">
/** Standard figure frame: stage, optional controls row, caption. It always stays within the text column. */
defineProps<{ caption?: string }>()
</script>

<template>
  <figure class="figure">
    <div class="figure-stage"><slot /></div>
    <div v-if="$slots.controls" class="figure-controls"><slot name="controls" /></div>
    <figcaption v-if="caption || $slots.caption">
      <slot name="caption">{{ caption }}</slot>
    </figcaption>
  </figure>
</template>
