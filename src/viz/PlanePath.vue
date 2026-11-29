<script setup lang="ts">
/** Polyline through world points; extra attributes (stroke, class, …) are forwarded. */
import { computed, inject } from 'vue'
import type { C } from '@/numerics/complex'
import { PLANE, pathData } from './plane'

const props = withDefaults(defineProps<{ points: readonly C[]; closed?: boolean }>(), { closed: false })
const ctx = inject(PLANE)!
const d = computed(() => pathData(ctx, props.points, props.closed))
</script>

<template>
  <path class="plane-path" :d="d" />
</template>
