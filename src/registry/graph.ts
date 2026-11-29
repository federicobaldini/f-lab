/** Pure functions over the module list: validation, ordering, layout. Fully unit-tested. */

export interface GraphNode {
  id: string
  prerequisites: readonly string[]
}

export interface RegistryIssue {
  id: string
  message: string
}

/** Detect unknown prerequisites, self-references and cycles. */
export function validateGraph(nodes: readonly GraphNode[]): RegistryIssue[] {
  const issues: RegistryIssue[] = []
  const byId = new Map(nodes.map((n) => [n.id, n]))
  for (const n of nodes) {
    for (const p of n.prerequisites) {
      if (p === n.id) issues.push({ id: n.id, message: 'lists itself as a prerequisite' })
      else if (!byId.has(p)) issues.push({ id: n.id, message: `unknown prerequisite "${p}"` })
    }
  }
  // Cycle detection: iterative DFS with colours.
  const colour = new Map<string, 0 | 1 | 2>()
  for (const start of nodes) {
    if (colour.get(start.id)) continue
    const stack: [string, number][] = [[start.id, 0]]
    const path: string[] = []
    while (stack.length) {
      const top = stack[stack.length - 1]!
      const [id, i] = top
      if (i === 0) {
        colour.set(id, 1)
        path.push(id)
      }
      const prereqs = byId.get(id)?.prerequisites ?? []
      if (i < prereqs.length) {
        top[1]++
        const next = prereqs[i]!
        if (!byId.has(next)) continue
        const c = colour.get(next) ?? 0
        if (c === 1) issues.push({ id, message: `prerequisite cycle: ${[...path.slice(path.indexOf(next)), next].join(' → ')}` })
        else if (c === 0) stack.push([next, 0])
      } else {
        colour.set(id, 2)
        path.pop()
        stack.pop()
      }
    }
  }
  return issues
}

/** Depth = length of the longest prerequisite chain below a node (roots have depth 0). */
export function depths(nodes: readonly GraphNode[]): Map<string, number> {
  const byId = new Map(nodes.map((n) => [n.id, n]))
  const memo = new Map<string, number>()
  const visiting = new Set<string>()
  const depth = (id: string): number => {
    const known = memo.get(id)
    if (known !== undefined) return known
    if (visiting.has(id)) return 0 // cycles are reported by validateGraph
    visiting.add(id)
    const ps = (byId.get(id)?.prerequisites ?? []).filter((p) => byId.has(p))
    const d = ps.length ? 1 + Math.max(...ps.map(depth)) : 0
    visiting.delete(id)
    memo.set(id, d)
    return d
  }
  for (const n of nodes) depth(n.id)
  return memo
}

/** All transitive prerequisites of `id`, in an order where each appears after its own prerequisites. */
export function learningPath(nodes: readonly GraphNode[], id: string): string[] {
  const byId = new Map(nodes.map((n) => [n.id, n]))
  const seen = new Set<string>()
  const out: string[] = []
  const visit = (x: string) => {
    if (seen.has(x)) return
    seen.add(x)
    for (const p of byId.get(x)?.prerequisites ?? []) visit(p)
    if (x !== id) out.push(x)
  }
  visit(id)
  return out
}

/** Modules that list `id` as a direct prerequisite. */
export function dependents(nodes: readonly GraphNode[], id: string): string[] {
  return nodes.filter((n) => n.prerequisites.includes(id)).map((n) => n.id)
}
