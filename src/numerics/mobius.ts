/**
 * Möbius transformations z ↦ (az + b)/(cz + d) acting on the Riemann sphere.
 * The point ∞ is represented by INF = (∞, ∞); isInf tests for it.
 */
import { abs, add, c, type C, conj, div, fromPolar, mul, neg, ONE, scale, sqrt, sub, ZERO } from './complex'

export interface Mobius {
  a: C
  b: C
  c: C
  d: C
}

export const INF: C = c(Infinity, Infinity)
export const isInf = (z: C) => !Number.isFinite(z.re) || !Number.isFinite(z.im)

export const mobius = (a: C, b: C, cc: C, d: C): Mobius => ({ a, b, c: cc, d })
export const IDENTITY = mobius(ONE, ZERO, ZERO, ONE)

export const det = (m: Mobius): C => sub(mul(m.a, m.d), mul(m.b, m.c))

/** Image of z ∈ ℂ̂ (∞ allowed). */
export function apply(m: Mobius, z: C): C {
  if (isInf(z)) return abs(m.c) === 0 ? INF : div(m.a, m.c)
  const cz = mul(m.c, z)
  const den = add(cz, m.d)
  // relative test: at z = −d/c the denominator vanishes up to rounding
  if (abs(den) <= 1e-14 * (abs(cz) + abs(m.d))) return INF
  return div(add(mul(m.a, z), m.b), den)
}

/** m1 ∘ m2 (matrix product). */
export const compose = (m1: Mobius, m2: Mobius): Mobius =>
  mobius(
    add(mul(m1.a, m2.a), mul(m1.b, m2.c)),
    add(mul(m1.a, m2.b), mul(m1.b, m2.d)),
    add(mul(m1.c, m2.a), mul(m1.d, m2.c)),
    add(mul(m1.c, m2.b), mul(m1.d, m2.d)),
  )

export const inverse = (m: Mobius): Mobius => mobius(m.d, neg(m.b), neg(m.c), m.a)

/** Representative with determinant 1 (defined up to sign). */
export function normalize(m: Mobius): Mobius {
  const s = sqrt(det(m))
  return mobius(div(m.a, s), div(m.b, s), div(m.c, s), div(m.d, s))
}

/** tr² of the normalized matrix: invariant under conjugation and independent of the sign choice. */
export function trace2(m: Mobius): C {
  const t = add(m.a, m.d)
  return div(mul(t, t), det(m))
}

export type MobiusClass = 'identity' | 'parabolic' | 'elliptic' | 'hyperbolic' | 'loxodromic'

/** Classification of a non-identity Möbius map by tr² (normalized): 4 parabolic, [0, 4) elliptic, (4, ∞) hyperbolic, else loxodromic. */
export function classify(m: Mobius, tol = 1e-9): MobiusClass {
  const n = normalize(m)
  if (abs(n.b) < tol && abs(n.c) < tol && abs(sub(n.a, n.d)) < tol) return 'identity'
  const t = trace2(m)
  if (Math.abs(t.im) > tol) return 'loxodromic'
  if (Math.abs(t.re - 4) < tol) return 'parabolic'
  if (t.re >= 0 && t.re < 4) return 'elliptic'
  if (t.re > 4) return 'hyperbolic'
  return 'loxodromic'
}

/** Fixed points (one or two; ∞ possible). */
export function fixedPoints(m: Mobius): C[] {
  // c z² + (d − a) z − b = 0
  if (abs(m.c) < 1e-15) {
    const dm = sub(m.d, m.a)
    return abs(dm) < 1e-15 ? [INF] : [div(m.b, dm), INF]
  }
  const B = sub(m.d, m.a)
  const disc = add(mul(B, B), scale(mul(m.c, m.b), 4))
  const s = sqrt(disc)
  const twoC = scale(m.c, 2)
  const z1 = div(add(neg(B), s), twoC)
  const z2 = div(sub(neg(B), s), twoC)
  // a double fixed point: the discriminant vanishes up to rounding (relative to its terms)
  return abs(disc) <= 1e-12 * (abs(mul(B, B)) + 4 * abs(mul(m.c, m.b)) + 1e-300) ? [div(neg(B), twoC)] : [z1, z2]
}

/**
 * Cross-ratio (z1, z2; z3, z4) = ((z1 − z3)(z2 − z4))/((z2 − z3)(z1 − z4)), the image of z1 under the
 * Möbius map sending z2, z3, z4 to 1, 0, ∞. Finite arguments only.
 */
export const crossRatio = (z1: C, z2: C, z3: C, z4: C): C => div(mul(sub(z1, z3), sub(z2, z4)), mul(sub(z2, z3), sub(z1, z4)))

/** The Möbius map sending finite distinct z2, z3, z4 to 1, 0, ∞. */
export const toOneZeroInf = (z2: C, z3: C, z4: C): Mobius => mobius(sub(z2, z4), neg(mul(z3, sub(z2, z4))), sub(z2, z3), neg(mul(z4, sub(z2, z3))))

/** The disc automorphism e^{iθ}(z − a)/(1 − āz). */
export const discAutomorphism = (a: C, theta = 0): Mobius => {
  const e = fromPolar(1, theta)
  return mobius(e, neg(mul(e, a)), neg(conj(a)), ONE)
}

/** The Möbius map with fixed points p ≠ q (finite) and multiplier λ at p: conjugate of w ↦ λw by w = (z − p)/(z − q). */
export function withFixedPoints(p: C, q: C, lambda: C): Mobius {
  const h = mobius(ONE, neg(p), ONE, neg(q))
  return compose(inverse(h), compose(mobius(lambda, ZERO, ZERO, ONE), h))
}

/** The parabolic map with the single finite fixed point p: conjugate of w ↦ w + τ by w = 1/(z − p). */
export function parabolicAt(p: C, tau: C): Mobius {
  const h = mobius(ZERO, ONE, ONE, neg(p))
  return compose(inverse(h), compose(mobius(ONE, tau, ZERO, ONE), h))
}

/** Circle through three non-collinear points, or null if they are (nearly) collinear. */
export function circleThrough(p: C, q: C, r: C): { center: C; radius: number } | null {
  const ax = p.re
  const ay = p.im
  const bx = q.re
  const by = q.im
  const cx = r.re
  const cy = r.im
  const dd = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by))
  if (Math.abs(dd) < 1e-12) return null
  const a2 = ax * ax + ay * ay
  const b2 = bx * bx + by * by
  const c2 = cx * cx + cy * cy
  const center = c((a2 * (by - cy) + b2 * (cy - ay) + c2 * (ay - by)) / dd, (a2 * (cx - bx) + b2 * (ax - cx) + c2 * (bx - ax)) / dd)
  return { center, radius: abs(sub(p, center)) }
}
