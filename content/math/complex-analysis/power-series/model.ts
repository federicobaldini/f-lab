/**
 * Power series Σ aₙ zⁿ centred at 0: partial sums, the Cauchy–Hadamard radius, closed forms
 * where they exist, and the Szegő curve for the scaled partial sums of exp.
 * Pure logic, no Vue.
 */
import { abs, add, c, type C, div, exp, log, mul, ONE, scale, sub } from '@/numerics/complex'

export interface SeriesPreset {
  id: string
  /** TeX of the series. */
  tex: string
  /** TeX of the closed form, if any. */
  sumTex?: string
  /** Coefficient aₙ (n ≥ 0). */
  coeff: (n: number) => number
  /** Exact radius of convergence (0 and Infinity allowed). */
  radius: number
  /**
   * Closed form of the sum (or of its analytic continuation) where one exists.
   * Defined also outside the disc, to show that the function can exist where the series diverges.
   */
  sum?: (z: C) => C
  /** Singular points on the circle of convergence that the figures mark. */
  singularities: C[]
  /** Expression for the phase portrait of the closed form (Rust syntax), if any. */
  sumExpr?: string
  /** Default point z for the lab. */
  z0: C
  note: string
}

const factorial = (n: number) => {
  let f = 1
  for (let k = 2; k <= n; k++) f *= k
  return f
}
const isPowerOfTwo = (n: number) => n >= 1 && (n & (n - 1)) === 0

export const presets: SeriesPreset[] = [
  {
    id: 'geometric',
    tex: '\\sum z^n',
    sumTex: '\\frac{1}{1-z}',
    coeff: () => 1,
    radius: 1,
    sum: (z) => div(ONE, sub(ONE, z)),
    sumExpr: '1/(1 - z)',
    singularities: [c(1, 0)],
    z0: c(0.55, 0.45),
    note: 'Terms do not tend to 0 on |z| = 1: the series diverges at every boundary point.',
  },
  {
    id: 'log',
    tex: '\\sum_{n\\ge1} \\frac{(-1)^{n+1}}{n} z^n',
    sumTex: '\\Log(1+z)',
    coeff: (n) => (n === 0 ? 0 : (n % 2 === 1 ? 1 : -1) / n),
    radius: 1,
    sum: (z) => log(add(ONE, z)),
    sumExpr: 'log(1 + z)',
    singularities: [c(-1, 0)],
    z0: c(1, 0),
    note: 'Converges at every boundary point except z = −1. At z = 1 it converges (slowly) to log 2, as Abel’s theorem predicts.',
  },
  {
    id: 'lorentz',
    tex: '\\sum (-1)^k z^{2k}',
    sumTex: '\\frac{1}{1+z^2}',
    coeff: (n) => (n % 2 === 1 ? 0 : n % 4 === 0 ? 1 : -1),
    radius: 1,
    sum: (z) => div(ONE, add(ONE, mul(z, z))),
    sumExpr: '1/(1 + z^2)',
    singularities: [c(0, 1), c(0, -1)],
    z0: c(1.1, 0),
    note: 'Smooth and bounded on the whole real line, yet the series diverges for real |x| > 1: the poles ±i decide the radius.',
  },
  {
    id: 'exp',
    tex: '\\sum \\frac{z^n}{n!}',
    sumTex: 'e^z',
    coeff: (n) => 1 / factorial(n),
    radius: Infinity,
    sum: exp,
    sumExpr: 'exp(z)',
    singularities: [],
    z0: c(-2, 1.5),
    note: 'R = ∞: the terms eventually decay faster than any geometric sequence, at every z.',
  },
  {
    id: 'lacunary',
    tex: '\\sum_{k\\ge0} z^{2^k}',
    coeff: (n) => (isPowerOfTwo(n) ? 1 : 0),
    radius: 1,
    singularities: [],
    z0: c(0, 0.9),
    note: 'Only the terms with n = 1, 2, 4, 8, … are nonzero. The unit circle is a natural boundary: no closed form, no continuation.',
  },
  {
    id: 'factorial',
    tex: '\\sum n!\\, z^n',
    coeff: factorial,
    radius: 0,
    singularities: [],
    z0: c(0.15, 0.1),
    note: 'R = 0: for every z ≠ 0 the terms eventually grow, so the series converges only at 0.',
  },
]

