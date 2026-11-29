/**
 * Exact Darboux sums on the uniform partition of [0, 1] into n pieces, for continuous presets and for
 * three pathological functions (Thomae, the Cantor-set indicator, Dirichlet). Partition points k/n are
 * handled as exact rationals wherever the answer depends on arithmetic (Thomae, Cantor).
 */

export interface IntegralPreset {
  id: string
  tex: string
  /** For drawing (continuous presets) — pathological ones are drawn specially. */
  f?: (x: number) => number
  /** [inf, sup] of f on [k/n, (k+1)/n]. */
  range: (k: number, n: number) => [number, number]
  /** The integral, or null if f is not Riemann integrable. */
  integral: number | null
  kind: 'continuous' | 'step' | 'thomae' | 'cantor' | 'dirichlet'
  note: string
}

const ceilDiv = (a: number, b: number) => Math.ceil(a / b - 1e-12)
const floorDiv = (a: number, b: number) => Math.floor(a / b + 1e-12)

/** Smallest q ≥ 1 such that [k/n, (k+1)/n] contains a fraction p/q (exact integer test). */
export function smallestDenominator(k: number, n: number): number {
  for (let q = 1; q <= n; q++) {
    // ∃ p ∈ ℤ: q·k/n ≤ p ≤ q·(k+1)/n  ⇔  ⌈qk/n⌉ ≤ ⌊q(k+1)/n⌋, with qk and q(k+1) integers.
    if (ceilDiv(q * k, n) <= floorDiv(q * (k + 1), n)) return q
  }
  return n // k/n itself has denominator ≤ n
}

/**
 * Does [k/n, (k+1)/n] meet the Cantor set? Exact recursion on the ternary intervals [L, L+1]/3^d:
 * an interval of C_d that meets [a, b] either has an endpoint in [a, b] (endpoints lie in C), or
 * contains [a, b] in its interior, and then only its two outer thirds can matter.
 */
export function meetsCantor(k: number, n: number): boolean {
  const K = BigInt(k)
  const N = BigInt(n)
  const go = (L: bigint, d: number): boolean => {
    const D = 3n ** BigInt(d) // interval [L/D, (L+1)/D]
    const R = L + 1n
    // disjoint?  (L+1)/D < k/n  or  L/D > (k+1)/n
    if (R * N < K * D || L * N > (K + 1n) * D) return false
    // an endpoint inside [k/n, (k+1)/n]?
    const inside = (P: bigint) => P * N >= K * D && P * N <= (K + 1n) * D
    if (inside(L) || inside(R)) return true
    if (d > 60) return false
    return go(3n * L, d + 1) || go(3n * L + 2n, d + 1)
  }
  return go(0n, 0)
}

export const presets: IntegralPreset[] = [
  {
    id: 'square',
    tex: 'x^2',
    f: (x) => x * x,
    range: (k, n) => [(k / n) ** 2, ((k + 1) / n) ** 2],
    integral: 1 / 3,
    kind: 'continuous',
    note: 'Monotone and continuous: U − L = (f(1) − f(0))/n = 1/n exactly.',
  },
  {
    id: 'sine',
    tex: '\\sin(\\pi x)',
    f: (x) => Math.sin(Math.PI * x),
    range: (k, n) => {
      const a = k / n
      const b = (k + 1) / n
      const vals = [Math.sin(Math.PI * a), Math.sin(Math.PI * b)]
      if (a <= 0.5 && 0.5 <= b) vals.push(1)
      return [Math.min(...vals), Math.max(...vals)]
    },
    integral: 2 / Math.PI,
    kind: 'continuous',
    note: 'Continuous, hence uniformly continuous: U − L ≤ ω(1/n) → 0.',
  },
  {
    id: 'step',
    tex: '\\lfloor 3x \\rfloor / 3',
    f: (x) => Math.min(2, Math.floor(3 * x)) / 3,
    // Increasing, so [inf, sup] = [f(k/n), f((k+1)/n)], with ⌊3k/n⌋ computed exactly.
    range: (k, n) => [Math.min(2, floorDiv(3 * k, n)) / 3, Math.min(2, floorDiv(3 * (k + 1), n)) / 3],
    integral: 1 / 3,
    kind: 'step',
    note: 'Two jumps: only the subintervals containing a jump contribute to U − L.',
  },
  {
    id: 'thomae',
    tex: 'T(x)\\ \\text{(Thomae)}',
    range: (k, n) => [0, 1 / smallestDenominator(k, n)],
    integral: 0,
    kind: 'thomae',
    note: 'Discontinuous at every rational, yet integrable with integral 0: only finitely many points stick out above any ε.',
  },
  {
    id: 'cantor',
    tex: '\\mathbf 1_C\\ \\text{(Cantor set)}',
    range: (k, n) => [0, meetsCantor(k, n) ? 1 : 0],
    integral: 0,
    kind: 'cantor',
    note: 'Discontinuous exactly on the Cantor set, an uncountable set, yet integrable: on the partition into 3^d pieces only the 2^d intervals of C_d and their neighbours meet C, so U ≤ 3·(2/3)^d → 0.',
  },
  {
    id: 'dirichlet',
    tex: '\\mathbf 1_{\\mathbb Q}\\ \\text{(Dirichlet)}',
    range: () => [0, 1],
    integral: null,
    kind: 'dirichlet',
    note: 'Every subinterval contains rationals and irrationals: U = 1 and L = 0 for every partition. Not Riemann integrable.',
  },
]

export interface Darboux {
  upper: number
  lower: number
  ranges: [number, number][]
}

export function darbouxSums(p: IntegralPreset, n: number): Darboux {
  let upper = 0
  let lower = 0
  const ranges: [number, number][] = []
  for (let k = 0; k < n; k++) {
    const r = p.range(k, n)
    ranges.push(r)
    lower += r[0] / n
    upper += r[1] / n
  }
  return { upper, lower, ranges }
}
