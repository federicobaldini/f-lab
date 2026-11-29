import { add, c, type C, div, exp, mul, ONE, powi, scale, sub } from '@/numerics/complex'
import { windingNumberPolygon } from '@/numerics/quadrature'

/** A term c · (z − a)^(−m) with m ≥ 1. */
export interface Singularity {
  a: C
  coeff: C
  order: number
}

export type EntirePart = 'none' | 'exp' | 'cubic'

export const entireParts: Record<EntirePart, { tex: string; g: (z: C) => C }> = {
  none: { tex: '', g: () => c() },
  exp: { tex: 'e^{z}', g: exp },
  cubic: { tex: 'z^3', g: (z) => powi(z, 3) },
}

/** f(z) = g(z) + Σ c_k (z − a_k)^(−m_k). */
export function makeIntegrand(entire: EntirePart, sings: readonly Singularity[]): (z: C) => C {
  const g = entireParts[entire].g
  return (z) => {
    let s = g(z)
    for (const p of sings) s = add(s, mul(p.coeff, div(ONE, powi(sub(z, p.a), p.order))))
    return s
  }
}

/**
 * Exact value of ∮_γ f dz for the closed polygon γ:
 * the entire part and every term with m ≥ 2 have primitives, so only simple poles contribute,
 * each with 2πi · n(γ, a) · c.
 */
export function predictedIntegral(vertices: readonly C[], sings: readonly Singularity[]): C {
  let s = c()
  for (const p of sings) if (p.order === 1) s = add(s, scale(p.coeff, windingNumberPolygon(vertices, p.a)))
  return mul(c(0, 2 * Math.PI), s)
}

/** Regular {n/k} star polygon (k = 1: convex n-gon), centred at `center`, radius r. */
export function starPolygon(n: number, k: number, r: number, center: C = c(), phase = Math.PI / 2): C[] {
  return Array.from({ length: n }, (_, j) => {
    const t = phase + (2 * Math.PI * ((j * k) % n)) / n
    return c(center.re + r * Math.cos(t), center.im + r * Math.sin(t))
  })
}

export const figureEight = (): C[] => [c(-2.2, 0.9), c(-0.6, -0.9), c(0.6, 0.9), c(2.2, -0.9), c(2.2, 0.9), c(0.6, -0.9), c(-0.6, 0.9), c(-2.2, -0.9)]
