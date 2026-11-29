/**
 * Counting zeros and poles: rational functions given by their zeros and poles, image curves f(γ)
 * of circles, their winding numbers around 0, the unwrapped argument along γ, polynomial roots by
 * the Durand–Kerner iteration, and the Rouché test on circles. Pure logic, no Vue.
 */
import { abs, add, arg, c, type C, div, mul, ONE, powi, scale, sub } from '@/numerics/complex'
import { circleNodes } from '@/numerics/circle'
import { windingNumberPolygon } from '@/numerics/quadrature'

/** A zero (order > 0) or pole (order < 0) at a. */
export interface Divisor {
  a: C
  order: number
}

/** f(z) = Π (z − a)^{order}. */
export const rational = (ds: readonly Divisor[]) => (z: C): C => {
  let w = ONE
  for (const d of ds) w = mul(w, powi(sub(z, d.a), d.order))
  return w
}

/** Σ order over the divisors strictly inside the circle |z − center| < r: zeros minus poles, with multiplicity. */
export const countInside = (ds: readonly Divisor[], center: C, r: number) =>
  ds.filter((d) => abs(sub(d.a, center)) < r).reduce((s, d) => s + d.order, 0)

/** Distance from the circle to the nearest zero or pole. */
export const clearance = (ds: readonly Divisor[], center: C, r: number) =>
  Math.min(Infinity, ...ds.map((d) => Math.abs(abs(sub(d.a, center)) - r)))

/** Image of the circle (N samples, closed implicitly). */
export const imageCurve = (f: (z: C) => C, center: C, r: number, N = 720): C[] => circleNodes(center, r, N).map(f)

/** Winding number of a sampled closed curve around 0 (each step must turn by less than π). */
export const windingAroundZero = (curve: readonly C[]) => windingNumberPolygon(curve, c())

/**
 * Continuous argument along the sampled curve, starting in (−π, π]: each increment is the principal
 * argument of w_{j+1}/w_j. Returns N + 1 values (the last one closes the curve).
 */
export function unwrappedArg(curve: readonly C[]): number[] {
  const out = [arg(curve[0]!)]
  for (let j = 0; j < curve.length; j++) out.push(out[j]! + arg(div(curve[(j + 1) % curve.length]!, curve[j]!)))
  return out
}

/** Radial compression w ↦ w · log(1 + |w|)/|w|: keeps arguments (so winding numbers around 0), tames poles. */
export const compress = (w: C): C => {
  const m = abs(w)
  return m === 0 || !Number.isFinite(m) ? (m === 0 ? c() : c(NaN, NaN)) : scale(w, Math.log1p(m) / m)
}

// ── polynomials ─────────────────────────────────────────────────────────────

/** Horner evaluation of Σ coeffs[k] z^k. */
export function polyEval(coeffs: readonly number[], z: C): C {
  let s = c()
  for (let k = coeffs.length - 1; k >= 0; k--) s = add(mul(s, z), c(coeffs[k]!, 0))
  return s
}

/**
 * All roots of a polynomial with real or complex leading coefficient ≠ 0, by the Durand–Kerner
 * (Weierstrass) simultaneous iteration from the usual non-symmetric starting points (0.4 + 0.9i)^k.
 */
export function polyRoots(coeffs: readonly number[], iterations = 500): C[] {
  const n = coeffs.length - 1
  const lead = coeffs[n]!
  const monic = coeffs.map((a) => a / lead)
  let z = Array.from({ length: n }, (_, k) => powi(c(0.4, 0.9), k))
  for (let it = 0; it < iterations; it++) {
    let moved = 0
    const next = z.map((zi, i) => {
      let den = ONE
      for (let j = 0; j < n; j++) if (j !== i) den = mul(den, sub(zi, z[j]!))
      const step = div(polyEval(monic, zi), den)
      moved = Math.max(moved, abs(step))
      return sub(zi, step)
    })
    z = next
    if (moved < 1e-15) break
  }
  return z
}

export interface RouchePreset {
  id: string
  tex: string
  coeffs: number[]
  /** Suggested radii where some single term dominates. */
  radii: number[]
}

export const rouchePresets: RouchePreset[] = [
  { id: 'p5', tex: 'z^5 + 3z + 1', coeffs: [1, 3, 0, 0, 0, 1], radii: [1, 2] },
  { id: 'p4', tex: 'z^4 + 6z + 3', coeffs: [3, 6, 0, 0, 1], radii: [1, 2] },
  { id: 'p7', tex: 'z^7 - 5z^3 + z - 1', coeffs: [-1, 1, 0, -5, 0, 0, 0, 1], radii: [1, 2] },
]

export interface RoucheTest {
  /** Index k of the term a_k z^k used as the dominant one. */
  k: number
  /** min over the circle of |a_k z^k| − |rest|, from N samples. */
  margin: number
  /** True if |a_k z^k| > |rest| at every sample (the hypothesis of Rouché, checked on a grid). */
  holds: boolean
}

/**
 * Rouché with one dominant term: on |z| = r, |a_k| r^k is compared with |p(z) − a_k z^k| at N points.
 * The bound Σ_{j≠k} |a_j| r^j is also exact-safe: if it is below |a_k| r^k, the hypothesis holds on the
 * whole circle, not only at the samples.
 */
export function roucheTest(coeffs: readonly number[], r: number, k: number, N = 720): RoucheTest & { triangleSafe: boolean } {
  const dom = Math.abs(coeffs[k]!) * r ** k
  let margin = Infinity
  for (const z of circleNodes(c(), r, N)) {
    let rest = c()
    for (let j = 0; j < coeffs.length; j++) if (j !== k) rest = add(rest, scale(powi(z, j), coeffs[j]!))
    margin = Math.min(margin, dom - abs(rest))
  }
  const tri = coeffs.reduce((s, a, j) => (j === k ? s : s + Math.abs(a) * r ** j), 0)
  return { k, margin, holds: margin > 0, triangleSafe: tri < dom }
}

/** The term with the largest |a_k| r^k on |z| = r. */
export const dominantTerm = (coeffs: readonly number[], r: number) =>
  coeffs.reduce((best, a, k) => (Math.abs(a) * r ** k > Math.abs(coeffs[best]!) * r ** best ? k : best), 0)
