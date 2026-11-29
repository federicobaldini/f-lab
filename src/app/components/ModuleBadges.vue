<script setup lang="ts">
import type { Level, Status } from '@/registry'

defineProps<{ level: Level; status: Status; read?: boolean }>()
</script>

<template>
  <span class="badges">
    <span class="badge level" :data-level="level">{{ level }}</span>
    <span v-if="status !== 'published'" class="badge status" :data-status="status">{{ status }}</span>
    <span v-if="read" class="badge read">✓ read</span>
  </span>
</template>
