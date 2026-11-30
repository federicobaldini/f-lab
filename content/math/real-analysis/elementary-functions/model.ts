/**
 * The elementary functions from their power series: partial sums of exp, cos and sin, the first
 * positive zero of cos (which defines π/2), the unit-speed circle t ↦ (cos t, sin t) and its
 * inscribed polygons, the alternating series for π/4, and the slope of a^x.
 * Pure logic, no Vue.
 */
import { horner } from '@/numerics/polynomial'

const MAX_TERMS = 171 // 171! overflows a double
const invFact: number[] = [1]
for (let k = 1; k < MAX_TERMS; k++) invFact.push(invFact[k - 1]! / k)

/** 1/k! for 0 ≤ k ≤ 170 (0 beyond, where it underflows anyway). */
export const inverseFactorial = (k: number): number => invFact[k] ?? 0

/** E_n(x) = Σ_{k≤n} x^k/k!. */
export const expPartial = (x: number, n: number): number => horner(inverseFactorial, n, x)

/** C_N(x) = Σ_{k≤N} (−1)^k x^{2k}/(2k)!, the partial sum of degree 2N of the cosine series. */
export const cosPartial = (x: number, N: number): number => horner((k) => (k % 2 ? -1 : 1) * inverseFactorial(2 * k), N, x * x)

/** S_N(x) = Σ_{k≤N} (−1)^k x^{2k+1}/(2k+1)!, the partial sum of degree 2N + 1 of the sine series. */
export const sinPartial = (x: number, N: number): number => x * horner((k) => (k % 2 ? -1 : 1) * inverseFactorial(2 * k + 1), N, x * x)

/**
 * The exponential series summed to machine precision. For x < 0 it uses E(x) = 1/E(−x), because the
 * alternating sum of large terms loses all relative accuracy (see the numerical aside in the text).
 */
export function E(x: number): number {
  if (x < 0) return 1 / E(-x)
  const n = Math.min(MAX_TERMS - 1, Math.ceil(2 * x + 40))
  return expPartial(x, n)
}

/** Enough terms for the trigonometric series on |x| ≤ 8 to reach machine precision. */
const TRIG_TERMS = 30
export const C = (x: number): number => cosPartial(x, TRIG_TERMS)
export const S = (x: number): number => sinPartial(x, TRIG_TERMS)

/**
 * The first zero of f in (a, b]: scan with `steps` equal steps for the first sign change, then bisect.
 * Returns NaN if f does not change sign on the grid.
 */
export function firstZero(f: (x: number) => number, a: number, b: number, steps = 400): number {
  let x0 = a
  let f0 = f(a)
  for (let i = 1; i <= steps; i++) {
    const x1 = a + ((b - a) * i) / steps
    const f1 = f(x1)
    if (f1 === 0) return x1
    if (f0 * f1 < 0) {
      let [lo, hi, flo] = [x0, x1, f0]
      for (let it = 0; it < 200 && hi - lo > 1e-15 * Math.max(1, Math.abs(hi)); it++) {
        const mid = (lo + hi) / 2
        const fm = f(mid)
        if (fm === 0) return mid
        if (flo * fm < 0) hi = mid
        else [lo, flo] = [mid, fm]
      }
      return (lo + hi) / 2
    }
    ;[x0, f0] = [x1, f1]
  }
  return NaN
}

/** Length of the polygon inscribed in the curve γ on [0, t] with m equal parameter steps. */
export function inscribedLength(gamma: (s: number) => readonly [number, number], t: number, m: number): number {
  let [px, py] = gamma(0)
  let total = 0
  for (let j = 1; j <= m; j++) {
    const [x, y] = gamma((t * j) / m)
    total += Math.hypot(x - px, y - py)
    ;[px, py] = [x, y]
  }
  return total
}

/** Σ_{k<n} (−1)^k/(2k+1), the partial sums of the alternating series for π/4 = arctan 1. */
export function quarterPiPartial(n: number): number {
  let s = 0
  // Summed from the smallest term up, which keeps the rounding error near one ulp.
  for (let k = n - 1; k >= 0; k--) s += (k % 2 ? -1 : 1) / (2 * k + 1)
  return s
}

/** Symmetric difference quotient (f(x + h) − f(x − h))/(2h). */
export const slope = (f: (x: number) => number, x: number, h = 1e-5): number => (f(x + h) - f(x - h)) / (2 * h)
