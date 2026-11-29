<script setup lang="ts">
/**
 * Prerequisite DAG: columns = depth (longest prerequisite chain), rows grouped by subject.
 * Two views: which modules are written (planned ones dashed), and which ones the reader has
 * marked as read (unread ones dashed). The view is kept in the URL (?view=progress).
 */
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { readModules } from '@/notes/store'
import { depths, learningPath } from '@/registry/graph'
import { DOMAINS, type DomainId, type ModuleEntry, moduleById, modules } from '@/registry'

const router = useRouter()
const route = useRoute()
const domain = ref<DomainId | 'all'>('all')

const VIEWS = { status: 'Availability', progress: 'Reading progress' } as const
type View = keyof typeof VIEWS
const view = computed<View>(() => (route.query.view === 'progress' ? 'progress' : 'status'))
const setView = (v: View) => router.replace({ query: { ...route.query, view: v === 'status' ? undefined : v } })

/** Solid cards are written modules (availability) or read ones (progress); the rest are dashed. */
const solid = (m: ModuleEntry) => (view.value === 'progress' ? readModules.value.has(m.id) : m.status !== 'planned')
const readCount = computed(() => visible.value.filter((m) => readModules.value.has(m.id)).length)
const availableCount = computed(() => visible.value.filter((m) => m.status !== 'planned').length)
const hovered = ref<string | null>(null)

const NODE_W = 210
const NODE_H = 46
const COL_GAP = 70
const ROW_GAP = 14
const PAD = 20

const visible = computed(() => modules.filter((m) => domain.value === 'all' || m.domain === domain.value))
const layout = computed(() => {
  const d = depths(modules)
  const columns = new Map<number, typeof modules>()
  for (const m of visible.value) {
    const k = d.get(m.id) ?? 0
    columns.set(k, [...(columns.get(k) ?? []), m])
  }
  const pos = new Map<string, { x: number; y: number }>()
  let maxRows = 0
  const keys = [...columns.keys()].sort((a, b) => a - b)
  keys.forEach((k, col) => {
    const ms = columns.get(k)!.sort((a, b) => a.subject.localeCompare(b.subject) || a.order - b.order)
    maxRows = Math.max(maxRows, ms.length)
    ms.forEach((m, row) => pos.set(m.id, { x: PAD + col * (NODE_W + COL_GAP), y: PAD + row * (NODE_H + ROW_GAP) }))
  })
  return {
    pos,
    width: PAD * 2 + Math.max(1, keys.length) * (NODE_W + COL_GAP) - COL_GAP,
    height: PAD * 2 + Math.max(1, maxRows) * (NODE_H + ROW_GAP) - ROW_GAP,
  }
})
const edges = computed(() =>
  visible.value.flatMap((m) =>
    m.prerequisites
      .filter((p) => layout.value.pos.has(p))
      .map((p) => {
        const a = layout.value.pos.get(p)!
        const b = layout.value.pos.get(m.id)!
        const x0 = a.x + NODE_W
        const y0 = a.y + NODE_H / 2
        const x1 = b.x
        const y1 = b.y + NODE_H / 2
        const mx = (x0 + x1) / 2
        return { key: `${p}->${m.id}`, from: p, to: m.id, d: `M${x0},${y0} C${mx},${y0} ${mx},${y1} ${x1},${y1}` }
      }),
  ),
)
const highlight = computed(() => {
  if (!hovered.value) return null
  return new Set([hovered.value, ...learningPath(modules, hovered.value)])
})
const label = (m: ModuleEntry) =>
  `${m.title}${m.status === 'planned' ? ', planned' : ''}${readModules.value.has(m.id) ? ', read' : ''}`
const truncate = (s: string, n = 28) => (s.length > n ? s.slice(0, n - 1) + '…' : s)
</script>

<template>
  <section class="graph-page">
    <header class="graph-header">
      <h1>Knowledge graph</h1>
      <p class="lede">
        Arrows go from a module to the modules that build on it. Hover over a module to highlight its full prerequisite
        path.
        <template v-if="view === 'progress'">
          Solid boxes are modules you have marked as read; dashed boxes are still to read.
        </template>
        <template v-else>Dashed boxes are planned modules.</template>
      </p>
      <div class="graph-controls">
        <div class="chips" role="group" aria-label="View">
          <button
            v-for="(title, v) in VIEWS"
            :key="v"
            type="button"
            class="chip"
            :class="{ active: view === v }"
            :aria-pressed="view === v"
            @click="setView(v)"
          >
            {{ title }}
          </button>
        </div>
        <label class="control">
          <span class="control-label">Domain</span>
          <select v-model="domain">
            <option value="all">All</option>
            <option v-for="(d, id) in DOMAINS" :key="id" :value="id">{{ d.title }}</option>
          </select>
        </label>
      </div>
      <p v-if="view === 'progress'" class="graph-progress muted" role="status">
        {{ readCount }} of {{ availableCount }} available module{{ availableCount === 1 ? '' : 's' }} read.
        Mark a module at the end of its page.
      </p>
    </header>
    <div class="graph-scroll">
      <svg :width="layout.width" :height="layout.height" class="graph" role="img" aria-label="Prerequisite graph">
        <path
          v-for="e in edges"
          :key="e.key"
          :d="e.d"
          class="graph-edge"
          :class="{ dim: highlight && !(highlight.has(e.from) && highlight.has(e.to)) }"
        />
        <g
          v-for="m in visible"
          :key="m.id"
          class="graph-node"
          :class="{ dashed: !solid(m), read: view === 'progress' && readModules.has(m.id), dim: highlight && !highlight.has(m.id) }"
          :transform="`translate(${layout.pos.get(m.id)!.x},${layout.pos.get(m.id)!.y})`"
          tabindex="0"
          role="link"
          :aria-label="label(moduleById.get(m.id)!)"
          @mouseenter="hovered = m.id"
          @mouseleave="hovered = null"
          @focus="hovered = m.id"
          @blur="hovered = null"
          @click="router.push(`/${m.id}`)"
          @keydown.enter="router.push(`/${m.id}`)"
        >
          <rect :width="NODE_W" :height="NODE_H" rx="8" />
          <text x="12" y="19" class="graph-title">{{ truncate(m.title) }}</text>
          <text v-if="view === 'progress' && readModules.has(m.id)" :x="NODE_W - 12" y="19" class="graph-check" text-anchor="end" aria-hidden="true">✓</text>
          <text x="12" y="36" class="graph-sub">{{ truncate(m.subject.split('/')[1]!.replaceAll('-', ' '), 32) }}</text>
        </g>
      </svg>
    </div>
  </section>
</template>
