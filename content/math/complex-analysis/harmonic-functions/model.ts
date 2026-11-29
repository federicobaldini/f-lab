/**
 * The Dirichlet problem on the unit disc: boundary data h(θ), the Poisson kernel and the Poisson
 * integral by the trapezoidal rule, and walk-on-spheres simulation of the exit position of Brownian
 * motion. Pure logic, no Vue.
 */
import { abs, c, type C, fromPolar } from '@/numerics/complex'

/** Poisson kernel P(z, e^{iθ}) = (1 − |z|²)/|e^{iθ} − z|², so that u(z) = (1/2π) ∫ P h dθ. */
export function poissonKernel(z: C, theta: number): number {
  const dx = Math.cos(theta) - z.re
  const dy = Math.sin(theta) - z.im
  return (1 - (z.re * z.re + z.im * z.im)) / (dx * dx + dy * dy)
}

/** Samples of boundary data at θ_j = 2πj/M. */
export const sampleBoundary = (h: (theta: number) => number, M: number): Float64Array =>
  Float64Array.from({ length: M }, (_, j) => h((2 * Math.PI * j) / M))

/** u(z) = (1/M) Σ_j P(z, θ_j) h(θ_j), the trapezoidal Poisson integral. */
export function poissonIntegral(samples: Float64Array, z: C): number {
  const M = samples.length
  let s = 0
  for (let j = 0; j < M; j++) s += poissonKernel(z, (2 * Math.PI * j) / M) * samples[j]!
  return s / M
}

/** Periodic piecewise-linear interpolation of knot values at θ_k = 2πk/K. */
export function piecewiseLinear(values: readonly number[]): (theta: number) => number {
  const K = values.length
  return (theta) => {
    const t = ((((theta / (2 * Math.PI)) % 1) + 1) % 1) * K
    const k = Math.floor(t)
    const f = t - k
    return (1 - f) * values[k % K]! + f * values[(k + 1) % K]!
  }
}

export interface BoundaryPreset {
  id: string
  label: string
  h?: (theta: number) => number
  /** Closed form of the harmonic extension, when known. */
  u?: (z: C) => number
}

export const boundaryPresets: BoundaryPreset[] = [
  { id: 'custom', label: 'draggable knots' },
  {
    id: 'trig',
    label: 'cos θ + ½ sin 3θ',
    h: (t) => Math.cos(t) + 0.5 * Math.sin(3 * t),
    // Re z + ½ Im z³
    u: (z) => z.re + 0.5 * (3 * z.re * z.re * z.im - z.im ** 3),
  },
  {
    id: 'step',
    label: 'step: 1 on the upper half',
    h: (t) => (Math.sin(t) > 0 ? 1 : Math.sin(t) < 0 ? -1 : 0),
    // u = (2/π) Im Log((1 + z)/(1 − z)) = (2/π) arg((1 + z)(1 − z̄)) = (2/π) atan2(2 Im z, 1 − |z|²)
    u: (z) => (2 / Math.PI) * Math.atan2(2 * z.im, 1 - z.re * z.re - z.im * z.im),
  },
]

/** Maximum and minimum of a sampled function. */
export const range = (xs: ArrayLike<number>): [number, number] => {
  let lo = Infinity
  let hi = -Infinity
  for (let i = 0; i < xs.length; i++) {
    lo = Math.min(lo, xs[i]!)
    hi = Math.max(hi, xs[i]!)
  }
  return [lo, hi]
}

// ── Brownian motion ─────────────────────────────────────────────────────────

/** Deterministic PRNG (mulberry32) so that figures and tests are reproducible. */
export function rng(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * Walk on spheres in 𝔻: from z, jump to a uniformly random point of the largest circle around z inside 𝔻
 * (radius 1 − |z|), until within eps of the boundary; return the exit angle (of the nearest boundary point).
 * By rotation invariance of Brownian motion, the result has the law of the first exit position.
 */
export function exitAngle(z0: C, random: () => number, eps = 1e-4): { theta: number; steps: number } {
  let z = z0
  let steps = 0
  for (; steps < 10000; steps++) {
    const d = 1 - abs(z)
    if (d < eps) break
    const p = fromPolar(d, 2 * Math.PI * random())
    z = c(z.re + p.re, z.im + p.im)
  }
  return { theta: Math.atan2(z.im, z.re), steps }
}

/** Histogram of exit angles over `bins` equal arcs, normalised as a density in θ. */
export function exitHistogram(z0: C, n: number, bins: number, seed = 1): { density: number[]; meanSteps: number; meanExit: C } {
  const r = rng(seed)
  const counts = Array(bins).fill(0)
  let steps = 0
  let sx = 0
  let sy = 0
  for (let i = 0; i < n; i++) {
    const e = exitAngle(z0, r)
    steps += e.steps
    sx += Math.cos(e.theta)
    sy += Math.sin(e.theta)
    const t = (e.theta + 2 * Math.PI) % (2 * Math.PI)
    counts[Math.min(bins - 1, Math.floor((t / (2 * Math.PI)) * bins))]++
  }
  const w = (2 * Math.PI) / bins
  return { density: counts.map((k) => k / (n * w)), meanSteps: steps / n, meanExit: c(sx / n, sy / n) }
}
