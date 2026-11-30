<script setup lang="ts">
/**
 * Subject map: one node per subject, one link per pair of subjects whose modules depend on each
 * other, weighted by the number of module-level prerequisites. Layered layout (see registry/layout).
 * Hover a subject to see what it builds on (accent) and, if dependents are shown, what builds on it (green).
 */
import { computed, nextTick, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { readModules } from '@/notes/store'
import { DOMAINS, modules, subjectById, subjects } from '@/registry'
import {
  ancestorSets,
  breakCycles,
  descendants,
  layeredLayout,
  subjectLinks,
  transitiveReduction,
} from '@/registry/layout'
import { edgePath, placeBoxes } from '@/app/graph/geometry'
import { VIEWS, domainColour, useGraphQuery } from '@/app/graph/useGraphQuery'

const q = useGraphQuery()
const allLinks = computed(() => q.param('links') === 'all')
const setAllLinks = (on: boolean) => q.setQuery({ links: on ? 'all' : undefined })

const topicModules = modules.filter((m) => m.slug !== 'overview')
const links = subjectLinks(topicModules)
const weight = new Map(links.map((l) => [`${l.from}>${l.to}`, l.weight]))

/** Per-subject counts: topic modules, written ones, read ones. */
const stats = computed(() => {
  const out = new Map<string, { total: number; written: number; read: number }>()
  for (const m of topicModules) {
    const s = out.get(m.subject) ?? { total: 0, written: 0, read: 0 }
    s.total++
    if (m.status !== 'planned') s.written++
    if (readModules.value.has(m.id)) s.read++
    out.set(m.subject, s)
  }
  return out
})

/** The whole subject graph, made acyclic; the removed edges are drawn dashed. */
const full = breakCycles(subjects.map((s) => ({ id: s.id, prerequisites: links.filter((l) => l.to === s.id).map((l) => l.from) })))
const feedback = new Set(full.removed.map(([a, b]) => `${a}>${b}`))
const ancestors = ancestorSets(full.nodes)

const focus = computed(() => (q.focus.value && subjectById.has(q.focus.value) ? q.focus.value : null))
const treeOf = (id: string) =>
  new Set([id, ...ancestors.get(id)!, ...(q.dependents.value ? descendants(full.nodes, id) : [])])
const only = computed(() => focus.value !== null && q.only.value)

const shown = computed(() =>
  only.value ? subjects.filter((s) => treeOf(focus.value!).has(s.id)) : subjects.filter((s) => q.domains.value.has(s.domain)),
)
const graphNodes = computed(() => {
  const ids = new Set(shown.value.map((s) => s.id))
  const nodes = full.nodes.filter((n) => ids.has(n.id)).map((n) => ({ id: n.id, prerequisites: n.prerequisites.filter((p) => ids.has(p)) }))
  return allLinks.value ? nodes : transitiveReduction(nodes)
})
const order = (id: string) => `${DOMAINS[subjectById.get(id)!.domain].order}${subjectById.get(id)!.title}`
const layout = computed(() => layeredLayout(graphNodes.value, { key: order, sweeps: 12 }))
const SIZES = { nodeW: 220, nodeH: 64, laneH: 6, colGap: 110, rowGap: 22, pad: 24 }
const geometry = computed(() => placeBoxes(layout.value, SIZES))

const hovered = ref<string | null>(null)
const active = computed(() => focus.value ?? hovered.value)
const up = computed(() => (active.value ? ancestors.get(active.value)! : null))
const down = computed(() =>
  active.value ? (q.dependents.value ? descendants(full.nodes, active.value) : new Set<string>()) : null,
)

const edges = computed(() => {
  const shownIds = new Set(shown.value.map((s) => s.id))
  const drawn = graphNodes.value.flatMap((n) => n.prerequisites.map((p) => ({ from: p, to: n.id, dashed: false })))
  const back = full.removed
    .filter(([a, b]) => shownIds.has(a) && shownIds.has(b))
    .map(([a, b]) => ({ from: a, to: b, dashed: true }))
  return [...drawn, ...back].map((e) => {
    const w = weight.get(`${e.from}>${e.to}`) ?? 1
    const a = active.value
    const upstream = a !== null && (e.to === a || up.value!.has(e.to)) && up.value!.has(e.from)
    const downstream = a !== null && (e.from === a || down.value!.has(e.from)) && down.value!.has(e.to)
    return {
      ...e,
      key: `${e.from}>${e.to}`,
      width: 1 + 1.3 * Math.log2(w),
      weight: w,
      upstream,
      downstream,
      // Back edges go right to left, so they are drawn as a plain curve between the two boxes.
      d: e.dashed ? backPath(e.from, e.to) : edgePath(layout.value, geometry.value.boxes, e.from, e.to),
    }
  })
})
const backPath = (from: string, to: string) => {
  const a = geometry.value.boxes.get(from)!
  const b = geometry.value.boxes.get(to)!
  const x0 = a.x + a.w / 2
  const y0 = a.y + a.h
  const x1 = b.x + b.w / 2
  const y1 = b.y + b.h
  const drop = 60 + Math.abs(x1 - x0) / 6
  return `M${x0},${y0} C${x0},${y0 + drop} ${x1},${y1 + drop} ${x1},${y1}`
}

const nodeState = (id: string) => {
  const a = active.value
  if (!a) return ''
  if (id === a) return 'pinned'
  if (up.value!.has(id)) return 'upstream'
  if (down.value!.has(id)) return 'downstream'
  return 'dim'
}
const subline = (id: string) => {
  const s = stats.value.get(id)!
  return q.view.value === 'progress' ? `${s.read} of ${s.written} written read` : `${s.written} of ${s.total} written`
}
const barWidth = (id: string) => {
  const s = stats.value.get(id)!
  const part = q.view.value === 'progress' ? s.read : s.written
  return s.total ? (SIZES.nodeW - 24) * (part / s.total) : 0
}
const truncate = (s: string, n = 26) => (s.length > n ? s.slice(0, n - 1) + '…' : s)

/** Direct neighbours of the pinned subject, heaviest first. */
const neighbours = (id: string, dir: 'in' | 'out') =>
  links
    .filter((l) => (dir === 'in' ? l.to === id : l.from === id))
    .map((l) => ({ id: dir === 'in' ? l.from : l.to, weight: l.weight }))
    .sort((a, b) => b.weight - a.weight)

const scrollTo = (id: string) =>
  nextTick(() =>
    document.querySelector(`[data-node="${CSS.escape(id)}"]`)?.scrollIntoView({ block: 'center', inline: 'center', behavior: 'smooth' }),
  )
onMounted(() => {
  if (focus.value) scrollTo(focus.value)
})
</script>

<template>
  <section class="graph-page">
    <header class="graph-header">
      <h1>Subject map</h1>
      <p class="lede">
        One box per subject. An arrow from A to B means modules of B build on modules of A; thicker arrows carry more
        prerequisites. Hover over a subject to see what it builds on (blue), and what builds on it (green) if dependents
        are shown; click it to pin.
        Dashed arrows close a loop between subjects.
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
        <label class="control">
          <input type="checkbox" :checked="allLinks" @change="setAllLinks(!allLinks)" />
          Show implied links
        </label>
        <label class="control">
          <input type="checkbox" :checked="q.dependents.value" @change="q.setDependents(!q.dependents.value)" />
          Show dependents
        </label>
      </div>
      <p class="graph-progress muted" role="status">
        {{ shown.length }} subject{{ shown.length === 1 ? '' : 's' }}, {{ edges.length }} link{{ edges.length === 1 ? '' : 's' }}
        <template v-if="!allLinks"> (links implied by a longer chain are hidden)</template>.
      </p>
    </header>

    <aside v-if="focus" class="graph-focus" aria-label="Pinned subject">
      <div class="graph-focus-head">
        <div>
          <span class="control-label">Pinned</span>
          <h2>{{ subjectById.get(focus)!.title }}</h2>
          <p class="muted">
            {{ stats.get(focus)!.written }} of {{ stats.get(focus)!.total }} modules written ·
            {{ stats.get(focus)!.read }} read · builds on {{ ancestors.get(focus)!.size }} subjects, needed by
            {{ descendants(full.nodes, focus).size }}
          </p>
        </div>
        <div class="graph-focus-actions">
          <RouterLink class="btn" :to="`/${focus}`">Open subject</RouterLink>
          <RouterLink class="btn" :to="{ path: '/graph', query: { subject: focus } }">Its modules</RouterLink>
          <button type="button" class="btn" :class="{ active: only }" :aria-pressed="only" @click="q.setOnly(!only)">
            Only this tree
          </button>
          <button type="button" class="btn" @click="q.setFocus(null)">Unpin</button>
        </div>
      </div>
      <p class="graph-summary">{{ subjectById.get(focus)!.summary }}</p>
      <div class="two graph-neighbours">
        <div>
          <h3>Builds on</h3>
          <ul v-if="neighbours(focus, 'in').length" class="graph-path">
            <li v-for="n in neighbours(focus, 'in')" :key="n.id">
              <button type="button" class="graph-link" @click="q.setFocus(n.id)">{{ subjectById.get(n.id)!.title }}</button>
              <span class="muted"> · {{ n.weight }} link{{ n.weight === 1 ? '' : 's' }}</span>
            </li>
          </ul>
          <p v-else class="muted">Nothing: a starting point.</p>
        </div>
        <div>
          <h3>Needed by</h3>
          <ul v-if="neighbours(focus, 'out').length" class="graph-path">
            <li v-for="n in neighbours(focus, 'out')" :key="n.id">
              <button type="button" class="graph-link" @click="q.setFocus(n.id)">{{ subjectById.get(n.id)!.title }}</button>
              <span class="muted"> · {{ n.weight }} link{{ n.weight === 1 ? '' : 's' }}</span>
            </li>
          </ul>
          <p v-else class="muted">No other subject builds on it yet.</p>
        </div>
      </div>
    </aside>

    <div class="graph-scroll">
      <svg :width="geometry.width" :height="geometry.height + 80" class="graph" role="img" aria-label="Subject map">
        <path
          v-for="e in edges"
          :key="e.key"
          :d="e.d"
          class="graph-edge"
          :class="{ dashed: e.dashed, lit: e.upstream, 'lit-down': e.downstream, dim: active && !e.upstream && !e.downstream }"
          :style="{ strokeWidth: e.width }"
        >
          <title>{{ subjectById.get(e.from)!.title }} → {{ subjectById.get(e.to)!.title }}: {{ e.weight }} prerequisite link{{ e.weight === 1 ? '' : 's' }}</title>
        </path>
        <g
          v-for="s in shown"
          :key="s.id"
          :data-node="s.id"
          class="graph-node"
          :class="nodeState(s.id)"
          :transform="`translate(${geometry.boxes.get(s.id)!.x},${geometry.boxes.get(s.id)!.y})`"
          tabindex="0"
          role="button"
          :aria-pressed="focus === s.id"
          :aria-label="`${s.title}, ${subline(s.id)}`"
          @mouseenter="hovered = s.id"
          @mouseleave="hovered = null"
          @focus="hovered = s.id"
          @blur="hovered = null"
          @click="q.toggleFocus(s.id)"
          @dblclick="$router.push(`/${s.id}`)"
          @keydown.enter.prevent="q.toggleFocus(s.id)"
          @keydown.space.prevent="q.toggleFocus(s.id)"
        >
          <rect :width="SIZES.nodeW" :height="SIZES.nodeH" rx="8" />
          <rect :width="5" :height="SIZES.nodeH" rx="2" class="graph-stripe" :style="{ fill: domainColour(s.domain) }" />
          <text x="16" y="22" class="graph-title">{{ truncate(s.title) }}</text>
          <text x="16" y="40" class="graph-sub">{{ subline(s.id) }}</text>
          <rect x="16" y="50" :width="SIZES.nodeW - 24" height="4" rx="2" class="graph-bar-track" />
          <rect x="16" y="50" :width="barWidth(s.id)" height="4" rx="2" class="graph-bar" />
        </g>
      </svg>
    </div>
  </section>
</template>
