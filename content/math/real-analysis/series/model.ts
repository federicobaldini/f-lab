/**
 * Riemann's greedy rearrangement and bounds for p-series partial sums.
 */
import { partialSums } from '@/numerics/series'

export interface SeriesPreset {
  id: string
  tex: string
  /** Signed term a_n, n ≥ 1. */
  term: (n: number) => number
  absolutelyConvergent: boolean
  /** Sum in the natural order. */
  sum: number
  sumTex: string
}

export const presets: SeriesPreset[] = [
  {
    id: 'alt-harmonic',
    tex: '\\sum \\frac{(-1)^{n+1}}{n}',
    term: (n) => (n % 2 === 1 ? 1 : -1) / n,
    absolutelyConvergent: false,
    sum: Math.LN2,
    sumTex: '\\log 2',
  },
  {
    id: 'alt-sqrt',
    tex: '\\sum \\frac{(-1)^{n+1}}{\\sqrt n}',
    term: (n) => (n % 2 === 1 ? 1 : -1) / Math.sqrt(n),
    absolutelyConvergent: false,
    sum: 0.6048986434216303, // (1 − √2) ζ(1/2)
    sumTex: '(1-\\sqrt2)\\,\\zeta(\\tfrac12)',
  },
  {
    id: 'alt-square',
    tex: '\\sum \\frac{(-1)^{n+1}}{n^2}',
    term: (n) => (n % 2 === 1 ? 1 : -1) / (n * n),
    absolutelyConvergent: true,
    sum: Math.PI ** 2 / 12,
    sumTex: '\\pi^2/12',
  },
]

/** Positive and negative terms of a series, each in order of appearance (lazily extended). */
function signedStreams(term: (n: number) => number) {
  const pos: number[] = []
  const neg: number[] = []
  let n = 0
  const fill = (want: 'pos' | 'neg', index: number) => {
    const list = want === 'pos' ? pos : neg
    while (list.length <= index && n < 50_000_000) {
      n++
      const t = term(n)
      if (t > 0) pos.push(t)
      else if (t < 0) neg.push(t)
    }
    return list[index]
  }
  return { nextPos: (i: number) => fill('pos', i), nextNeg: (j: number) => fill('neg', j) }
}

export interface Rearrangement {
  /** Partial sums S_1..S_steps of the rearranged series. */
  sums: Float64Array
  /** +1 if step k used a positive term, −1 if negative. */
  signs: Int8Array
  positivesUsed: number
  negativesUsed: number
  /** Step at which the partial sums first crossed the target (−1 if never). */
  firstCrossing: number
}

/**
 * Riemann's construction: add positive terms (in order) while S ≤ t, negative terms while S > t.
 * For a conditionally convergent series the result is a genuine rearrangement converging to t.
 */
export function greedyRearrangement(term: (n: number) => number, target: number, steps: number): Rearrangement {
  const { nextPos, nextNeg } = signedStreams(term)
  const sums = new Float64Array(steps)
  const signs = new Int8Array(steps)
  let s = 0
  let comp = 0 // Neumaier compensation
  let i = 0
  let j = 0
  let firstCrossing = -1
  const startBelow = 0 <= target
  for (let k = 0; k < steps; k++) {
    let x: number | undefined
    if (s <= target) {
      x = nextPos(i++)
      signs[k] = 1
    } else {
      x = nextNeg(j++)
      signs[k] = -1
    }
    if (x === undefined) x = 0
    const t = s + x
    comp += Math.abs(s) >= Math.abs(x) ? s - t + x : x - t + s
    s = t
    sums[k] = s + comp
    if (firstCrossing < 0 && (startBelow ? sums[k]! > target : sums[k]! <= target)) firstCrossing = k
  }
  return { sums, signs, positivesUsed: i, negativesUsed: j, firstCrossing }
}

/** Partial sums S_N = Σ_{n ≤ N} n^{−p} sampled at the given N (ascending). */
export function pSeriesPartialSums(p: number, Ns: readonly number[]): number[] {
  const all = partialSums((n) => n ** -p, Ns.at(-1)!)
  return Ns.map((N) => all[N - 1]!)
}

/**
 * Integral-test bounds ∫₁^{N+1} x^{−p} dx ≤ S_N ≤ 1 + ∫₁^N x^{−p} dx (valid for p > 0).
 */
export function integralBounds(p: number, N: number): { lower: number; upper: number } {
  const F = (x: number) => (p === 1 ? Math.log(x) : (x ** (1 - p) - 1) / (1 - p))
  return { lower: F(N + 1), upper: 1 + F(N) }
}
