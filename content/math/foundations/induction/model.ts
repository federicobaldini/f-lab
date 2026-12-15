/**
 * Two finite models of induction.
 * 1. Successor structures (N, 0, S), drawn in a finite window: which Peano axioms hold, what is reached from 0,
 *    and whether the recursion f(0) = 0, f(S(n)) = f(n) + 1 has a solution f: N → ℤ.
 * 2. Induction schemes: a set of base cases and a step "P(n − k) for all k in `needs` implies P(n)", valid for
 *    n ≥ `validFrom`. `prove` computes the cases that follow.
 */
import { fibonacci } from '@/numerics/integers'

// ---------------------------------------------------------------- successor structures

export interface SuccNode {
  id: string
  x: number
  y: number
  /** S(node), or null if the successor lies outside the window (the pattern continues). */
  next: string | null
  /** True if the node is the successor of an element outside the window. */
  fromOutside?: boolean
}

export interface SuccStructure {
  id: string
  label: string
  zero: string
  nodes: SuccNode[]
}

const row = (ids: readonly string[], y: number, last: string | null): SuccNode[] => ids.map((id, i) => ({ id, x: i, y, next: ids[i + 1] ?? last }))
const naturals = ['0', '1', '2', '3', '4', '5', '6', '7']

const onCircle = (k: number, n: number, cx: number, cy: number, r: number, start: number) => ({
  x: cx + r * Math.cos(start - (2 * Math.PI * k) / n),
  y: cy + r * Math.sin(start - (2 * Math.PI * k) / n),
})

export const structures: SuccStructure[] = [
  { id: 'nat', label: 'ℕ', zero: '0', nodes: row(naturals, 0, null) },
  {
    id: 'cycle',
    label: 'a cycle',
    zero: '0',
    nodes: Array.from({ length: 6 }, (_, k) => ({ id: `${k}`, ...onCircle(k, 6, 3.5, 0, 1.35, Math.PI / 2), next: `${(k + 1) % 6}` })),
  },
  {
    id: 'rho',
    label: 'a tail into a loop',
    zero: '0',
    nodes: [
      { id: '0', x: 0.8, y: 0, next: '1' },
      { id: '1', x: 2.2, y: 0, next: '2' },
      ...Array.from({ length: 4 }, (_, k) => ({ id: `${k + 2}`, ...onCircle(k, 4, 4.8, 0, 1.2, Math.PI), next: `${((k + 1) % 4) + 2}` })),
    ],
  },
  {
    id: 'nat-z',
    label: 'ℕ and a copy of ℤ',
    zero: '0',
    nodes: [...row(naturals, 0.8, null), ...row(['s', 't', 'u', 'v', 'w', 'x', 'y', 'z'], -0.8, null).map((n, i) => ({ ...n, fromOutside: i === 0 }))],
  },
  {
    id: 'nat-loop',
    label: 'ℕ and a 2-cycle',
    zero: '0',
    nodes: [...row(naturals, 0.8, null), { id: 'a', x: 2.6, y: -0.8, next: 'b' }, { id: 'b', x: 4.4, y: -0.8, next: 'a' }],
  },
]

/** The elements 0, S(0), …, S^k(0) that lie in the window. */
export function reachedWithin(s: SuccStructure, k: number): Set<string> {
  const next = new Map(s.nodes.map((n) => [n.id, n.next]))
  const out = new Set([s.zero])
  let at: string | null = s.zero
  for (let i = 0; i < k && at !== null; i++) {
    at = next.get(at) ?? null
    if (at !== null) out.add(at)
  }
  return out
}

export interface AxiomCheck {
  zeroNotSuccessor: boolean
  injective: boolean
  /** The smallest subset containing 0 and closed under S is everything. */
  induction: boolean
}

export function checkAxioms(s: SuccStructure): AxiomCheck {
  const targets = s.nodes.flatMap((n) => [...(n.next === null ? [] : [n.next]), ...(n.fromOutside ? [n.id] : [])])
  return {
    zeroNotSuccessor: !targets.includes(s.zero),
    injective: new Set(targets).size === targets.length,
    induction: reachedWithin(s, s.nodes.length).size === s.nodes.length,
  }
}

export interface Recursion {
  /** The values forced on the elements reached from 0. */
  values: Map<string, number>
  /** An arrow n → S(n) on which f(S(n)) = f(n) + 1 is impossible, if there is one. */
  conflict: { from: string; to: string } | null
  exists: boolean
  unique: boolean
}

