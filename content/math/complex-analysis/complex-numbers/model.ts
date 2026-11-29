import { type C, abs, arg, fromPolar } from '@/numerics/complex'

/** The n distinct n-th roots of w ≠ 0, ordered by k = 0 … n−1 (k = 0 is the principal root). */
export function nthRoots(w: C, n: number): C[] {
  if (!Number.isInteger(n) || n < 1) throw new RangeError('n must be a positive integer')
  const r = abs(w) ** (1 / n)
  const phi = arg(w)
  return Array.from({ length: n }, (_, k) => fromPolar(r, (phi + 2 * Math.PI * k) / n))
}

/** Stereographic projection ℂ → S² ⊂ ℝ³ from the north pole N = (0, 0, 1). */
export function toSphere(z: C): [number, number, number] {
  const d = 1 + z.re * z.re + z.im * z.im
  return [(2 * z.re) / d, (2 * z.im) / d, (d - 2) / d]
}

/** Chordal distance on ℂ̂: |z − w| · 2 / √((1+|z|²)(1+|w|²)). */
export function chordal(z: C, w: C): number {
  const dz = Math.hypot(z.re - w.re, z.im - w.im)
  return (2 * dz) / Math.sqrt((1 + z.re ** 2 + z.im ** 2) * (1 + w.re ** 2 + w.im ** 2))
}
