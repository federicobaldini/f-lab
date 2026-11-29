/**
 * Bernstein polynomials B_n f(x) = Σ_k f(k/n) C(n,k) x^k (1−x)^{n−k}, and the error bound proved in the text:
 * ‖B_n f − f‖∞ ≤ ω(δ) + ‖f‖∞ / (2 n δ²) for every δ > 0.
 */
import { takagi } from '@/numerics/takagi'

const logFactCache: number[] = [0]
function logFactorial(n: number): number {
  for (let k = logFactCache.length; k <= n; k++) logFactCache[k] = logFactCache[k - 1]! + Math.log(k)
  return logFactCache[n]!
}

/** Binomial weights b_{n,k}(x), k = 0..n (computed in log space; exact at x = 0, 1). */
export function bernsteinWeights(n: number, x: number): Float64Array {
  const w = new Float64Array(n + 1)
  if (x <= 0) {
    w[0] = 1
    return w
  }
  if (x >= 1) {
    w[n] = 1
    return w
  }
  const lx = Math.log(x)
  const l1x = Math.log1p(-x)
  const lnf = logFactorial(n)
  for (let k = 0; k <= n; k++) w[k] = Math.exp(lnf - logFactorial(k) - logFactorial(n - k) + k * lx + (n - k) * l1x)
  return w
}

/** B_n f(x), with the samples f(k/n) supplied (so they are computed once per n). */
export function bernsteinAt(samples: ArrayLike<number>, x: number): number {
  const n = samples.length - 1
  const w = bernsteinWeights(n, x)
  let s = 0
  for (let k = 0; k <= n; k++) s += samples[k]! * w[k]!
  return s
}

export const sampleAtNodes = (f: (x: number) => number, n: number) => Float64Array.from({ length: n + 1 }, (_, k) => f(k / n))

export interface ApproxPreset {
  id: string
  tex: string
  f: (x: number) => number
  /** Modulus of continuity ω(δ) (an upper bound), if known in closed form. */
  omega?: (delta: number) => number
  /** ‖f‖∞ on [0, 1]. */
  supNorm?: number
  note: string
}

export const presets: ApproxPreset[] = [
  {
    id: 'abs',
    tex: '|x - \\tfrac12|',
    f: (x) => Math.abs(x - 0.5),
    omega: (d) => d,
    supNorm: 0.5,
    note: 'Lipschitz with a corner: the error is largest at the corner and decays like n^(−1/2) (the slope of the red curve), faster than the proved bound.',
  },
  {
    id: 'sqrt',
    tex: '\\sqrt{x}',
    f: Math.sqrt,
    omega: (d) => Math.sqrt(d),
    supNorm: 1,
    note: 'Hölder-1/2 at 0: the error is largest near x = 0 and decays slowly.',
  },
  {
    id: 'smooth',
    tex: 'e^{x}',
    f: Math.exp,
    omega: (d) => Math.E * d,
    supNorm: Math.E,
    note: 'Twice differentiable: the error is O(1/n), and in fact ≤ ‖f″‖∞/(8n) (proved in the text). Bernstein polynomials are still slow — real software uses Chebyshev interpolation instead.',
  },
  {
    id: 'takagi',
    tex: 'T(x)\\ \\text{(Takagi)}',
    f: (x) => takagi(x),
    note: 'Continuous but nowhere differentiable, yet uniformly approximable by polynomials: smoothness is irrelevant to the theorem.',
  },
]

/** Piecewise-linear function through (i/(m−1), heights[i]). */
export function piecewiseLinear(heights: readonly number[]): (x: number) => number {
  const m = heights.length - 1
  return (x) => {
    const t = Math.min(m, Math.max(0, x * m))
    const i = Math.min(m - 1, Math.floor(t))
    return heights[i]! + (t - i) * (heights[i + 1]! - heights[i]!)
  }
}

/** The bound min_δ [ω(δ) + ‖f‖/(2nδ²)], minimised over a logarithmic grid of δ. */
export function provedBound(omega: (d: number) => number, supNorm: number, n: number): number {
  let best = Infinity
  for (let j = 0; j <= 400; j++) {
    const d = 10 ** (-6 + (6 * j) / 400)
    best = Math.min(best, omega(d) + supNorm / (2 * n * d * d))
  }
  return best
}
