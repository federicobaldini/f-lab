/**
 * Techniques of integration: real partial fractions of a rational function with a factored denominator,
 * the closed-form primitive they give, and the Wallis integrals ∫₀^{π/2} sinⁿ x dx.
 * Pure logic, no Vue.
 */
import { polyDivMod, polyEval, polyIntegral, polyMul, polyPow, polyTrim } from '@/numerics/polynomial'

/** The factor (x − a)^m. */
export interface LinearFactor {
  a: number
  m: number
}

/** The factor ((x + p)² + d²)^m with d > 0: an irreducible quadratic x² + 2px + p² + d², to the power m. */
export interface QuadraticFactor {
  p: number
  d: number
  m: number
}

/** P / Q with Q monic, given by its real factorisation. */
export interface Rational {
  P: number[]
  linear: LinearFactor[]
  quadratic: QuadraticFactor[]
}

/** Coefficients of x² + 2px + p² + d². */
export const quadratic = (p: number, d: number): number[] => [p * p + d * d, 2 * p, 1]

export function denominator(r: Rational): number[] {
  let Q = [1]
  for (const { a, m } of r.linear) Q = polyMul(Q, polyPow([-a, 1], m))
  for (const { p, d, m } of r.quadratic) Q = polyMul(Q, polyPow(quadratic(p, d), m))
  return Q
}

export const evaluate = (r: Rational, x: number): number => polyEval(r.P, x) / polyEval(denominator(r), x)

/**
 * P/Q = poly + Σ A/(x − a)^k + Σ (Bx + C)/((x + p)² + d²)^k, with k = 1, …, m for each factor.
 */
export interface Decomposition {
  poly: number[]
  linear: { a: number; k: number; A: number }[]
  quadratic: { p: number; d: number; k: number; B: number; C: number }[]
}

/** Solve M·u = b (n × n, row-major) by Gaussian elimination with partial pivoting. */
export function solveLinear(M: number[][], b: number[]): number[] {
  const n = b.length
  const A = M.map((row, i) => [...row, b[i]!])
  for (let col = 0; col < n; col++) {
    let piv = col
    for (let r = col + 1; r < n; r++) if (Math.abs(A[r]![col]!) > Math.abs(A[piv]![col]!)) piv = r
    if (A[piv]![col] === 0) throw new RangeError('singular system')
    ;[A[col], A[piv]] = [A[piv]!, A[col]!]
    for (let r = col + 1; r < n; r++) {
      const f = A[r]![col]! / A[col]![col]!
      for (let c = col; c <= n; c++) A[r]![c]! -= f * A[col]![c]!
    }
  }
  const u = new Array<number>(n).fill(0)
  for (let r = n - 1; r >= 0; r--) {
    let s = A[r]![n]!
    for (let c = r + 1; c < n; c++) s -= A[r]![c]! * u[c]!
    u[r] = s / A[r]![r]!
  }
  return u
}

/**
 * Real partial fractions. Divide P by Q, then write the remainder R as a combination of the
 * polynomials Q/(x − a)^k, Q/q^k and x·Q/q^k (deg Q of them, all of degree < deg Q) and solve for the
 * coefficients. Existence and uniqueness of the solution is the partial fraction theorem.
 */
export function partialFractions(r: Rational): Decomposition {
  const Q = denominator(r)
  const n = Q.length - 1
  const { q: poly, r: R } = polyDivMod(r.P, Q)
  const columns: number[][] = []
  const slots: ({ kind: 'linear'; a: number; k: number } | { kind: 'B' | 'C'; p: number; d: number; k: number })[] = []
  for (const { a, m } of r.linear) {
    for (let k = 1; k <= m; k++) {
      columns.push(polyDivMod(Q, polyPow([-a, 1], k)).q)
      slots.push({ kind: 'linear', a, k })
    }
  }
  for (const { p, d, m } of r.quadratic) {
    for (let k = 1; k <= m; k++) {
      const base = polyDivMod(Q, polyPow(quadratic(p, d), k)).q
      columns.push(polyMul([0, 1], base))
      slots.push({ kind: 'B', p, d, k })
      columns.push(base)
      slots.push({ kind: 'C', p, d, k })
    }
  }
  const M = Array.from({ length: n }, (_, row) => columns.map((col) => col[row] ?? 0))
  const u = solveLinear(M, Array.from({ length: n }, (_, row) => R[row] ?? 0))
  const out: Decomposition = { poly: polyTrim(poly), linear: [], quadratic: [] }
  slots.forEach((s, i) => {
    if (s.kind === 'linear') out.linear.push({ a: s.a, k: s.k, A: u[i]! })
    else if (s.kind === 'B') out.quadratic.push({ p: s.p, d: s.d, k: s.k, B: u[i]!, C: u[i + 1]! })
  })
  return out
}

