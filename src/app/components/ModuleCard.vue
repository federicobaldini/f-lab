<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { ModuleEntry } from '@/registry'
import ModuleBadges from './ModuleBadges.vue'

defineProps<{ module: ModuleEntry; index?: number }>()
</script>

<template>
  <RouterLink :to="`/${module.id}`" class="module-card" :class="module.status">
    <span v-if="index !== undefined" class="module-index">{{ index }}</span>
    <span class="module-card-body">
      <span class="module-card-title">{{ module.title }}</span>
      <span class="module-card-summary">{{ module.summary }}</span>
      <ModuleBadges :level="module.level" :status="module.status" />
    </span>
  </RouterLink>
</template>
