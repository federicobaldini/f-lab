<script setup lang="ts">
/** Marks a module as read (or not yet), saved with the reader's notes. */
import { computed } from 'vue'
import { readModules, setRead } from './store'

const props = defineProps<{ module: string }>()
const read = computed(() => readModules.value.has(props.module))
</script>

<template>
  <div class="read-toggle">
    <button type="button" class="btn" :class="{ active: read }" :aria-pressed="read" @click="setRead(module, !read)">
      <span aria-hidden="true">{{ read ? '✓' : '○' }}</span> {{ read ? 'Read' : 'Mark as read' }}
    </button>
    <span class="muted">
      {{ read ? 'This module is marked as read in the knowledge graph.' : 'Done with this module? Mark it to track your progress in the knowledge graph.' }}
    </span>
  </div>
</template>
