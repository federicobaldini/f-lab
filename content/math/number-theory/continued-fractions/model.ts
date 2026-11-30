/**
 * Continued fractions: expansions of rationals (the Euclidean algorithm), of floating-point reals, and exact
 * expansions of quadratic irrationals (P + √d)/Q; convergents and their recurrences; Klein's sails; the records of
 * ‖qα‖; and Pell's equation from the period of √d (in BigInt, since the solutions grow fast).
 * Pure logic, no Vue.
 */
import { divMod, euclidSteps } from '@/numerics/integers'

/** A fraction p/q, unreduced only if the caller made it so. */
export interface Fraction {
  p: number
  q: number
}

/** The continued fraction [a₀; a₁, …, a_n] of a/b for an integer a and b ≥ 1: the quotients of the Euclidean algorithm. */
export const rationalCF = (a: number, b: number): number[] => euclidSteps(a, b).map((s) => s.q)

/**
 * The convergents p_n/q_n of [a₀; a₁, …], n = 0, 1, …, from the recurrences p_n = a_n p_{n−1} + p_{n−2},
 * q_n = a_n q_{n−1} + q_{n−2} with (p_{−1}, q_{−1}) = (1, 0) and (p_{−2}, q_{−2}) = (0, 1).
 */
export function convergents(as: readonly number[]): Fraction[] {
  const out: Fraction[] = []
  let [p2, q2, p1, q1] = [0, 1, 1, 0]
  for (const a of as) {
    const p = a * p1 + p2
    const q = a * q1 + q2
    out.push({ p, q })
    ;[p2, q2, p1, q1] = [p1, q1, p, q]
  }
  return out
}

/** The value of a finite continued fraction, as its last convergent (always in lowest terms). */
export function evaluateCF(as: readonly number[]): Fraction {
  if (as.length === 0) throw new RangeError('empty continued fraction')
  return convergents(as).at(-1)!
}

/**
 * The partial quotients of a floating-point number α, by α_{k+1} = 1/(α_k − ⌊α_k⌋). The expansion stops when
 * α_k is an integer, after `maxTerms` terms, or once a denominator q_n exceeds `maxDenominator`. The quotient
 * a_{n+1} pins α down to within about 1/(q_n q_{n+1}), and a double knows α only to about 10⁻¹⁶α, with the
 * iteration amplifying that error by about q_n². Stopping at q_n > 10⁶ keeps several digits of margin.
 */
export function realCF(alpha: number, maxTerms = 40, maxDenominator = 1e6): number[] {
  const out: number[] = []
  let x = alpha
  let [q2, q1] = [1, 0]
  while (out.length < maxTerms) {
    const a = Math.floor(x)
    out.push(a)
    const q = a * q1 + q2
    if (q > maxDenominator) break
    ;[q2, q1] = [q1, q]
    const f = x - a
    if (f === 0) break
    x = 1 / f
  }
  return out
}

/** ⌊√n⌋ for 0 ≤ n < 2⁵³, exact. */
export function isqrt(n: number): number {
  let s = Math.floor(Math.sqrt(n))
  while (s * s > n) s--
  while ((s + 1) * (s + 1) <= n) s++
  return s
}

export const isSquare = (n: number): boolean => n >= 0 && isqrt(n) ** 2 === n

/** One complete quotient α_n = (P + √d)/Q of a quadratic irrational and its partial quotient a = ⌊α_n⌋. */
export interface QuadraticState {
  P: number
  Q: number
  a: number
}

/**
 * The exact continued fraction of α = (P₀ + √d)/Q₀ for d ≥ 2 not a square, Q₀ ≠ 0 and Q₀ | d − P₀². Every complete
 * quotient keeps that form: a = ⌊(P + √d)/Q⌋, P' = aQ − P, Q' = (d − P'²)/Q. The states repeat (Lagrange), and the
 * first repeat splits the expansion into a preperiod and a period. All quantities are integers.
 */
