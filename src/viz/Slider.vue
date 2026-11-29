<script setup lang="ts">
/** Labelled range input with a live value readout. */
const props = withDefaults(
  defineProps<{ label: string; min: number; max: number; step?: number; digits?: number; unit?: string }>(),
  { step: 1, digits: 0, unit: '' },
)
const model = defineModel<number>({ required: true })
</script>

<template>
  <label class="control slider">
    <span class="control-label">{{ label }}</span>
    <input v-model.number="model" type="range" :min="min" :max="max" :step="step" />
    <output>{{ model.toFixed(props.digits) }}{{ unit }}</output>
  </label>
</template>
