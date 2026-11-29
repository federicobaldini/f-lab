<script setup lang="ts">
/** Standard figure frame: stage, optional controls row, caption. `wide` breaks out of the text column. */
withDefaults(defineProps<{ caption?: string; wide?: boolean }>(), { wide: false })
</script>

<template>
  <figure class="figure" :class="{ wide }">
    <div class="figure-stage"><slot /></div>
    <div v-if="$slots.controls" class="figure-controls"><slot name="controls" /></div>
    <figcaption v-if="caption || $slots.caption">
      <slot name="caption">{{ caption }}</slot>
    </figcaption>
  </figure>
</template>