export function quadraticCF(P0: number, Q0: number, d: number): { states: QuadraticState[]; preperiod: number[]; period: number[] } {
  if (d < 2 || isSquare(d)) throw new RangeError('d must be a positive non-square')
  if (Q0 === 0 || (d - P0 * P0) % Q0 !== 0) throw new RangeError('need Q₀ ≠ 0 and Q₀ | d − P₀²')
  const s = isqrt(d)
  const seen = new Map<string, number>()
  const states: QuadraticState[] = []
  let [P, Q] = [P0, Q0]
  for (;;) {
    const key = `${P},${Q}`
    const first = seen.get(key)
    if (first !== undefined) {
      const as = states.map((t) => t.a)
      return { states, preperiod: as.slice(0, first), period: as.slice(first) }
    }
    seen.set(key, states.length)
    // ⌊(P + √d)/Q⌋: √d = s + θ with 0 < θ < 1. For Q > 0 it is ⌊(P + s)/Q⌋; for Q < 0 it is ⌊(−P − s − 1)/|Q|⌋.
    const a = Q > 0 ? divMod(P + s, Q).q : divMod(-P - s - 1, -Q).q
    states.push({ P, Q, a })
    const P1 = a * Q - P
    Q = (d - P1 * P1) / Q
    P = P1
  }
}

/** √d = [a₀; overline(a₁, …, a_r)] for d ≥ 2 not a square: a₀ = ⌊√d⌋ and the period. */
export function sqrtCF(d: number): { a0: number; period: number[] } {
  const { preperiod, period } = quadraticCF(0, 1, d)
  if (preperiod.length !== 1) throw new Error('√d should be periodic from a₁ on')
  return { a0: preperiod[0]!, period }
}

/** One line of the expansion of √d: α_n = (P_n + √d)/Q_n, a_n, the convergent p_n/q_n and p_n² − d q_n². */
export interface PellRow {
  n: number
  P: number
  Q: number
  a: number
  p: bigint
  q: bigint
  norm: bigint
}

/** The first `count` lines of the expansion of √d (d ≥ 2 not a square), with exact convergents. */
export function pellTable(d: number, count: number): PellRow[] {
  const s = isqrt(d)
  const D = BigInt(d)
  const rows: PellRow[] = []
  let [P, Q] = [0, 1]
  let [p2, q2, p1, q1] = [0n, 1n, 1n, 0n]
  for (let n = 0; n < count; n++) {
    const a = divMod(P + s, Q).q // Q_n > 0 throughout for √d
    const A = BigInt(a)
    const p = A * p1 + p2
    const q = A * q1 + q2
    rows.push({ n, P, Q, a, p, q, norm: p * p - D * q * q })
    ;[p2, q2, p1, q1] = [p1, q1, p, q]
    const P1 = a * Q - P
    Q = (d - P1 * P1) / Q
    P = P1
  }
  return rows
}

/**
 * The fundamental solution of x² − d y² = 1 (d ≥ 2 not a square): with r the period length of √d, it is
 * (p_{r−1}, q_{r−1}) if r is even and (p_{2r−1}, q_{2r−1}) if r is odd.
 */
export function pellFundamental(d: number): { x: bigint; y: bigint; n: number; r: number } {
  const r = sqrtCF(d).period.length
  const n = r % 2 === 0 ? r - 1 : 2 * r - 1
  const row = pellTable(d, n + 1)[n]!
  return { x: row.p, y: row.q, n, r }
}

/** The smallest solution of x² − d y² = 1 with y ≥ 1, by searching y = 1, 2, … (for tests; slow when y is large). */
export function pellBySearch(d: number, yMax: number): { x: number; y: number } | null {
  for (let y = 1; y <= yMax; y++) {
    const t = d * y * y + 1
    if (isSquare(t)) return { x: isqrt(t), y }
  }
  return null
}

/** A lattice point (x, y) = (q, p): a fraction p/q drawn as the vector from 0. */
export type LatticePoint = readonly [number, number]

/** One edge of a sail, from v_{n−2} to v_n in steps of v_{n−1}; `points` are its a_n + 1 lattice points. */
export interface SailEdge {
  n: number
  a: number
  points: LatticePoint[]
}

