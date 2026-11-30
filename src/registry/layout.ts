/**
 * Layered (Sugiyama-style) layout of prerequisite graphs, plus the helpers the graph views need:
 * transitive reduction, cycle breaking, ancestor/descendant sets and the subject-level graph.
 * Pure functions, no Vue.
 */
import type { GraphNode } from './graph'

/** Prerequisites restricted to ids present in `nodes`. */
function restrict(nodes: readonly GraphNode[]): Map<string, string[]> {
  const ids = new Set(nodes.map((n) => n.id))
  return new Map(nodes.map((n) => [n.id, n.prerequisites.filter((p) => ids.has(p) && p !== n.id)]))
}

/** Reverse adjacency: id → ids that list it as a prerequisite. */
export function successorMap(prereqs: ReadonlyMap<string, readonly string[]>): Map<string, string[]> {
  const succ = new Map<string, string[]>([...prereqs.keys()].map((id) => [id, []]))
  for (const [id, ps] of prereqs) for (const p of ps) succ.get(p)?.push(id)
  return succ
}

/** Transitive closure below each node (all ancestors), for an acyclic graph. */
export function ancestorSets(nodes: readonly GraphNode[]): Map<string, Set<string>> {
  const prereqs = restrict(nodes)
  const memo = new Map<string, Set<string>>()
  const visit = (id: string): Set<string> => {
    const known = memo.get(id)
    if (known) return known
    const out = new Set<string>()
    memo.set(id, out) // guards against cycles: a cycle simply stops the recursion
    for (const p of prereqs.get(id) ?? []) {
      out.add(p)
      for (const a of visit(p)) out.add(a)
    }
    return out
  }
  for (const n of nodes) visit(n.id)
  return memo
}

/** All modules that depend on `id`, directly or transitively. */
export function descendants(nodes: readonly GraphNode[], id: string): Set<string> {
  const succ = successorMap(restrict(nodes))
  const out = new Set<string>()
  const stack = [...(succ.get(id) ?? [])]
  while (stack.length) {
    const x = stack.pop()!
    if (out.has(x)) continue
    out.add(x)
    stack.push(...(succ.get(x) ?? []))
  }
  return out
}

/**
 * Transitive reduction: drop the edge p → m when p is already an ancestor of another prerequisite of m.
 * The reachability relation is unchanged, but the drawing loses most of its long, redundant arrows.
 */
export function transitiveReduction(nodes: readonly GraphNode[]): GraphNode[] {
  const prereqs = restrict(nodes)
  const anc = ancestorSets(nodes)
  return nodes.map((n) => {
    const ps = prereqs.get(n.id)!
    return { id: n.id, prerequisites: ps.filter((p) => !ps.some((q) => q !== p && anc.get(q)!.has(p))) }
  })
}

/**
 * Remove a set of edges that makes the graph acyclic (back edges of a depth-first search).
 * Returns the acyclic graph and the removed edges as [prerequisite, dependent] pairs.
 */
export function breakCycles(nodes: readonly GraphNode[]): { nodes: GraphNode[]; removed: [string, string][] } {
  const prereqs = restrict(nodes)
  const state = new Map<string, 1 | 2>()
  const removed: [string, string][] = []
  const kept = new Map<string, string[]>([...prereqs.keys()].map((id) => [id, []]))
  const visit = (id: string) => {
    state.set(id, 1)
    for (const p of prereqs.get(id)!) {
      const s = state.get(p)
      if (s === 1) removed.push([p, id])
      else {
        kept.get(id)!.push(p)
        if (s === undefined) visit(p)
      }
    }
    state.set(id, 2)
  }
  for (const n of nodes) if (!state.has(n.id)) visit(n.id)
  return { nodes: nodes.map((n) => ({ id: n.id, prerequisites: kept.get(n.id)! })), removed }
}

export interface LayeredLayout {
  /** Column of each node, virtual nodes included. */
  layer: Map<string, number>
  /** Node ids in each column, top to bottom. Virtual ids start with VIRTUAL. */
  layers: string[][]
  /** For each edge "prerequisite>dependent", the virtual nodes it passes through, left to right. */
  routes: Map<string, string[]>
  /** Edges between adjacent columns after long edges are split: [left, right]. */
  segments: [string, string][]
}

/** Prefix of the ids of virtual nodes that carry long edges across intermediate columns. */
export const VIRTUAL = '\u0000'
export const isVirtual = (id: string) => id.startsWith(VIRTUAL)
export const edgeKey = (from: string, to: string) => `${from}>${to}`

/**
 * Layered (Sugiyama) layout of an acyclic graph.
 * 1. Layers: longest path from the roots, then each node with dependents is pulled right to just
 *    before its earliest dependent, so roots used only late do not drag long edges across the page.
 * 2. Long edges are split by virtual nodes, one per intermediate column, so they take part in the ordering.
 * 3. Order within layers: start grouped by `key`, then alternate barycentre sweeps (towards the
 *    mean position of left neighbours, then of right neighbours) to reduce crossings.
 */
