import { describe, expect, it } from 'vitest'
import { learningPath, validateGraph } from './graph'
import { modules } from './index'
import {
  ancestorSets,
  breakCycles,
  crossings,
  descendants,
  edgeKey,
  isVirtual,
  layeredLayout,
  subjectLinks,
  transitiveReduction,
} from './layout'

const g = (edges: Record<string, string[]>) => Object.entries(edges).map(([id, prerequisites]) => ({ id, prerequisites }))

describe('reachability helpers', () => {
  const dag = g({ a: [], b: ['a'], c: ['a', 'b'], d: ['c'], e: [] })
  it('ancestors and descendants', () => {
    expect([...ancestorSets(dag).get('d')!].sort()).toEqual(['a', 'b', 'c'])
    expect([...descendants(dag, 'a')].sort()).toEqual(['b', 'c', 'd'])
    expect([...descendants(dag, 'e')]).toEqual([])
  })
  it('transitive reduction drops only implied edges', () => {
    const reduced = new Map(transitiveReduction(dag).map((n) => [n.id, n.prerequisites]))
    expect(reduced.get('c')).toEqual(['b']) // a → c is implied by a → b → c
    expect(reduced.get('b')).toEqual(['a'])
    expect(reduced.get('d')).toEqual(['c'])
  })
  it('transitive reduction preserves reachability on the real content', () => {
    const real = modules.map((m) => ({ id: m.id, prerequisites: m.prerequisites }))
    const before = ancestorSets(real)
    const after = ancestorSets(transitiveReduction(real))
    for (const m of real) expect([...after.get(m.id)!].sort(), m.id).toEqual([...before.get(m.id)!].sort())
  })
})

describe('breakCycles', () => {
  it('removes back edges and leaves an acyclic graph', () => {
    const cyclic = g({ x: ['z'], y: ['x'], z: ['y'], w: ['x'] })
    const { nodes, removed } = breakCycles(cyclic)
    expect(removed).toHaveLength(1)
    expect(validateGraph(nodes).filter((i) => i.message.includes('cycle'))).toEqual([])
  })
  it('keeps an acyclic graph unchanged', () => {
    const dag = g({ a: [], b: ['a'] })
    expect(breakCycles(dag)).toEqual({ nodes: dag, removed: [] })
  })
})

describe('layeredLayout', () => {
  it('puts every node strictly to the right of its prerequisites', () => {
    const real = modules.map((m) => ({ id: m.id, prerequisites: m.prerequisites }))
    const { layer } = layeredLayout(real)
    for (const m of real) for (const p of m.prerequisites) expect(layer.get(p)!, `${p} → ${m.id}`).toBeLessThan(layer.get(m.id)!)
  })
  it('pulls a late-used root next to its dependent', () => {
    // r is a root only needed by d, which sits at depth 3: r moves to column 2.
    const { layer } = layeredLayout(g({ a: [], b: ['a'], c: ['b'], r: [], d: ['c', 'r'] }))
    expect(layer.get('r')).toBe(2)
    expect(layer.get('a')).toBe(0)
  })
  it('barycentre sweeps remove avoidable crossings', () => {
    // Initial key order puts p1 above p2 but their children in the opposite order.
    const nodes = g({ p1: [], p2: [], c1: ['p2'], c2: ['p1'] })
    const key = (id: string) => ({ p1: '1', p2: '2', c1: '1', c2: '2' })[id]!
    expect(crossings(layeredLayout(nodes, { key, sweeps: 0 }))).toBe(1)
    expect(crossings(layeredLayout(nodes, { key }))).toBe(0)
  })
  it('lists each real node exactly once and routes long edges through virtual nodes', () => {
    const nodes = g({ a: [], b: ['a'], c: ['b'], d: ['a', 'c'] })
    const layout = layeredLayout(nodes)
    expect(layout.layers.flat().filter((id) => !isVirtual(id)).sort()).toEqual(['a', 'b', 'c', 'd'])
    // a → d spans columns 0 to 3, so it passes through two virtual nodes, in columns 1 and 2.
    expect(layout.routes.get(edgeKey('a', 'd'))!.map((v) => layout.layer.get(v))).toEqual([1, 2])
    expect(layout.routes.get(edgeKey('b', 'c'))).toEqual([])
    for (const [x, y] of layout.segments) expect(layout.layer.get(y)! - layout.layer.get(x)!).toBe(1)
  })
  it('reduces crossings on the real content', () => {
    const real = transitiveReduction(modules.filter((m) => m.slug !== 'overview'))
    expect(crossings(layeredLayout(real))).toBeLessThan(crossings(layeredLayout(real, { sweeps: 0 })) / 2)
  })
})

describe('subjectLinks', () => {
  it('counts module links between distinct subjects', () => {
    const ms = [
      { id: 's/a/1', subject: 's/a', prerequisites: [] },
      { id: 's/a/2', subject: 's/a', prerequisites: ['s/a/1'] },
      { id: 's/b/1', subject: 's/b', prerequisites: ['s/a/1', 's/a/2'] },
      { id: 's/b/2', subject: 's/b', prerequisites: ['s/a/2', 's/b/1'] },
    ]
    expect(subjectLinks(ms)).toEqual([{ from: 's/a', to: 's/b', weight: 3 }])
  })
  it('agrees with module-level reachability on the real content', () => {
    const links = subjectLinks(modules)
    const linked = new Set(links.map((l) => `${l.from}>${l.to}`))
    for (const m of modules)
      for (const p of learningPath(modules, m.id).slice(-1)) {
        const from = modules.find((x) => x.id === p)!.subject
        if (from !== m.subject && m.prerequisites.includes(p)) expect(linked.has(`${from}>${m.subject}`)).toBe(true)
      }
  })
})
