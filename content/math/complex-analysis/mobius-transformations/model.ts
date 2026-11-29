/**
 * Möbius dynamics and standard conformal maps: Steiner circle families adapted to the fixed points,
 * orbits, and grids carried by the standard maps. Pure logic, no Vue.
 */
import { abs, add, c, type C, exp, fromPolar, mul, neg, ONE, scale, sub } from '@/numerics/complex'
import { apply, classify, type Mobius, mobius, type MobiusClass, parabolicAt, trace2, withFixedPoints } from '@/numerics/mobius'

export { classify, trace2 }
export type { MobiusClass }

export interface DynamicsSetup {
  p: C
  q: C
  /** Multiplier λ = ρ e^{iθ} at p (two fixed points), or translation τ (parabolic). */
  rho: number
  theta: number
  parabolic: boolean
}

export function mapFor(s: DynamicsSetup): Mobius {
  if (s.parabolic) return parabolicAt(s.p, fromPolar(s.rho * 0.4, s.theta))
  return withFixedPoints(s.p, s.q, fromPolar(s.rho, s.theta))
}

/**
 * Coordinate change h with h(p) = 0, h(q) = ∞ (two fixed points) or h(p) = ∞ (parabolic), as a Möbius map,
 * and its inverse; the families are images under h⁻¹ of lines through 0 and circles around 0
 * (two fixed points), or of horizontal and vertical lines (parabolic).
 */
function chartInverse(s: DynamicsSetup): Mobius {
  if (s.parabolic) {
    // h(z) = 1/(z − p), h⁻¹(w) = p + 1/w = (p w + 1)/w
    return mobius(s.p, ONE, ONE, c())
  }
  // h(z) = (z − p)/(z − q), h⁻¹(w) = (q w − p)/(w − 1)
  return mobius(s.q, neg(s.p), ONE, neg(ONE))
}

/** Two families of generalized circles adapted to the fixed points, as sampled polylines (∞ breaks the line). */
export function steinerFamilies(s: DynamicsSetup, count = 10, samples = 240): { a: C[][]; b: C[][] } {
  const g = chartInverse(s)
  const a: C[][] = []
  const b: C[][] = []
  if (s.parabolic) {
    // lines Im(w e^{−iθ}) = const and Re(w e^{−iθ}) = const, rotated along τ
    const dir = fromPolar(1, s.theta)
    const nrm = mul(dir, c(0, 1))
    for (let k = -count; k <= count; k++) {
      const off = 0.35 * k
      a.push(Array.from({ length: samples + 1 }, (_, j) => apply(g, add(scale(nrm, off), scale(dir, Math.tan(-1.55 + (3.1 * j) / samples) * 3)))))
      b.push(Array.from({ length: samples + 1 }, (_, j) => apply(g, add(scale(dir, off), scale(nrm, Math.tan(-1.55 + (3.1 * j) / samples) * 3)))))
    }
    return { a, b }
  }
  for (let k = 0; k < count; k++) {
    const t = (Math.PI * k) / count
    // full line through 0 at angle t: w = s e^{it}, s ∈ ℝ (tan-parametrised to reach ∞)
    a.push(Array.from({ length: samples + 1 }, (_, j) => apply(g, fromPolar(Math.tan(-1.55 + (3.1 * j) / samples) * 2, t))))
  }
  for (let k = -count; k <= count; k++) {
    const r = Math.exp(0.35 * k)
    b.push(Array.from({ length: samples + 1 }, (_, j) => apply(g, fromPolar(r, (2 * Math.PI * j) / samples))))
  }
  return { a, b }
}

/** Forward and backward orbit of z0 (n steps each way). */
export function orbit(m: Mobius, z0: C, n: number): C[] {
  const inv = mobius(m.d, neg(m.b), neg(m.c), m.a)
  const fwd: C[] = [z0]
  const bwd: C[] = []
  let z = z0
  for (let k = 0; k < n; k++) fwd.push((z = apply(m, z)))
  z = z0
  for (let k = 0; k < n; k++) bwd.unshift((z = apply(inv, z)))
  return [...bwd, ...fwd]
}

