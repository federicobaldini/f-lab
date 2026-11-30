<script setup lang="ts">
/**
 * The module graph, drawn with a layered (Sugiyama) layout:
 * - columns are recomputed for what is shown, and roots sit next to the modules that use them;
 * - long arrows are routed through lanes and ordered with the nodes, which removes most crossings;
 * - arrows implied by a longer chain are hidden unless asked for;
 * - boxes carry their domain colour; hover or pin shows prerequisites (blue) and, if asked for, dependents (green);
 * - a search box and zoom help to find a module among hundreds.
 */
import { computed, nextTick, onMounted, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { readModules } from '@/notes/store'
import { learningPath } from '@/registry/graph'
import { DOMAINS, type ModuleEntry, moduleById, modules, subjectById, subjects } from '@/registry'
import { ancestorSets, descendants, layeredLayout, transitiveReduction } from '@/registry/layout'
import { edgePath, placeBoxes } from '@/app/graph/geometry'
import { VIEWS, domainColour, useGraphQuery } from '@/app/graph/useGraphQuery'

const router = useRouter()
const q = useGraphQuery()
const allLinks = computed(() => q.param('links') === 'all')
const setAllLinks = (on: boolean) => q.setQuery({ links: on ? 'all' : undefined })

/** Subject overviews are never prerequisites, so the graph leaves them out. */
const graphModules = modules.filter((m) => m.slug !== 'overview')
const graphIds = new Set(graphModules.map((m) => m.id))
const ancestors = ancestorSets(graphModules)

const focus = computed(() => (q.focus.value && graphIds.has(q.focus.value) ? q.focus.value : null))
const only = computed(() => focus.value !== null && q.only.value)
const subjectOptions = computed(() => subjects.filter((s) => q.domains.value.has(s.domain)))

const visible = computed<ModuleEntry[]>(() => {
  if (only.value) {
    const below = q.dependents.value ? descendants(graphModules, focus.value!) : []
    const tree = new Set([focus.value!, ...ancestors.get(focus.value!)!, ...below])
    return graphModules.filter((m) => tree.has(m.id))
  }
  return graphModules.filter(
    (m) => q.domains.value.has(m.domain) && (q.subject.value === 'all' || m.subject === q.subject.value),
  )
})
const graphNodes = computed(() => {
  const nodes = visible.value.map((m) => ({ id: m.id, prerequisites: m.prerequisites }))
  return allLinks.value ? nodes : transitiveReduction(nodes)
})
const order = (id: string) => {
  const m = moduleById.get(id)!
  return `${DOMAINS[m.domain].order}${m.subject}${String(m.order).padStart(3, '0')}`
}
const layout = computed(() => layeredLayout(graphNodes.value, { key: order, sweeps: 10 }))

const zoom = ref(1)
const SIZES = { nodeW: 210, nodeH: 46, laneH: 5, colGap: 80, rowGap: 12, pad: 20 }
const geometry = computed(() => placeBoxes(layout.value, SIZES))

const hovered = ref<string | null>(null)
const active = computed(() => focus.value ?? hovered.value)
const up = computed(() => (active.value ? ancestors.get(active.value)! : null))
const down = computed(() =>
  active.value ? (q.dependents.value ? descendants(graphModules, active.value) : new Set<string>()) : null,
)

const edges = computed(() =>
  graphNodes.value.flatMap((n) =>
    n.prerequisites.map((p) => {
      const a = active.value
      const upstream = a !== null && (n.id === a || up.value!.has(n.id)) && up.value!.has(p)
      const downstream = a !== null && (p === a || down.value!.has(p)) && down.value!.has(n.id)
      return { key: `${p}>${n.id}`, upstream, downstream, d: edgePath(layout.value, geometry.value.boxes, p, n.id) }
    }),
  ),
)
const nodeState = (id: string) => {
  const a = active.value
  if (!a) return ''
  if (id === a) return 'pinned'
  if (up.value!.has(id)) return 'upstream'
  if (down.value!.has(id)) return 'downstream'
  return 'dim'
}
const solid = (m: ModuleEntry) => (q.view.value === 'progress' ? readModules.value.has(m.id) : m.status !== 'planned')
const availableCount = computed(() => visible.value.filter((m) => m.status !== 'planned').length)
const readCount = computed(() => visible.value.filter((m) => readModules.value.has(m.id)).length)
const truncate = (s: string, n = 28) => (s.length > n ? s.slice(0, n - 1) + '…' : s)

const focusPath = computed(() => (focus.value ? [...learningPath(graphModules, focus.value), focus.value] : []))
const dependentsCount = computed(() => (focus.value ? descendants(graphModules, focus.value).size : 0))

const scrollTo = (id: string) =>
  nextTick(() =>
    document.querySelector(`[data-node="${CSS.escape(id)}"]`)?.scrollIntoView({ block: 'center', inline: 'center', behavior: 'smooth' }),
  )
onMounted(() => {
  if (focus.value) scrollTo(focus.value)
})

/** Search among the modules shown: Enter pins the first match and scrolls to it. */
const search = ref('')
const matches = computed(() => {
  const s = search.value.trim().toLowerCase()
  if (s.length < 2) return []
  return visible.value.filter((m) => m.title.toLowerCase().includes(s)).slice(0, 8)
})
const pickMatch = (id: string | undefined) => {
  if (!id) return
  q.setFocus(id)
  search.value = ''
  scrollTo(id)
}
</script>

<template>
  <section class="graph-page">
    <header class="graph-header">
      <h1>Knowledge graph</h1>
      <p class="lede">
        Arrows go from a module to the modules that build on it; long arrows run in lanes, and arrows implied by a longer
        chain are hidden. Hover over a module to see its prerequisites (blue), and what builds on it (green) if
        dependents are shown; click to pin the tree so you can follow it step by step, double-click to open the module. Dashed boxes are
        {{ q.view.value === 'progress' ? 'modules you have not read yet' : 'planned modules' }}.
      </p>
      <div class="graph-controls">
        <div class="chips" role="group" aria-label="View">
          <button
            v-for="(title, v) in VIEWS"
            :key="v"
            type="button"
            class="chip"
            :class="{ active: q.view.value === v }"
            :aria-pressed="q.view.value === v"
            @click="q.setView(v)"
          >
            {{ title }}
          </button>
        </div>
        <fieldset class="graph-domains" :disabled="only">
          <legend class="control-label">Domain</legend>
          <label v-for="(d, id) in DOMAINS" :key="id" class="control">
            <input type="checkbox" :checked="q.domains.value.has(id)" @change="q.toggleDomain(id)" />
            <span class="graph-swatch" :style="{ background: domainColour(id) }" aria-hidden="true" />
            {{ d.title }}
          </label>
        </fieldset>
      </div>
      <div class="graph-controls">
        <label class="control">
          <span class="control-label">Subject</span>
          <select :value="q.subject.value" :disabled="only" @change="q.setSubject(($event.target as HTMLSelectElement).value)">
            <option value="all">All</option>
            <option v-for="s in subjectOptions" :key="s.id" :value="s.id">{{ s.title }}</option>
          </select>
        </label>
        <label class="control">
          <input type="checkbox" :checked="allLinks" @change="setAllLinks(!allLinks)" />
          Show implied links
        </label>
        <label class="control">
          <input type="checkbox" :checked="q.dependents.value" @change="q.setDependents(!q.dependents.value)" />
          Show dependents
        </label>
        <div class="graph-search">
          <label class="control">
            <span class="control-label">Find</span>
            <input
              v-model="search"
              class="text-input"
              type="search"
              placeholder="module title"
              aria-label="Find a module in the graph"
              @keydown.enter.prevent="pickMatch(matches[0]?.id)"
            />
          </label>
          <ul v-if="matches.length" class="graph-matches" role="listbox">
            <li v-for="m in matches" :key="m.id">
              <button type="button" @click="pickMatch(m.id)">
                {{ m.title }} <span class="muted">· {{ subjectById.get(m.subject)!.title }}</span>
              </button>
            </li>
          </ul>
        </div>
        <div class="chips" role="group" aria-label="Zoom">
          <button type="button" class="chip" aria-label="Zoom out" @click="zoom = Math.max(0.3, zoom / 1.25)">−</button>
          <button type="button" class="chip" @click="zoom = 1">{{ Math.round(zoom * 100) }}%</button>
          <button type="button" class="chip" aria-label="Zoom in" @click="zoom = Math.min(2, zoom * 1.25)">+</button>
        </div>
      </div>
      <p class="graph-progress muted" role="status">
        <template v-if="q.view.value === 'progress'">
          {{ readCount }} of {{ availableCount }} available module{{ availableCount === 1 ? '' : 's' }} read.
        </template>
        <template v-else>
          {{ visible.length }} modules shown: {{ availableCount }} available, {{ visible.length - availableCount }} planned ·
          {{ edges.length }} arrows{{ allLinks ? '' : ' (implied ones hidden)' }}.
        </template>
      </p>
    </header>

    <aside v-if="focus" class="graph-focus" aria-label="Pinned module">
      <div class="graph-focus-head">
        <div>
          <span class="control-label">Pinned</span>
          <h2>{{ moduleById.get(focus)!.title }}</h2>
          <p class="muted">
            {{ focusPath.length - 1 }} prerequisite{{ focusPath.length === 2 ? '' : 's' }} in reading order · needed by
            {{ dependentsCount }} module{{ dependentsCount === 1 ? '' : 's' }}
          </p>
        </div>
        <div class="graph-focus-actions">
          <RouterLink class="btn" :to="`/${focus}`">Open module</RouterLink>
          <button type="button" class="btn" :class="{ active: only }" :aria-pressed="only" @click="q.setOnly(!only)">
            Only this tree
          </button>
          <button type="button" class="btn" @click="q.setFocus(null)">Unpin</button>
        </div>
      </div>
      <ol class="graph-path">
        <li
          v-for="id in focusPath"
          :key="id"
          :class="{ 'is-planned': moduleById.get(id)!.status === 'planned', 'is-current': id === focus }"
        >
          <RouterLink :to="`/${id}`">{{ moduleById.get(id)!.title }}</RouterLink>
          <span class="muted">
            · {{ subjectById.get(moduleById.get(id)!.subject)!.title }}{{ moduleById.get(id)!.status === 'planned' ? ' · planned' : '' }}
          </span>
          <button v-if="geometry.boxes.has(id)" type="button" class="graph-locate" @click="scrollTo(id)">locate</button>
        </li>
      </ol>
    </aside>

    <div class="graph-scroll">
      <svg
        :width="geometry.width * zoom"
        :height="geometry.height * zoom"
        :viewBox="`0 0 ${geometry.width} ${geometry.height}`"
        class="graph"
        role="img"
        aria-label="Prerequisite graph"
      >
        <path
          v-for="e in edges"
          :key="e.key"
          :d="e.d"
          class="graph-edge"
          :class="{ lit: e.upstream, 'lit-down': e.downstream, dim: active && !e.upstream && !e.downstream }"
        />
        <g
          v-for="m in visible"
          :key="m.id"
          :data-node="m.id"
          class="graph-node"
          :class="[nodeState(m.id), { dashed: !solid(m), read: q.view.value === 'progress' && readModules.has(m.id) }]"
          :transform="`translate(${geometry.boxes.get(m.id)!.x},${geometry.boxes.get(m.id)!.y})`"
          tabindex="0"
          role="button"
          :aria-pressed="focus === m.id"
          :aria-label="`${m.title}${m.status === 'planned' ? ', planned' : ''}${readModules.has(m.id) ? ', read' : ''}`"
          @mouseenter="hovered = m.id"
          @mouseleave="hovered = null"
          @focus="hovered = m.id"
          @blur="hovered = null"
          @click="q.toggleFocus(m.id)"
          @dblclick="router.push(`/${m.id}`)"
          @keydown.enter.prevent="q.toggleFocus(m.id)"
          @keydown.space.prevent="q.toggleFocus(m.id)"
        >
          <rect :width="SIZES.nodeW" :height="SIZES.nodeH" rx="8" />
          <rect :width="4" :height="SIZES.nodeH" rx="2" class="graph-stripe" :style="{ fill: domainColour(m.domain) }" />
          <text x="14" y="19" class="graph-title">{{ truncate(m.title) }}</text>
          <text v-if="q.view.value === 'progress' && readModules.has(m.id)" :x="SIZES.nodeW - 12" y="19" class="graph-check" text-anchor="end" aria-hidden="true">✓</text>
          <text x="14" y="36" class="graph-sub">{{ truncate(subjectById.get(m.subject)!.title, 32) }}</text>
        </g>
      </svg>
    </div>
  </section>
</template>
