<script setup lang="ts">
/**
 * Prerequisite DAG: columns = depth (longest prerequisite chain), rows grouped by subject.
 * Two views: which modules are written (planned ones dashed), and which ones the reader has
 * marked as read (unread ones dashed). Clicking a module pins its prerequisite tree, which stays
 * highlighted and is listed in reading order. View, filters and the pinned module live in the
 * URL (?view=progress&domain=…&subject=…&focus=…&only=1), so a view can be bookmarked.
 */
import { computed, nextTick, onMounted, ref } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { readModules } from '@/notes/store'
import { depths, learningPath } from '@/registry/graph'
import { DOMAINS, type DomainId, type ModuleEntry, moduleById, modules, subjectById, subjects } from '@/registry'

const router = useRouter()
const route = useRoute()

/** A string query parameter, or undefined. */
const param = (key: string) => (typeof route.query[key] === 'string' ? (route.query[key] as string) : undefined)
const setQuery = (patch: Record<string, string | undefined>) => router.replace({ query: { ...route.query, ...patch } })

const VIEWS = { status: 'Availability', progress: 'Reading progress' } as const
type View = keyof typeof VIEWS
const view = computed<View>(() => (param('view') === 'progress' ? 'progress' : 'status'))
const setView = (v: View) => setQuery({ view: v === 'status' ? undefined : v })

const DOMAIN_IDS = Object.keys(DOMAINS) as DomainId[]
/** Checked domains. No `domain` parameter means all of them; otherwise it lists the checked ones, comma-separated. */
const domains = computed<Set<DomainId>>(() => {
  const d = param('domain')
  if (d === undefined) return new Set(DOMAIN_IDS)
  return new Set(d.split(',').filter((x): x is DomainId => x in DOMAINS))
})
const toggleDomain = (id: DomainId) => {
  const next = new Set(domains.value)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  // Keep the subject only if its domain is still checked.
  const keep = subject.value !== 'all' && next.has(subjectById.get(subject.value)!.domain)
  setQuery({
    domain: next.size === DOMAIN_IDS.length ? undefined : DOMAIN_IDS.filter((x) => next.has(x)).join(','),
    subject: keep ? subject.value : undefined,
  })
}
const subject = computed<string>({
  get: () => {
    const s = param('subject')
    return s && subjectById.has(s) ? s : 'all'
  },
  set: (s) => setQuery({ subject: s === 'all' ? undefined : s }),
})
const subjectOptions = computed(() => subjects.filter((s) => domains.value.has(s.domain)))

/** Subject overviews orient the reader and are never prerequisites, so the graph leaves them out. */
const graphModules = modules.filter((m) => m.slug !== 'overview')
const graphIds = new Set(graphModules.map((m) => m.id))

/** The pinned module, whose prerequisite tree stays highlighted. */
const focus = computed(() => {
  const f = param('focus')
  return f && graphIds.has(f) ? f : null
})
const onlyPath = computed(() => focus.value !== null && param('only') === '1')
const setFocus = (id: string | null) => setQuery({ focus: id ?? undefined, only: id ? param('only') : undefined })
const toggleFocus = (id: string) => setFocus(focus.value === id ? null : id)
const setOnlyPath = (on: boolean) => setQuery({ only: on ? '1' : undefined })

/** The pinned module's prerequisites in reading order, followed by the module itself. */
const focusPath = computed(() => (focus.value ? [...learningPath(graphModules, focus.value), focus.value] : []))
const focusSet = computed(() => new Set(focusPath.value))

/** Solid cards are written modules (availability) or read ones (progress); the rest are dashed. */
const solid = (m: ModuleEntry) => (view.value === 'progress' ? readModules.value.has(m.id) : m.status !== 'planned')
const hovered = ref<string | null>(null)

const NODE_W = 210
const NODE_H = 46
const COL_GAP = 70
const ROW_GAP = 14
const PAD = 20

const visible = computed(() =>
  onlyPath.value
    ? graphModules.filter((m) => focusSet.value.has(m.id))
    : graphModules.filter(
        (m) => domains.value.has(m.domain) && (subject.value === 'all' || m.subject === subject.value),
      ),
)
const readCount = computed(() => visible.value.filter((m) => readModules.value.has(m.id)).length)
const availableCount = computed(() => visible.value.filter((m) => m.status !== 'planned').length)
const plannedCount = computed(() => visible.value.length - availableCount.value)

