/**
 * Cauchy's integral formula, discretised: the N-point trapezoidal rule on a circle, its terms
 * (drawn as a chain of vectors), the exact value of the integral for every position of a and of
 * an optional pole, and Taylor coefficients of a rational function with draggable poles.
 * Pure logic, no Vue.
 */
import { abs, add, c, type C, cos, div, exp, mul, ONE, powi, scale, sub } from '@/numerics/complex'
import { circleNodes } from '@/numerics/circle'

export type LabFunction = 'exp' | 'cos' | 'pole'

export interface LabSetup {
  fn: LabFunction
  /** Pole of 1/(z − p), used when fn = 'pole'. */
  p: C
  /** Circle |w| = r (centred at 0). */
  r: number
  a: C
  /** Derivative order k ≥ 0. */
  k: number
}

const factorial = (n: number) => {
  let f = 1
  for (let j = 2; j <= n; j++) f *= j
  return f
}

export const labTex: Record<LabFunction, string> = { exp: 'e^z', cos: '\\cos z', pole: '\\frac{1}{z-p}' }

export function labF(s: LabSetup): (z: C) => C {
  if (s.fn === 'exp') return exp
  if (s.fn === 'cos') return cos
  return (z) => div(ONE, sub(z, s.p))
}

/** f^{(k)}(a), in closed form. */
export function derivativeAt(s: LabSetup): C {
  const { a, k } = s
  if (s.fn === 'exp') return exp(a)
  if (s.fn === 'cos') {
    // cos^{(k)} = cos(z + kπ/2)
    return cos(add(a, c((k * Math.PI) / 2, 0)))
  }
  // d^k/dz^k (z − p)^{−1} = (−1)^k k! (z − p)^{−k−1}
  return scale(div(ONE, powi(sub(a, s.p), k + 1)), (k % 2 === 0 ? 1 : -1) * factorial(k))
}

/**
 * Exact value of (k!/2πi) ∮_{|w|=r} f(w)/(w − a)^{k+1} dw, by the residue theorem:
 * the point a contributes f^{(k)}(a) if |a| < r; a pole p of f = 1/(z − p) inside the circle contributes
 * k! · Res_{w=p} 1/((w − p)(w − a)^{k+1}) = k!/(p − a)^{k+1}.
 */
export function exactIntegral(s: LabSetup): C {
  let v = abs(s.a) < s.r ? derivativeAt(s) : c()
  if (s.fn === 'pole' && abs(s.p) < s.r) v = add(v, scale(div(ONE, powi(sub(s.p, s.a), s.k + 1)), factorial(s.k)))
  return v
}

/** Trapezoidal terms (k!/N) f(w_j) w_j/(w_j − a)^{k+1}; their sum approximates the integral above. */
export function trapezoidTerms(s: LabSetup, N: number): { nodes: C[]; terms: C[] } {
  const f = labF(s)
  const nodes = circleNodes(c(), s.r, N)
  const kf = factorial(s.k)
  const terms = nodes.map((w) => scale(div(mul(f(w), w), powi(sub(w, s.a), s.k + 1)), kf / N))
  return { nodes, terms }
}

export const sumTerms = (terms: readonly C[]): C => terms.reduce(add, c())

/** Running sums 0, t₀, t₀ + t₁, … (the chain of vectors). */
export function chain(terms: readonly C[]): C[] {
  const out: C[] = [c()]
  let s = c()
  for (const t of terms) {
    s = add(s, t)
    out.push(s)
  }
  return out
}

/** Error |trapezoid − exact| for N = 4, 5, …, nMax. */
export function errorCurve(s: LabSetup, nMax: number): [number, number][] {
  const exact = exactIntegral(s)
  const out: [number, number][] = []
  for (let N = 4; N <= nMax; N++) out.push([N, abs(sub(sumTerms(trapezoidTerms(s, N).terms), exact))])
  return out
}

/** The distance from a point to the circle |w| = r. */
export const distToCircle = (z: C, r: number) => Math.abs(abs(z) - r)

// ── Taylor coefficients of a rational function ─────────────────────────────

/** f(z) = 1/((z − p₁)(z − p₂)). */
export const twoPoles = (p1: C, p2: C) => (z: C) => div(ONE, mul(sub(z, p1), sub(z, p2)))

/**
 * Exact Taylor coefficients at a of 1/((z − p₁)(z − p₂)), p₁ ≠ p₂, from partial fractions and
 * 1/(z − p) = −Σ (z − a)ⁿ/(p − a)^{n+1}.
 */
export function twoPoleTaylor(p1: C, p2: C, a: C, count: number): C[] {
  const k = div(ONE, sub(p1, p2))
  return Array.from({ length: count }, (_, n) => {
    const t1 = div(ONE, powi(sub(p1, a), n + 1))
    const t2 = div(ONE, powi(sub(p2, a), n + 1))
    return mul(k, sub(t2, t1))
  })
}

/** Root-test estimate of the radius from one coefficient: |c_n|^{−1/n}. */
export const rootEstimate = (cn: C, n: number) => abs(cn) ** (-1 / n)