/** Solve f(0) = 0, f(S(n)) = f(n) + 1 for f: N → ℤ: the differences are fixed along arrows, so each component is checked once. */
export function solveRecursion(s: SuccStructure): Recursion {
  const component = (root: string) => {
    const f = new Map([[root, 0]])
    for (let grew = true; grew; ) {
      grew = false
      for (const n of s.nodes) {
        if (n.next === null) continue
        if (f.has(n.id) && !f.has(n.next)) f.set(n.next, f.get(n.id)! + 1)
        else if (!f.has(n.id) && f.has(n.next)) f.set(n.id, f.get(n.next)! - 1)
        else continue
        grew = true
      }
    }
    return f
  }
  const values = component(s.zero)
  const all = new Map(values)
  let components = 1
  for (const n of s.nodes) {
    if (all.has(n.id)) continue
    components++
    for (const [id, v] of component(n.id)) all.set(id, v)
  }
  const bad = s.nodes.find((n) => n.next !== null && all.get(n.next) !== all.get(n.id)! + 1)
  const conflict = bad ? { from: bad.id, to: bad.next! } : null
  return { values, conflict, exists: !conflict, unique: !conflict && components === 1 }
}

// ---------------------------------------------------------------- induction schemes

export interface Scheme {
  id: string
  label: string
  /** The statement P(n), in TeX. */
  tex: string
  /** The step, in TeX. */
  stepTex: string
  start: number
  end: number
  /** The step derives P(n) from P(n − k) for every k in `needs`. */
  needs: readonly number[]
  /** The argument for the step is correct exactly for n ≥ validFrom. */
  validFrom: number
  bases: readonly number[]
  holds: (n: number) => boolean
}

/** Is n = 4a + 5b with a, b ≥ 0? */
export const isPostage = (n: number): boolean => {
  for (let b = 0; 5 * b <= n; b++) if ((n - 5 * b) % 4 === 0) return true
  return false
}

const gauss = (n: number) => {
  let s = 0
  for (let k = 0; k <= n; k++) s += k
  return 2 * s === n * (n + 1)
}

export const schemes: Scheme[] = [
  { id: 'sum', label: 'sum formula', tex: 'P(n):\\quad 0+1+\\cdots+n=\\tfrac{n(n+1)}2', stepTex: 'P(n-1)\\Rightarrow P(n)\\quad(n\\ge1)', start: 0, end: 23, needs: [1], validFrom: 1, bases: [0], holds: gauss },
  { id: 'nobase', label: 'no base case', tex: 'P(n):\\quad n=n+1', stepTex: 'P(n-1)\\Rightarrow P(n)\\quad(n\\ge1)', start: 0, end: 23, needs: [1], validFrom: 1, bases: [], holds: () => false },
  { id: 'horses', label: 'horses', tex: 'P(n):\\quad\\text{any $n$ horses have the same colour}', stepTex: 'P(n-1)\\Rightarrow P(n)\\quad(n\\ge3\\text{ only})', start: 1, end: 24, needs: [1], validFrom: 3, bases: [1], holds: (n) => n === 1 },
  { id: 'postage', label: '4a + 5b', tex: 'P(n):\\quad n=4a+5b\\text{ for some }a,b\\in\\N', stepTex: 'P(n-4)\\Rightarrow P(n)\\quad(n\\ge4)', start: 0, end: 31, needs: [4], validFrom: 4, bases: [12, 13, 14, 15], holds: isPostage },
  { id: 'fibonacci', label: 'Fibonacci bound', tex: 'P(n):\\quad F_n<2^n', stepTex: 'P(n-2)\\land P(n-1)\\Rightarrow P(n)\\quad(n\\ge2)', start: 0, end: 23, needs: [1, 2], validFrom: 2, bases: [0, 1], holds: (n) => fibonacci(n) < 2 ** n },
]

export type CaseStatus = 'base' | 'false-base' | 'derived' | 'open'

/** The status of each case start ≤ n ≤ end, given the asserted base cases. One pass suffices: the step only looks back. */
export function prove(s: Scheme, bases: ReadonlySet<number>): { n: number; status: CaseStatus }[] {
  const known = new Set<number>()
  const out: { n: number; status: CaseStatus }[] = []
  for (let n = s.start; n <= s.end; n++) {
    let status: CaseStatus = 'open'
    if (bases.has(n)) status = s.holds(n) ? 'base' : 'false-base'
    else if (n >= s.validFrom && s.needs.every((k) => known.has(n - k))) status = 'derived'
    if (status !== 'open') known.add(n)
    out.push({ n, status })
  }
  return out
}
