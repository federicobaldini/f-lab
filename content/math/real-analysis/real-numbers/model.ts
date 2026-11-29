/**
 * Sets with known suprema (for the supremum explorer) and bisection toward √2 (for nested intervals).
 */

export interface SetPreset {
  id: string
  /** TeX description of the set. */
  tex: string
  /** Number-line window. */
  view: [number, number]
  /** Either sample elements (a discrete set) or an interval to draw. */
  elements?: number[]
  interval?: { a: number; b: number; closedA: boolean; closedB: boolean }
  sup: number
  inf: number
  /** Whether sup / inf belong to the set (i.e. are max / min). */
  maxAttained: boolean
  minAttained: boolean
  /** TeX of the supremum's exact value. */
  supTex: string
  /**
   * An explicit element s ∈ S with sup S − ε < s ≤ sup S (the approximation property),
   * together with a TeX description of how it was found.
   */
  witness: (eps: number) => { s: number; how: string }
  note?: string
}

const range = (n: number, start = 1) => Array.from({ length: n }, (_, k) => k + start)

/** Largest k-digit decimal truncation of √2 that is within ε of √2 (a rational in (√2 − ε, √2)). */
export function rationalBelowSqrt2(eps: number): { s: number; digits: number } {
  let digits = 0
  while (10 ** -digits >= eps && digits < 15) digits++
  const scale = 10 ** digits
  // Integer arithmetic: floor(√2·10^d) is the largest p with p² < 2·10^{2d}.
  let p = Math.floor(Math.SQRT2 * scale)
  while (p * p >= 2 * scale * scale) p--
  while ((p + 1) * (p + 1) < 2 * scale * scale) p++
  return { s: p / scale, digits }
}

export const presets: SetPreset[] = [
  {
    id: 'one-minus',
    tex: 'A = \\{\\,1 - 1/n : n \\in \\N\\,\\}',
    view: [-0.1, 1.2],
    elements: range(60).map((n) => 1 - 1 / n),
    sup: 1,
    inf: 0,
    maxAttained: false,
    minAttained: true,
    supTex: '1',
    witness: (eps) => {
      const n = Math.floor(1 / eps) + 1
      return { s: 1 - 1 / n, how: `n = ⌊1/ε⌋ + 1 = ${n}` }
    },
  },
  {
    id: 'half-open',
    tex: 'B = (0, 1]',
    view: [-0.2, 1.2],
    interval: { a: 0, b: 1, closedA: false, closedB: true },
    sup: 1,
    inf: 0,
    maxAttained: true,
    minAttained: false,
    supTex: '1',
    witness: () => ({ s: 1, how: 'the maximum 1 itself' }),
  },
  {
    id: 'sqrt2',
    tex: 'C = \\{\\,q \\in \\Q : q > 0,\\ q^2 < 2\\,\\}',
    view: [-0.1, 1.7],
    interval: { a: 0, b: Math.SQRT2, closedA: false, closedB: false },
    sup: Math.SQRT2,
    inf: 0,
    maxAttained: false,
    minAttained: false,
    supTex: '\\sqrt2 \\notin \\Q',
    witness: (eps) => {
      const { s, digits } = rationalBelowSqrt2(eps)
      return { s, how: `truncate √2 to ${digits} decimal${digits === 1 ? '' : 's'}` }
    },
    note: 'C ⊂ ℚ, but its supremum is irrational: inside ℚ this set has no supremum at all.',
  },
  {
    id: 'alternating',
    tex: 'D = \\{\\,(-1)^n (1 + 1/n) : n \\in \\N\\,\\}',
    view: [-2.3, 2],
    elements: range(60).map((n) => (n % 2 === 0 ? 1 : -1) * (1 + 1 / n)),
    sup: 1.5,
    inf: -2,
    maxAttained: true,
    minAttained: true,
    supTex: '3/2',
    witness: () => ({ s: 1.5, how: 'the maximum 3/2 (n = 2)' }),
    note: 'Here sup D = 3/2 and inf D = −2 are attained, but the terms accumulate at ±1: sup and inf are not the limit points.',
  },
  {
    id: 'sin',
    tex: 'E = \\{\\,\\sin n : n \\in \\N\\,\\}',
    view: [-1.2, 1.2],
    elements: range(400).map(Math.sin),
    sup: 1,
    inf: -1,
    maxAttained: false,
    minAttained: false,
    supTex: '1',
    witness: (eps) => {
      for (let n = 1; n < 5_000_000; n++) if (Math.sin(n) > 1 - eps) return { s: Math.sin(n), how: `search: n = ${n}` }
      return { s: NaN, how: 'no witness below n = 5·10⁶' }
    },
    note: 'sin n ≠ 1 for every n because π is irrational, yet sup = 1: {n mod 2π} is dense in [0, 2π] (Kronecker).',
  },
]

export interface Bisection {
  k: number
  /** Endpoints as dyadic rationals p / 2^k. */
  a: number
  b: number
  pa: number
  pb: number
}

/**
 * Bisection for √2 starting from [1, 2]: keep the half [a, b] with a² < 2 ≤ b².
 * All arithmetic is exact for k ≤ 25 (squares of p < 2^27 are below 2^53).
 */
export function bisectSqrt2(steps: number): Bisection[] {
  if (steps > 25) throw new RangeError('exactness is guaranteed only up to 25 steps')
  const out: Bisection[] = [{ k: 0, a: 1, b: 2, pa: 1, pb: 2 }]
  let pa = 1
  let pb = 2
  for (let k = 1; k <= steps; k++) {
    pa *= 2
    pb *= 2
    const pm = (pa + pb) / 2
    // m² < 2  ⇔  pm² < 2·4^k
    if (pm * pm < 2 * 4 ** k) pa = pm
    else pb = pm
    out.push({ k, a: pa / 2 ** k, b: pb / 2 ** k, pa, pb })
  }
  return out
}