const layout = computed(() => {
  const d = depths(graphModules)
  const columns = new Map<number, ModuleEntry[]>()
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
/** A pinned tree wins over hovering, so it stays put while the pointer moves around. */
const highlight = computed(() => {
  if (focus.value) return focusSet.value
  if (!hovered.value) return null
  return new Set([hovered.value, ...learningPath(graphModules, hovered.value)])
})
const label = (m: ModuleEntry) =>
  `${m.title}${m.status === 'planned' ? ', planned' : ''}${readModules.value.has(m.id) ? ', read' : ''}${
    focus.value === m.id ? ', pinned' : ''
  }`
const truncate = (s: string, n = 28) => (s.length > n ? s.slice(0, n - 1) + '…' : s)
const subjectTitle = (id: string) => subjectById.get(id)?.title ?? id

/** Scroll a node of the graph into the middle of the viewport. */
const scrollTo = (id: string) =>
  nextTick(() =>
    document
      .querySelector(`[data-node="${CSS.escape(id)}"]`)
      ?.scrollIntoView({ block: 'center', inline: 'center', behavior: 'smooth' }),
  )
onMounted(() => {
  if (focus.value) scrollTo(focus.value)
})
</script>

<template>
  <section class="graph-page">
    <header class="graph-header">
      <h1>Knowledge graph</h1>
      <p class="lede">
        Arrows go from a module to the modules that build on it. Hover over a module to highlight its full prerequisite
        path; click it to pin that path, so you can follow it step by step.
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
        <fieldset class="graph-domains" :disabled="onlyPath">
          <legend class="control-label">Domain</legend>
          <label v-for="(d, id) in DOMAINS" :key="id" class="control">
            <input type="checkbox" :checked="domains.has(id)" @change="toggleDomain(id)" />
            {{ d.title }}
          </label>
        </fieldset>
        <label class="control">
          <span class="control-label">Subject</span>
          <select v-model="subject" :disabled="onlyPath">
            <option value="all">All</option>
            <option v-for="s in subjectOptions" :key="s.id" :value="s.id">{{ s.title }}</option>
          </select>
        </label>
      </div>
      <p class="graph-progress muted" role="status">
        <template v-if="view === 'progress'">
          {{ readCount }} of {{ availableCount }} available module{{ availableCount === 1 ? '' : 's' }} read. Mark a
          module at the end of its page.
        </template>
        <template v-else>
          {{ visible.length }} module{{ visible.length === 1 ? '' : 's' }} shown: {{ availableCount }} available,
          {{ plannedCount }} planned.
        </template>
      </p>
    </header>

    <aside v-if="focus" class="graph-focus" aria-label="Pinned prerequisite tree">
      <div class="graph-focus-head">
        <div>
          <span class="control-label">Pinned</span>
          <h2>{{ moduleById.get(focus)!.title }}</h2>
          <p class="muted">
            {{ focusPath.length - 1 }} prerequisite{{ focusPath.length === 2 ? '' : 's' }} in reading order ·
            {{ focusPath.filter((id) => moduleById.get(id)!.status === 'planned').length }} planned
          </p>
        </div>
        <div class="graph-focus-actions">
          <RouterLink class="btn" :to="`/${focus}`">Open module</RouterLink>
          <button type="button" class="btn" :class="{ active: onlyPath }" :aria-pressed="onlyPath" @click="setOnlyPath(!onlyPath)">
            Only this tree
          </button>
          <button type="button" class="btn" @click="setFocus(null)">Unpin</button>
        </div>
      </div>
      <ol class="graph-path">
        <li v-for="id in focusPath" :key="id" :class="{ 'is-planned': moduleById.get(id)!.status === 'planned', 'is-current': id === focus }">
          <RouterLink :to="`/${id}`">{{ moduleById.get(id)!.title }}</RouterLink>
          <span class="muted">
            · {{ subjectTitle(moduleById.get(id)!.subject) }}{{ moduleById.get(id)!.status === 'planned' ? ' · planned' : '' }}
            <template v-if="view === 'progress' && readModules.has(id)"> · read</template>
          </span>
          <button
            v-if="layout.pos.has(id)"
            type="button"
            class="graph-locate"
            :aria-label="`Show ${moduleById.get(id)!.title} in the graph`"
            @click="scrollTo(id)"
          >
            locate
          </button>
        </li>
      </ol>
    </aside>

    <div class="graph-scroll">
      <svg :width="layout.width" :height="layout.height" class="graph" role="img" aria-label="Prerequisite graph">
        <path
          v-for="e in edges"
          :key="e.key"
          :d="e.d"
          class="graph-edge"
          :class="{ dim: highlight && !(highlight.has(e.from) && highlight.has(e.to)), lit: focus && highlight?.has(e.from) && highlight.has(e.to) }"
        />
        <g
          v-for="m in visible"
          :key="m.id"
          :data-node="m.id"
          class="graph-node"
          :class="{
            dashed: !solid(m),
            read: view === 'progress' && readModules.has(m.id),
            dim: highlight && !highlight.has(m.id),
            pinned: focus === m.id,
          }"
          :transform="`translate(${layout.pos.get(m.id)!.x},${layout.pos.get(m.id)!.y})`"
          tabindex="0"
          role="button"
          :aria-pressed="focus === m.id"
          :aria-label="label(moduleById.get(m.id)!)"
          @mouseenter="hovered = m.id"
          @mouseleave="hovered = null"
          @focus="hovered = m.id"
          @blur="hovered = null"
          @click="toggleFocus(m.id)"
          @dblclick="router.push(`/${m.id}`)"
          @keydown.enter.prevent="toggleFocus(m.id)"
          @keydown.space.prevent="toggleFocus(m.id)"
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
