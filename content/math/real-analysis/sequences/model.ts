/**
 * Sequence presets with proven ε–N bounds, the numerically observed N, and tail envelopes
 * (sup/inf over k ≥ n) used to visualise limsup / liminf.
 */
import { partialSums } from '@/numerics/series'

export interface SequencePreset {
  id: string
  tex: string
  /** a(n), n ≥ 1 */
  a: (n: number) => number
  /** The limit, or null if the sequence diverges. */
  limit: number | null
  limitTex: string
  /** An N(ε) from a proof: |a_n − L| < ε for every n ≥ N. Only for convergent presets. */
  proofN?: (eps: number) => number
  /** TeX of the estimate used in the proof. */
  proofTex?: string
  limsup: number
  liminf: number
  /** y-range for plots */
  view: [number, number]
}

const basel = partialSums((k) => 1 / (k * k), 200_000)

export const presets: SequencePreset[] = [
  {
    id: 'alt-harmonic',
    tex: '\\frac{(-1)^n}{n}',
    a: (n) => (n % 2 === 0 ? 1 : -1) / n,
    limit: 0,
    limitTex: '0',
    proofN: (eps) => Math.floor(1 / eps) + 1,
    proofTex: '|a_n| = 1/n < \\varepsilon \\text{ for } n > 1/\\varepsilon',
    limsup: 0,
    liminf: 0,
    view: [-1.1, 0.6],
  },
  {
    id: 'euler',
    tex: '\\left(1 + \\frac1n\\right)^{n}',
    a: (n) => Math.exp(n * Math.log1p(1 / n)),
    limit: Math.E,
    limitTex: 'e',
    proofN: (eps) => Math.floor(Math.E / (2 * eps)) + 1,
    proofTex: '0 < e - a_n \\le \\tfrac{e}{2n}',
    limsup: Math.E,
    liminf: Math.E,
    view: [1.9, 2.85],
  },
  {
    id: 'sin-over-n',
    tex: '\\frac{\\sin n}{n}',
    a: (n) => Math.sin(n) / n,
    limit: 0,
    limitTex: '0',
    proofN: (eps) => Math.floor(1 / eps) + 1,
    proofTex: '|a_n| \\le 1/n',
    limsup: 0,
    liminf: 0,
    view: [-0.3, 0.9],
  },
  {
    id: 'nth-root',
    tex: 'n^{1/n}',
    a: (n) => n ** (1 / n),
    limit: 1,
    limitTex: '1',
    proofN: (eps) => Math.floor(2 / (eps * eps)) + 2,
    proofTex: '0 \\le n^{1/n} - 1 \\le \\sqrt{2/(n-1)}',
    limsup: 1,
    liminf: 1,
    view: [0.95, 1.5],
  },
  {
    id: 'basel',
    tex: '\\sum_{k=1}^{n} \\frac{1}{k^2}',
    a: (n) => (n <= basel.length ? basel[n - 1]! : NaN),
    limit: Math.PI ** 2 / 6,
    limitTex: '\\pi^2/6',
    proofN: (eps) => Math.floor(1 / eps) + 1,
    proofTex: '0 < \\tfrac{\\pi^2}{6} - s_n < \\tfrac1n',
    limsup: Math.PI ** 2 / 6,
    liminf: Math.PI ** 2 / 6,
    view: [0.9, 1.75],
  },
  {
    id: 'alt-one',
    tex: '(-1)^n\\left(1 + \\frac1n\\right)',
    a: (n) => (n % 2 === 0 ? 1 : -1) * (1 + 1 / n),
    limit: null,
    limitTex: '\\text{none}',
    limsup: 1,
    liminf: -1,
    view: [-2.1, 1.7],
  },
  {
    id: 'sin-n',
    tex: '\\sin n',
    a: Math.sin,
    limit: null,
    limitTex: '\\text{none}',
    limsup: 1,
    liminf: -1,
    view: [-1.15, 1.15],
  },
]

/**
 * Smallest N such that |a_n − L| < ε for all N ≤ n ≤ horizon. A computer can only check
 * finitely many terms: this is evidence, the proof's N(ε) is the guarantee.
 */
export function observedN(a: (n: number) => number, limit: number, eps: number, horizon: number): number {
  let last = 0
  for (let n = 1; n <= horizon; n++) if (!(Math.abs(a(n) - limit) < eps)) last = n
  return last + 1
}

/** U_n = sup_{n ≤ k ≤ H} a_k and L_n = inf_{n ≤ k ≤ H} a_k for n = 1..count (backward scan, O(H)). */
export function tailEnvelopes(a: (n: number) => number, count: number, horizon: number): { upper: Float64Array; lower: Float64Array } {
  const upper = new Float64Array(count)
  const lower = new Float64Array(count)
  let hi = -Infinity
  let lo = Infinity
  for (let k = horizon; k >= 1; k--) {
    const v = a(k)
    if (v > hi) hi = v
    if (v < lo) lo = v
    if (k <= count) {
      upper[k - 1] = hi
      lower[k - 1] = lo
    }
  }
  return { upper, lower }
}