export const presetById = (id: string) => presets.find((p) => p.id === id)!

/** Partial sums S₀, …, S_N of Σ aₙ zⁿ (index n ≤ N). */
export function partialSums(coeff: (n: number) => number, z: C, N: number): C[] {
  const out: C[] = []
  let s = c()
  let zn = ONE
  for (let n = 0; n <= N; n++) {
    s = add(s, scale(zn, coeff(n)))
    out.push(s)
    zn = mul(zn, z)
  }
  return out
}

/** Sum of Σ aₙ zⁿ for n ≤ N only (Horner). */
export function evalPartialSum(coeff: (n: number) => number, z: C, N: number): C {
  let s = c()
  for (let n = N; n >= 0; n--) s = add(mul(s, z), c(coeff(n), 0))
  return s
}

/**
 * Finite-section estimate of the Cauchy–Hadamard radius 1 / limsup |aₙ|^{1/n}:
 * the limsup is replaced by the maximum of |aₙ|^{1/n} over N/2 ≤ n ≤ N
 * (logarithms, to avoid overflow of n!).
 */
export function radiusEstimate(coeff: (n: number) => number, N: number): number {
  let best = -Infinity
  for (let n = Math.max(1, Math.floor(N / 2)); n <= N; n++) {
    const a = Math.abs(coeff(n))
    if (a > 0) best = Math.max(best, Math.log(a) / n)
  }
  return best === -Infinity ? Infinity : Math.exp(-best)
}

/**
 * Horner-form expression of the partial sum S_N for the Rust expression compiler,
 * with optional argument scaling S_N(scale · z).
 */
export function partialSumExpr(coeff: (n: number) => number, N: number, argScale = 1): string {
  const zz = argScale === 1 ? 'z' : `(${argScale}*z)`
  let e = ''
  for (let n = N; n >= 0; n--) {
    const a = coeff(n)
    const lit = String(a)
    e = n === N ? lit : `${lit} + ${zz}*(${e})`
  }
  return e
}

/**
 * The Szegő curve {|z e^{1−z}| = 1, |z| ≤ 1}: the limit set of the zeros of S_N(N z) for exp.
 * In polar form, r(θ) is the root in (0, 1] of log r + 1 − r cos θ = 0, found by bisection
 * (the left side increases in r on (0, 1] when cos θ ≤ 1, from −∞ to 1 − cos θ ≥ 0).
 */
export function szegoCurve(samples = 240): C[] {
  const pts: C[] = []
  for (let k = 0; k <= samples; k++) {
    const t = (2 * Math.PI * k) / samples
    let lo = 1e-12
    let hi = 1
    const g = (r: number) => Math.log(r) + 1 - r * Math.cos(t)
    for (let it = 0; it < 80; it++) {
      const mid = (lo + hi) / 2
      if (g(mid) < 0) lo = mid
      else hi = mid
    }
    const r = (lo + hi) / 2
    pts.push(c(r * Math.cos(t), r * Math.sin(t)))
  }
  return pts
}

/** |z e^{1−z}|, which equals 1 on the Szegő curve. */
export const szegoModulus = (z: C): number => abs(mul(z, exp(sub(ONE, z))))

/**
 * The value the partial sums should approach at z: the closed form if there is one (inside the disc
 * of convergence), otherwise a long partial sum with |z|^N < 10⁻¹⁷. Undefined (null) outside the disc
 * or on its boundary, where the series itself decides.
 */
export function referenceSum(p: SeriesPreset, z: C): C | null {
  const r = abs(z)
  if (!(r < p.radius)) return null
  if (p.sum) return p.sum(z)
  if (r === 0) return c(p.coeff(0), 0)
  const N = Math.min(1 << 20, Math.ceil(-39 / Math.log(r)))
  return evalPartialSum(p.coeff, z, N)
}
