<script setup lang="ts">
/**
 * Parent route of the graph views. Switching view keeps the domain, subject and view filters,
 * so the same selection can be compared across views.
 */
import { computed } from 'vue'
import { RouterLink, RouterView, useRoute } from 'vue-router'

const route = useRoute()
const TABS = [
  { path: '/graph', label: 'Modules' },
  { path: '/graph/subjects', label: 'Subjects' },
] as const
const carried = computed(() => {
  const q: Record<string, string> = {}
  for (const k of ['domain', 'subject', 'view']) if (typeof route.query[k] === 'string') q[k] = route.query[k] as string
  return q
})
</script>

<template>
  <div>
    <nav class="graph-tabs chips" aria-label="Graph visualisations">
      <RouterLink
        v-for="t in TABS"
        :key="t.path"
        :to="{ path: t.path, query: t.path === '/graph/subjects' ? { domain: carried.domain, view: carried.view } : carried }"
        class="chip"
        active-class=""
        exact-active-class="active"
      >
        {{ t.label }}
      </RouterLink>
    </nav>
    <RouterView />
  </div>
</template>