export function layeredLayout(
  nodes: readonly GraphNode[],
  options: { key?: (id: string) => string; sweeps?: number } = {},
): LayeredLayout {
  const prereqs = restrict(nodes)
  const succ = successorMap(prereqs)
  const layer = new Map<string, number>()
  const asap = (id: string): number => {
    const known = layer.get(id)
    if (known !== undefined) return known
    layer.set(id, 0) // cycle guard; callers pass acyclic graphs
    const ps = prereqs.get(id)!
    const l = ps.length ? 1 + Math.max(...ps.map(asap)) : 0
    layer.set(id, l)
    return l
  }
  for (const n of nodes) asap(n.id)
  for (const id of [...layer.keys()].sort((a, b) => layer.get(b)! - layer.get(a)!)) {
    const ss = succ.get(id)!
    if (ss.length) layer.set(id, Math.min(...ss.map((s) => layer.get(s)!)) - 1)
  }

  const depth = Math.max(-1, ...layer.values()) + 1
  const key = options.key ?? ((id: string) => id)
  const layers: string[][] = Array.from({ length: depth }, () => [])
  for (const n of nodes) layers[layer.get(n.id)!]!.push(n.id)
  for (const col of layers) col.sort((a, b) => key(a).localeCompare(key(b)))

  // Split long edges. Virtual nodes are appended below the real ones, then sorted with them.
  const left = new Map<string, string[]>([...prereqs.keys()].map((id) => [id, []]))
  const right = new Map<string, string[]>([...prereqs.keys()].map((id) => [id, []]))
  const routes = new Map<string, string[]>()
  const segments: [string, string][] = []
  const link = (a: string, b: string) => {
    right.get(a)!.push(b)
    left.get(b)!.push(a)
    segments.push([a, b])
  }
  for (const [id, ps] of prereqs)
    for (const p of ps) {
      const chain: string[] = []
      let prev = p
      for (let l = layer.get(p)! + 1; l < layer.get(id)!; l++) {
        const v = `${VIRTUAL}${edgeKey(p, id)}#${l}`
        layer.set(v, l)
        left.set(v, [])
        right.set(v, [])
        layers[l]!.push(v)
        chain.push(v)
        link(prev, v)
        prev = v
      }
      link(prev, id)
      routes.set(edgeKey(p, id), chain)
    }

  const pos = new Map<string, number>()
  const place = () => layers.forEach((col) => col.forEach((id, i) => pos.set(id, i)))
  place()
  const sweep = (cols: string[][], neighbours: Map<string, string[]>) => {
    for (const col of cols) {
      const bary = new Map(
        col.map((id) => {
          const ns = neighbours.get(id)!
          return [id, ns.length ? ns.reduce((s, n) => s + pos.get(n)!, 0) / ns.length : pos.get(id)!]
        }),
      )
      col.sort((a, b) => bary.get(a)! - bary.get(b)! || pos.get(a)! - pos.get(b)!)
      col.forEach((id, i) => pos.set(id, i))
    }
  }
  for (let i = 0; i < (options.sweeps ?? 8); i++) {
    sweep(layers.slice(1), left)
    sweep(layers.slice(0, -1).reverse(), right)
  }
  place()
  return { layer, layers, routes, segments }
}

/** Number of crossings between segments of adjacent columns (exact, since every segment spans one column). */
export function crossings(layout: Pick<LayeredLayout, 'layers' | 'layer' | 'segments'>): number {
  const pos = new Map<string, number>()
  layout.layers.forEach((col) => col.forEach((id, i) => pos.set(id, i)))
  const byColumn = new Map<number, [number, number][]>()
  for (const [a, b] of layout.segments) {
    const l = layout.layer.get(a)!
    if (layout.layer.get(b) !== l + 1) continue
    byColumn.set(l, [...(byColumn.get(l) ?? []), [pos.get(a)!, pos.get(b)!]])
  }
  let count = 0
  for (const segs of byColumn.values())
    for (let i = 0; i < segs.length; i++)
      for (let j = i + 1; j < segs.length; j++) if ((segs[i]![0] - segs[j]![0]) * (segs[i]![1] - segs[j]![1]) < 0) count++
  return count
}

export interface SubjectLink {
  from: string
  to: string
  /** Number of module-level prerequisite links from subject `from` into subject `to`. */
  weight: number
}

/** Collapse a module graph to subjects: one link per ordered pair of distinct subjects, weighted. */
export function subjectLinks(modules: readonly (GraphNode & { subject: string })[]): SubjectLink[] {
  const subjectOf = new Map(modules.map((m) => [m.id, m.subject]))
  const weights = new Map<string, number>()
  for (const m of modules)
    for (const p of m.prerequisites) {
      const from = subjectOf.get(p)
      if (!from || from === m.subject) continue
      const k = `${from}\u0000${m.subject}`
      weights.set(k, (weights.get(k) ?? 0) + 1)
    }
  return [...weights].map(([k, weight]) => {
    const [from, to] = k.split('\u0000') as [string, string]
    return { from, to, weight }
  })
}