// ── standard maps ───────────────────────────────────────────────────────────

export interface StandardMap {
  id: string
  tex: string
  domainTex: string
  rangeTex: string
  f: (z: C) => C
  /** Grid curves in the domain: the first `split` form one family, the rest the other. */
  grid: () => C[][]
  split: number
  domainView: [number, number, number, number]
  rangeView: [number, number, number, number]
}

const lineSamples = (a: C, b: C, n = 120) => Array.from({ length: n + 1 }, (_, j) => add(a, scale(sub(b, a), j / n)))

export const standardMaps: StandardMap[] = [
  {
    id: 'cayley',
    tex: '\\frac{z-i}{z+i}',
    domainTex: '\\{\\Im z>0\\}',
    rangeTex: '\\mathbb D',
    split: 5,
    f: (z) => apply(mobius(ONE, c(0, -1), ONE, c(0, 1)), z),
    grid: () => [
      ...[0.25, 0.5, 1, 2, 4].map((y) => lineSamples(c(-30, y), c(30, y), 600)),
      ...[-3, -2, -1, -0.5, 0, 0.5, 1, 2, 3].map((x) => lineSamples(c(x, 0.001), c(x, 40), 600)),
    ],
    domainView: [-3.2, 3.2, -0.4, 4],
    rangeView: [-1.2, 1.2, -1.2, 1.2],
  },
  {
    id: 'exp',
    tex: 'e^z',
    domainTex: '\\{0<\\Im z<\\pi\\}',
    rangeTex: '\\{\\Im w>0\\}',
    split: 6,
    f: exp,
    grid: () => [
      ...[0.3, 0.8, 1.3, 1.8, 2.3, 2.8].map((y) => lineSamples(c(-3, y), c(1.4, y))),
      ...[-2, -1.5, -1, -0.5, 0, 0.5, 1].map((x) => lineSamples(c(x, 0.001), c(x, Math.PI - 0.001))),
    ],
    domainView: [-3, 1.5, -0.5, 3.6],
    rangeView: [-4.2, 4.2, -0.4, 4.4],
  },
  {
    id: 'square',
    tex: 'z^2',
    domainTex: '\\{0<\\arg z<\\pi/2\\}',
    rangeTex: '\\{\\Im w>0\\}',
    split: 4,
    f: (z) => mul(z, z),
    grid: () => [
      ...[0.5, 1, 1.5, 2].map((r) => Array.from({ length: 91 }, (_, j) => fromPolar(r, (Math.PI / 2) * (j / 90)))),
      ...[1, 2, 3, 4, 5].map((k) => lineSamples(c(), fromPolar(2.2, (Math.PI / 12) * k))),
    ],
    domainView: [-0.3, 2.4, -0.3, 2.4],
    rangeView: [-4.6, 4.6, -0.4, 4.8],
  },
  {
    id: 'halfdisc',
    tex: '\\frac{1+z}{1-z}',
    domainTex: '\\mathbb D\\cap\\{\\Im z>0\\}',
    rangeTex: '\\{\\Re w>0,\\ \\Im w>0\\}',
    split: 4,
    f: (z) => apply(mobius(ONE, ONE, c(-1), ONE), z),
    grid: () => [
      ...[0.3, 0.55, 0.8, 0.95].map((r) => Array.from({ length: 121 }, (_, j) => fromPolar(r, Math.PI * (j / 120)))),
      ...[1, 2, 3, 4, 5].map((k) => lineSamples(c(), fromPolar(0.999, (Math.PI / 6) * k))),
    ],
    domainView: [-1.15, 1.15, -0.2, 1.15],
    rangeView: [-0.5, 6, -0.5, 6],
  },
]

/** Distance check used in tests: does a point lie on the unit circle? */
export const onUnitCircle = (z: C, tol = 1e-12) => Math.abs(abs(z) - 1) < tol
