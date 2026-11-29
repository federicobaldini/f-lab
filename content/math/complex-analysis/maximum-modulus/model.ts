/**
 * Maximum modulus on circles, disc automorphisms φ_a, the pseudo-hyperbolic and hyperbolic distances
 * on 𝔻, and the Schwarz–Pick comparison. Pure logic, no Vue.
 */
import { abs, add, c, type C, conj, cos, exp, fromPolar, mul, ONE, sub } from '@/numerics/complex'
import { circleNodes } from '@/numerics/circle'
import { apply, discAutomorphism } from '@/numerics/mobius'

// ── maximum modulus ─────────────────────────────────────────────────────────

export interface ModulusPreset {
  id: string
  tex: string
  /** Expression for the phase portrait (Rust syntax). */
  expr: string
  f: (z: C) => C
  holomorphic: boolean
}

export const modulusPresets: ModulusPreset[] = [
  { id: 'cubic', tex: 'z^3 - z', expr: 'z^3 - z', f: (z) => sub(mul(z, mul(z, z)), z), holomorphic: true },
  { id: 'cos', tex: '\\cos z', expr: 'cos(z)', f: cos, holomorphic: true },
  { id: 'exp', tex: 'e^{z^2}', expr: 'exp(z^2)', f: (z) => exp(mul(z, z)), holomorphic: true },
  { id: 'bump', tex: 'e^{-|z|^2}\\ \\text{(not holomorphic)}', expr: 'exp(-abs(z)^2)', f: (z) => c(Math.exp(-(z.re * z.re + z.im * z.im)), 0), holomorphic: false },
]

export interface CircleStats {
  center: number
  mean: number
  /** |mean of f over the circle|, which equals |f(center)| for holomorphic f. */
  meanOfF: number
  max: number
  /** |f| along the circle, t ∈ [0, 1). */
  profile: [number, number][]
}

export function circleStats(f: (z: C) => C, center: C, r: number, N = 360): CircleStats {
  const pts = circleNodes(center, r, N)
  let sum = c()
  let mean = 0
  let max = 0
  const profile: [number, number][] = []
  pts.forEach((z, j) => {
    const w = f(z)
    const m = abs(w)
    sum = add(sum, w)
    mean += m / N
    max = Math.max(max, m)
    profile.push([j / N, m])
  })
  profile.push([1, profile[0]![1]])
  return { center: abs(f(center)), mean, meanOfF: abs(sum) / N, max, profile }
}

/** max_{|z|=r} |f| for Hadamard's three-circles test. */
export const maxOnCircle = (f: (z: C) => C, r: number, N = 720) => Math.max(...circleNodes(c(), r, N).map((z) => abs(f(z))))

// ── the disc ────────────────────────────────────────────────────────────────

/** φ_a(z) = (z − a)/(1 − ā z), an automorphism of 𝔻 with φ_a(a) = 0 and inverse φ_{−a}. */
export const phi = (a: C) => {
  const m = discAutomorphism(a)
  return (z: C): C => apply(m, z)
}

/** e^{iθ} φ_a. Every automorphism of 𝔻 has this form. */
export const automorphism = (a: C, theta: number) => {
  const m = discAutomorphism(a, theta)
  return (z: C): C => apply(m, z)
}

/** Pseudo-hyperbolic distance δ(z, w) = |z − w| / |1 − w̄ z| ∈ [0, 1). */
export const pseudo = (z: C, w: C) => abs(sub(z, w)) / abs(sub(ONE, mul(conj(w), z)))

/** Hyperbolic distance for the metric 2|dz|/(1 − |z|²): ρ = 2 artanh δ = log((1 + δ)/(1 − δ)). */
export const hyperbolic = (z: C, w: C) => {
  const d = pseudo(z, w)
  return Math.log((1 + d) / (1 - d))
}

export interface DiscMap {
  id: string
  tex: string
  map: (a: C, theta: number) => (z: C) => C
  isometry: boolean
}

/** Finite Blaschke product of degree 2 with zeros 0 and 1/2. */
const blaschke = (z: C) => mul(z, phi(c(0.5, 0))(z))

export const discMaps: DiscMap[] = [
  { id: 'aut', tex: 'e^{i\\theta}\\frac{z-a}{1-\\bar a z}', map: (a, t) => automorphism(a, t), isometry: true },
  { id: 'square', tex: 'z^2', map: () => (z) => mul(z, z), isometry: false },
  { id: 'blaschke', tex: 'z\\cdot\\frac{z-1/2}{1-z/2}', map: () => blaschke, isometry: false },
  { id: 'half', tex: '\\tfrac12(z + z^2)', map: () => (z) => mul(c(0.5, 0), add(z, mul(z, z))), isometry: false },
]

/** The hyperbolic polar grid at 0: circles |z| = tanh(k s/2) (hyperbolic radius k s) and n radii. */
export function polarGrid(rings = 5, step = 0.8, spokes = 12, samples = 96): C[][] {
  const out: C[][] = []
  for (let k = 1; k <= rings; k++) {
    const r = Math.tanh((k * step) / 2)
    out.push(Array.from({ length: samples + 1 }, (_, j) => fromPolar(r, (2 * Math.PI * j) / samples)))
  }
  for (let j = 0; j < spokes; j++) {
    const t = (2 * Math.PI * j) / spokes
    out.push(Array.from({ length: samples + 1 }, (_, i) => fromPolar(0.995 * (i / samples), t)))
  }
  return out
}