export function evaluateDecomposition(D: Decomposition, x: number): number {
  let s = polyEval(D.poly, x)
  for (const { a, k, A } of D.linear) s += A / (x - a) ** k
  for (const { p, d, k, B, C } of D.quadratic) s += (B * x + C) / ((x + p) ** 2 + d * d) ** k
  return s
}

/** J_k(u) = ∫₀ᵘ dt/(1 + t²)^k, by J₁ = arctan and J_{k+1} = u/(2k(1 + u²)^k) + (2k − 1)/(2k)·J_k. */
export function J(k: number, u: number): number {
  let j = Math.atan(u)
  for (let i = 1; i < k; i++) j = u / (2 * i * (1 + u * u) ** i) + ((2 * i - 1) / (2 * i)) * j
  return j
}

/** A primitive of the decomposed function on each interval free of real poles (log|x − a| etc.). */
export function primitive(D: Decomposition, x: number): number {
  let s = polyEval(polyIntegral(D.poly), x)
  for (const { a, k, A } of D.linear) s += k === 1 ? A * Math.log(Math.abs(x - a)) : -A / ((k - 1) * (x - a) ** (k - 1))
  for (const { p, d, k, B, C } of D.quadratic) {
    const q = (x + p) ** 2 + d * d
    // Bx + C = B(x + p) + (C − Bp).
    s += k === 1 ? (B / 2) * Math.log(q) : -B / (2 * (k - 1) * q ** (k - 1))
    s += (C - B * p) * d ** (1 - 2 * k) * J(k, (x + p) / d)
  }
  return s
}

/** The real poles of r, in increasing order. */
export const poles = (r: Rational): number[] => r.linear.map((f) => f.a).sort((u, v) => u - v)

/** Whether the closed interval between a and b contains a pole. */
export const crossesPole = (r: Rational, a: number, b: number): boolean => poles(r).some((p) => p >= Math.min(a, b) && p <= Math.max(a, b))

// ── TeX ─────────────────────────────────────────────────────────────────────

const near = (x: number, y: number) => Math.abs(x - y) < 1e-9

/** A short TeX form of a real coefficient: small fractions, √2 and √3 multiples, else 4 decimals. */
export function texNumber(x: number): string {
  if (near(x, Math.round(x))) return String(Math.round(x))
  const sign = x < 0 ? '-' : ''
  const ax = Math.abs(x)
  for (const [root, tex] of [[1, ''], [Math.SQRT2, '\\sqrt2'], [Math.sqrt(3), '\\sqrt3']] as const) {
    for (let den = 1; den <= 12; den++) {
      const num = (ax * den) / root
      if (near(num, Math.round(num)) && Math.round(num) > 0) {
        const n = Math.round(num)
        const top = tex ? (n === 1 ? tex : `${n}${tex}`) : String(n)
        return den === 1 ? `${sign}${top}` : `${sign}\\tfrac{${top}}{${den}}`
      }
    }
  }
  return x.toFixed(4).replace(/0+$/, '')
}

const plus = (t: string) => (t.startsWith('-') ? t : `+${t}`)

function texLinear(a: number): string {
  return near(a, 0) ? 'x' : `x${plus(texNumber(-a))}`
}

function texQuadratic(p: number, d: number): string {
  const c = polyTrim(quadratic(p, d))
  let s = 'x^2'
  if (!near(c[1]!, 0)) s += near(Math.abs(c[1]!), 1) ? (c[1]! > 0 ? '+x' : '-x') : `${plus(texNumber(c[1]!))}x`
  if (!near(c[0]!, 0)) s += plus(texNumber(c[0]!))
  return s
}

const pow = (base: string, k: number, paren: boolean) => (k === 1 ? base : paren ? `(${base})^{${k}}` : `${base}^{${k}}`)

