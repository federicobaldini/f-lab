import { abs, add, c, type C, conj, cos, div, exp, localDerivative, mul, ONE, scale, sin, sub } from '@/numerics/complex'

export interface MapPreset {
  id: string
  /** TeX label */
  tex: string
  f: (z: C) => C
  /** Whether f is holomorphic on its domain (used for tests and copy). */
  holomorphic: boolean
}

export const presets: MapPreset[] = [
  { id: 'square', tex: 'z^2', f: (z) => mul(z, z), holomorphic: true },
  { id: 'exp', tex: 'e^z', f: exp, holomorphic: true },
  { id: 'inv', tex: '1/z', f: (z) => div(ONE, z), holomorphic: true },
  { id: 'sin', tex: '\\sin z', f: sin, holomorphic: true },
  { id: 'joukowski', tex: '\\tfrac12(z + 1/z)', f: (z) => scale(add(z, div(ONE, z)), 0.5), holomorphic: true },
  { id: 'conj', tex: '\\bar z', f: conj, holomorphic: false },
  { id: 'mixed', tex: 'z + \\tfrac12\\bar z', f: (z) => add(z, scale(conj(z), 0.5)), holomorphic: false },
  { id: 'abs2', tex: '|z|^2', f: (z) => c(z.re * z.re + z.im * z.im, 0), holomorphic: false },
  { id: 'shear', tex: 'x + i(y + x^2)', f: (z) => c(z.re, z.im + z.re * z.re), holomorphic: false },
  { id: 'cosbar', tex: '\\cos \\bar z', f: (z) => cos(conj(z)), holomorphic: false },
]

export interface Linearization {
  w0: C
  dz: C
  dzbar: C
  jacobian: [[number, number], [number, number]]
  det: number
  /** Beltrami coefficient μ = ∂̄f / ∂f (∞ if ∂f = 0). */
  mu: C
  /** Semi-axes of the image ellipse of the unit circle under Df: |∂f| ± |∂̄f|. */
  axes: [number, number]
  /** Direction (angle) of the major axis: (arg ∂f + arg ∂̄f) / 2. */
  majorAngle: number
}

export function linearize(f: (z: C) => C, z0: C): Linearization {
  const d = localDerivative(f, z0)
  const [[a, b], [cc, dd]] = d.jacobian
  const p = abs(d.dz)
  const q = abs(d.dzbar)
  return {
    w0: f(z0),
    dz: d.dz,
    dzbar: d.dzbar,
    jacobian: d.jacobian,
    det: a * dd - b * cc,
    mu: p === 0 ? c(Infinity, 0) : div(d.dzbar, d.dz),
    axes: [p + q, Math.abs(p - q)],
    majorAngle: (Math.atan2(d.dz.im, d.dz.re) + Math.atan2(d.dzbar.im, d.dzbar.re)) / 2,
  }
}

/** Df(z0)·h = ∂f·h + ∂̄f·h̄ (the ℝ-linear map in complex notation). */
export const applyDifferential = (L: Linearization, h: C): C => add(mul(L.dz, h), mul(L.dzbar, conj(h)))

/** Signed angle (in (−π, π]) from direction u to direction v. */
export const angleBetween = (u: C, v: C) => Math.atan2(u.re * v.im - u.im * v.re, u.re * v.re + u.im * v.im)

export { sub }