/**
 * Klein's sails for α > 1 with partial quotients `as`. The vertices are v_k = (q_k, p_k), with v_{−2} = (1, 0) and
 * v_{−1} = (0, 1). The lower sail (below y = αx) runs through v_{−2}, v_0, v_2, …, the upper one through v_{−1},
 * v_1, v_3, …. The edge from v_{n−2} to v_n holds the lattice points v_{n−2} + j v_{n−1}, j = 0, …, a_n.
 */
export function kleinSails(as: readonly number[]): { lower: SailEdge[]; upper: SailEdge[]; vertices: LatticePoint[] } {
  const v: LatticePoint[] = [[1, 0], [0, 1]]
  const lower: SailEdge[] = []
  const upper: SailEdge[] = []
  as.forEach((a, n) => {
    const [x2, y2] = v[n]!
    const [x1, y1] = v[n + 1]!
    const points: LatticePoint[] = Array.from({ length: a + 1 }, (_, j) => [x2 + j * x1, y2 + j * y1] as const)
    v.push(points.at(-1)!)
    ;(n % 2 === 0 ? lower : upper).push({ n, a, points })
  })
  return { lower, upper, vertices: v }
}

/** Andrew's monotone chain: the vertices of the convex hull of integer points, counter-clockwise, no collinear points. */
export function convexHull(points: readonly LatticePoint[]): LatticePoint[] {
  const pts = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1])
  if (pts.length < 3) return pts
  const cross = (o: LatticePoint, a: LatticePoint, b: LatticePoint) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
  const half = (list: LatticePoint[]) => {
    const h: LatticePoint[] = []
    for (const p of list) {
      while (h.length >= 2 && cross(h[h.length - 2]!, h[h.length - 1]!, p) <= 0) h.pop()
      h.push(p)
    }
    h.pop()
    return h
  }
  return [...half(pts), ...half(pts.reverse())]
}

/** ‖x‖, the distance from x to the nearest integer. */
export const distToInt = (x: number): number => Math.abs(x - Math.round(x))

/** ‖qα‖ for q = 1, …, Q, flagged where it is smaller than every earlier value (a record). */
export function approximationRecords(alpha: number, Q: number): { q: number; dist: number; record: boolean }[] {
  let best = Infinity
  return Array.from({ length: Q }, (_, i) => {
    const q = i + 1
    const dist = distToInt(q * alpha)
    const record = dist < best
    if (record) best = dist
    return { q, dist, record }
  })
}

/** The first `count` terms of the eventually periodic sequence preperiod, period, period, …. */
export function periodicTerms(preperiod: readonly number[], period: readonly number[], count: number): number[] {
  const out = preperiod.slice(0, count)
  for (let k = 0; out.length < count && period.length > 0; k++) out.push(period[k % period.length]!)
  return out
}

/** The values of the figures' presets α, with their partial quotients (exact for rationals and quadratic irrationals). */
export interface CFPreset {
  label: string
  alpha: number
  as: number[]
  /** α = p/q exactly: the expansion is finite. */
  rational: boolean
}

const quad = (label: string, P: number, Q: number, d: number): CFPreset => {
  const { preperiod, period } = quadraticCF(P, Q, d)
  return { label, alpha: (P + Math.sqrt(d)) / Q, as: periodicTerms(preperiod, period, 30), rational: false }
}

export const presets = {
  sqrt2: quad('√2', 0, 1, 2),
  phi: quad('φ', 1, 2, 5),
  sqrt3: quad('√3', 0, 1, 3),
  sqrt7: quad('√7', 0, 1, 7),
  sqrt61: quad('√61', 0, 1, 61),
  e: { label: 'e', alpha: Math.E, as: realCF(Math.E), rational: false },
  pi: { label: 'π', alpha: Math.PI, as: realCF(Math.PI), rational: false },
  sevenFifths: { label: '7/5', alpha: 7 / 5, as: rationalCF(7, 5), rational: true },
} satisfies Record<string, CFPreset>

/** "[a₀; a₁, a₂, …]" with at most `max` quotients shown. */
export function formatCF(as: readonly number[], max = 8, finite = false): string {
  const shown = as.slice(0, max)
  const tail = as.length > max || !finite ? ', …' : ''
  return shown.length === 1 ? `[${shown[0]}]` : `[${shown[0]}; ${shown.slice(1).join(', ')}${tail}]`
}
