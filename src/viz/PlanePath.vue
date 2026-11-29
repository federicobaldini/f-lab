<script setup lang="ts">
/** Polyline through world points; extra attributes (stroke, class, …) are forwarded. */
import { computed, inject } from 'vue'
import { PLANE, pathData, type Point } from './plane'

const props = withDefaults(defineProps<{ points: readonly Point[]; closed?: boolean }>(), { closed: false })
const ctx = inject(PLANE)!
const d = computed(() => pathData(ctx, props.points, props.closed))
</script>

<template>
  <path class="plane-path" :d="d" />
</template>