/** The decomposition as a TeX sum of terms. */
export function texDecomposition(D: Decomposition): string {
  const terms: string[] = []
  const poly = D.poly
  for (let k = poly.length - 1; k >= 0; k--) {
    if (near(poly[k]!, 0)) continue
    const c = texNumber(poly[k]!)
    const coeff = k > 0 && near(Math.abs(poly[k]!), 1) ? (poly[k]! < 0 ? '-' : '') : c
    terms.push(k === 0 ? c : `${coeff}${k === 1 ? 'x' : `x^{${k}}`}`)
  }
  for (const { a, k, A } of D.linear) {
    if (near(A, 0)) continue
    const lin = texLinear(a)
    const den = pow(lin, k, lin !== 'x')
    terms.push(`${A < 0 ? '-' : ''}\\frac{${texNumber(Math.abs(A))}}{${den}}`)
  }
  for (const { p, d, k, B, C } of D.quadratic) {
    if (near(B, 0) && near(C, 0)) continue
    let num = ''
    if (!near(B, 0)) num = near(Math.abs(B), 1) ? (B < 0 ? '-x' : 'x') : `${texNumber(B)}x`
    if (!near(C, 0)) num += num ? plus(texNumber(C)) : texNumber(C)
    terms.push(`\\frac{${num}}{${pow(texQuadratic(p, d), k, true)}}`)
  }
  if (!terms.length) return '0'
  return terms.map((t, i) => (i === 0 || t.startsWith('-') ? t : `+${t}`)).join('')
}

// ── Wallis ──────────────────────────────────────────────────────────────────

/** I_n = ∫₀^{π/2} sinⁿ x dx from I₀ = π/2, I₁ = 1 and I_n = (n − 1)/n · I_{n−2}. */
export function wallisIntegral(n: number): number {
  let I = n % 2 === 0 ? Math.PI / 2 : 1
  for (let k = n % 2 === 0 ? 2 : 3; k <= n; k += 2) I *= (k - 1) / k
  return I
}

/** W_n = Π_{k≤n} (2k)²/((2k − 1)(2k + 1)), the partial Wallis product. */
export function wallisProduct(n: number): number {
  let w = 1
  for (let k = 1; k <= n; k++) w *= (4 * k * k) / (4 * k * k - 1)
  return w
}

// ── Presets for the figure ──────────────────────────────────────────────────

export interface RationalPreset {
  id: string
  /** TeX of P/Q as usually written. */
  tex: string
  r: Rational
  /** Plot window and default integration interval [a, b]. */
  window: [number, number]
  view: [number, number]
  interval: [number, number]
}

const S2 = Math.SQRT1_2
export const rationalPresets: RationalPreset[] = [
  { id: 'simple', tex: '\\frac{1}{x^2-1}', r: { P: [1], linear: [{ a: -1, m: 1 }, { a: 1, m: 1 }], quadratic: [] }, window: [-3, 3], view: [-3, 3], interval: [1.5, 2.8] },
  { id: 'double', tex: '\\frac{x+2}{x(x-1)^2}', r: { P: [2, 1], linear: [{ a: 0, m: 1 }, { a: 1, m: 2 }], quadratic: [] }, window: [-3, 3], view: [-4, 4], interval: [1.4, 2.8] },
  { id: 'cubic', tex: '\\frac{1}{x^3+1}', r: { P: [1], linear: [{ a: -1, m: 1 }], quadratic: [{ p: -0.5, d: Math.sqrt(3) / 2, m: 1 }] }, window: [-3, 3], view: [-3, 3], interval: [0, 2.5] },
  { id: 'square', tex: '\\frac{1}{(x^2+1)^2}', r: { P: [1], linear: [], quadratic: [{ p: 0, d: 1, m: 2 }] }, window: [-3, 3], view: [-1.5, 1.5], interval: [-2, 2] },
  { id: 'quartic', tex: '\\frac{1}{x^4+1}', r: { P: [1], linear: [], quadratic: [{ p: S2, d: S2, m: 1 }, { p: -S2, d: S2, m: 1 }] }, window: [-3, 3], view: [-1.5, 1.5], interval: [-2.5, 2.5] },
  { id: 'improper', tex: '\\frac{x^4}{x^2+1}', r: { P: [0, 0, 0, 0, 1], linear: [], quadratic: [{ p: 0, d: 1, m: 1 }] }, window: [-3, 3], view: [-4, 6], interval: [-1, 2] },
  { id: 'pole', tex: '\\frac{1}{x^2}', r: { P: [1], linear: [{ a: 0, m: 2 }], quadratic: [] }, window: [-3, 3], view: [-4, 4], interval: [-1, 1] },
]
