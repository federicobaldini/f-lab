/**
 * Real integrals by closing the segment [−R, R] with the upper half-circle, and series by
 * π cot(πz) on squares. Exact residues, numerical path integrals (Gauss–Legendre), and the
 * ML / Jordan bounds for the arc. Pure logic, no Vue.
 */
import { abs, add, c, type C, cos, div, exp, fromPolar, I, mul, ONE, powi, scale, sin, sub } from '@/numerics/complex'
import { gaussLegendre, integrateClosedPolygon } from '@/numerics/quadrature'

// ── path integrals ──────────────────────────────────────────────────────────

/** ∫ f(γ(t)) γ'(t) dt over [t0, t1], composite Gauss–Legendre. */
export function integrateParam(f: (z: C) => C, gamma: (t: number) => C, dgamma: (t: number) => C, t0: number, t1: number, panels = 64, order = 10): C {
  const { nodes, weights } = gaussLegendre(order)
  const h = (t1 - t0) / panels
  let s = c()
  for (let p = 0; p < panels; p++) {
    const mid = t0 + (p + 0.5) * h
    for (let q = 0; q < order; q++) {
      const t = mid + (h / 2) * nodes[q]!
      s = add(s, scale(mul(f(gamma(t)), dgamma(t)), weights[q]!))
    }
  }
  return scale(s, h / 2)
}

/** ∫_{−R}^{R} f(x) dx along the real axis. */
export const segmentIntegral = (f: (z: C) => C, R: number, panels = 64) =>
  integrateParam(f, (t) => c(t, 0), () => ONE, -R, R, panels)

/** ∫ f dz over the upper half-circle z = R e^{iθ}, θ from 0 to π. */
export const arcIntegral = (f: (z: C) => C, R: number, panels = 64) =>
  integrateParam(f, (t) => fromPolar(R, t), (t) => mul(I, fromPolar(R, t)), 0, Math.PI, panels)

// ── the half-plane lab ──────────────────────────────────────────────────────

export type LabId = 'rational' | 'fourier' | 'slow'

export interface HalfPlanePreset {
  id: LabId
  tex: (k: number) => string
  f: (k: number) => (z: C) => C
  /** All poles of f (both half-planes), with residues. */
  poles: (k: number) => { a: C; res: C }[]
  /** Value of ∫_ℝ f (or of the principal value) that the real-line integral approaches as R → ∞. */
  lineLimit: (k: number) => C
  /** Upper bound for |∫ over the arc| at radius R (ML inequality, or Jordan's lemma when it applies). */
  arcBound: (R: number, k: number) => number
  boundTex: (k: number) => string
}

const E4 = [1, 3, 5, 7].map((j) => fromPolar(1, (j * Math.PI) / 4))

export const halfPlanePresets: HalfPlanePreset[] = [
  {
    id: 'rational',
    tex: () => '\\frac{1}{1+z^4}',
    f: () => (z) => div(ONE, add(ONE, powi(z, 4))),
    // Res_{a} 1/(1+z⁴) = 1/(4a³) = −a/4 (since a⁴ = −1)
    poles: () => E4.map((a) => ({ a, res: scale(a, -0.25) })),
    lineLimit: () => c(Math.PI / Math.SQRT2, 0),
    arcBound: (R) => (Math.PI * R) / (R ** 4 - 1),
    boundTex: () => '\\frac{\\pi R}{R^4-1}',
  },
  {
    id: 'fourier',
    tex: (k) => `\\frac{e^{${k === 1 ? '' : k === -1 ? '-' : k}iz}}{1+z^2}`,
    f: (k) => (z) => div(exp(mul(c(0, k), z)), add(ONE, mul(z, z))),
    // Res_{±i} e^{ikz}/(1+z²) = e^{∓k}/(±2i)
    poles: (k) => [
      { a: c(0, 1), res: div(c(Math.exp(-k), 0), c(0, 2)) },
      { a: c(0, -1), res: div(c(Math.exp(k), 0), c(0, -2)) },
    ],
    lineLimit: (k) => c(Math.PI * Math.exp(-Math.abs(k)), 0),
    arcBound: (R, k) => (k > 0 ? Math.PI / (k * (R * R - 1)) : (Math.PI * R * Math.exp(-k * R)) / (R * R - 1)),
    boundTex: (k) => (k > 0 ? '\\frac{\\pi}{k(R^2-1)}\\ \\text{(Jordan)}' : '\\frac{\\pi R\\,e^{|k|R}}{R^2-1}\\ \\text{(ML)}'),
  },
  {
    id: 'slow',
    tex: () => '\\frac{z}{1+z^2}',
    f: () => (z) => div(z, add(ONE, mul(z, z))),
    poles: () => [
      { a: c(0, 1), res: c(0.5, 0) },
      { a: c(0, -1), res: c(0.5, 0) },
    ],
    // principal value: the integrand is odd
    lineLimit: () => c(),
    arcBound: (R) => (Math.PI * R * R) / (R * R - 1),
    boundTex: () => '\\frac{\\pi R^2}{R^2-1}\\ \\text{(ML: does not tend to 0)}',
  },
]

export const halfPlaneById = (id: LabId) => halfPlanePresets.find((p) => p.id === id)!

/** 2πi Σ Res over the poles inside the half-disc {|z| < R, Im z > 0}. */
export function enclosedResidueSum(p: HalfPlanePreset, k: number, R: number): C {
  let s = c()
  for (const { a, res } of p.poles(k)) if (a.im > 0 && abs(a) < R) s = add(s, res)
  return mul(c(0, 2 * Math.PI), s)
}

/** Panels proportional to the length and to the oscillation of e^{ikz}. */
export const panelsFor = (R: number, k: number) => Math.min(800, Math.max(32, Math.ceil(8 * R * (1 + Math.abs(k)))))

// ── series by residues ──────────────────────────────────────────────────────

export const piCot = (z: C): C => scale(div(cos(scale(z, Math.PI)), sin(scale(z, Math.PI))), Math.PI)

/** Square with vertices (N + ½)(±1 ± i), counter-clockwise. */
export const square = (N: number): C[] => {
  const s = N + 0.5
  return [c(s, -s), c(s, s), c(-s, s), c(-s, -s)]
}

export type SeriesId = 'basel' | 'shifted'

export interface SeriesPreset {
  id: SeriesId
  tex: (a: number) => string
  f: (a: number) => (z: C) => C
  /** Poles of f (not at integers for 'shifted'; 0 for 'basel'). */
  poles: (a: number) => C[]
  /** Σ Res of π cot(πz) f(z) at the poles of f. */
  residueAtPolesOfF: (a: number) => number
  /** The sum Σ over the integers where f is finite. */
  exactSum: (a: number) => number
  /** Which integers to skip (the pole of f at 0 for 'basel'). */
  skip: (n: number) => boolean
}

export const seriesPresets: SeriesPreset[] = [
  {
    id: 'basel',
    tex: () => '\\frac{1}{z^2}',
    f: () => (z) => div(ONE, mul(z, z)),
    poles: () => [c()],
    // π cot(πz) = 1/z − π²z/3 − …, so Res_0 π cot(πz)/z² = −π²/3
    residueAtPolesOfF: () => -(Math.PI ** 2) / 3,
    exactSum: () => Math.PI ** 2 / 3,
    skip: (n) => n === 0,
  },
  {
    id: 'shifted',
    tex: (a) => `\\frac{1}{z^2+${a}^2}`,
    f: (a) => (z) => div(ONE, add(mul(z, z), c(a * a, 0))),
    poles: (a) => [c(0, a), c(0, -a)],
    // at ±ia: π cot(±iπa)/(±2ia) = −π coth(πa)/(2a) each
    residueAtPolesOfF: (a) => -(Math.PI / Math.tanh(Math.PI * a)) / a,
    exactSum: (a) => Math.PI / (a * Math.tanh(Math.PI * a)),
    skip: () => false,
  },
]

export const seriesById = (id: SeriesId) => seriesPresets.find((p) => p.id === id)!

/** Σ_{|n| ≤ N, n not skipped} f(n). */
export function symmetricPartialSum(p: SeriesPreset, a: number, N: number): number {
  const f = p.f(a)
  let s = 0
  for (let n = -N; n <= N; n++) if (!p.skip(n)) s += f(c(n, 0)).re
  return s
}

/** (1/2πi) ∮_{C_N} π cot(πz) f(z) dz, numerically on the square C_N. */
export function squareIntegral(p: SeriesPreset, a: number, N: number): C {
  const f = p.f(a)
  const v = integrateClosedPolygon((z) => mul(piCot(z), f(z)), square(N), { subdivisions: 24 + 4 * N, order: 10 })
  return div(v.value, c(0, 2 * Math.PI))
}

/** Bound |π cot(πz)| ≤ π coth(π/2) on every square C_N (see the text). */
export const COT_BOUND = Math.PI / Math.tanh(Math.PI / 2)

/**
 * ML bound for (1/2πi)∮_{C_N}: perimeter 8(N + ½) times π coth(π/2) times max |f| on C_N, over 2π.
 * On C_N, |z| ≥ N + ½, so |1/z²| ≤ (N + ½)⁻² and |1/(z² + a²)| ≤ ((N + ½)² − a²)⁻¹.
 */
export function squareBound(p: SeriesPreset, a: number, N: number): number {
  const s = N + 0.5
  const maxF = p.id === 'basel' ? 1 / (s * s) : 1 / (s * s - a * a)
  return (8 * s * COT_BOUND * maxF) / (2 * Math.PI)
}
