/**
 * Real polynomials (evaluation and arithmetic), stored as coefficient arrays in increasing degree: [c0, c1, …, cn] is Σ c_k x^k.
 * Pure logic, no Vue.
 */

/** Σ_{k≤n} coeff(k) x^k by Horner's rule; the coefficients are given by a function of k. */
export function horner(coeff: (k: number) => number, n: number, x: number): number {
  let s = 0
  for (let k = n; k >= 0; k--) s = s * x + coeff(k)
  return s
}

/** Σ coeffs[k] x^k by Horner's rule. */
export const polyEval = (coeffs: readonly number[], x: number): number => horner((k) => coeffs[k]!, coeffs.length - 1, x)

/** Drop trailing (highest-degree) zero coefficients; the zero polynomial is []. */
export function polyTrim(p: readonly number[]): number[] {
  let n = p.length
  while (n > 0 && p[n - 1] === 0) n--
  return p.slice(0, n)
}

/** Degree of p; the zero polynomial has degree −∞. */
export function polyDegree(p: readonly number[]): number {
  const n = polyTrim(p).length
  return n ? n - 1 : -Infinity
}

export function polyAdd(p: readonly number[], q: readonly number[]): number[] {
  return polyTrim(Array.from({ length: Math.max(p.length, q.length) }, (_, k) => (p[k] ?? 0) + (q[k] ?? 0)))
}

export const polyScale = (p: readonly number[], s: number): number[] => polyTrim(p.map((c) => c * s))

export function polyMul(p: readonly number[], q: readonly number[]): number[] {
  if (!p.length || !q.length) return []
  const out = new Array<number>(p.length + q.length - 1).fill(0)
  for (let i = 0; i < p.length; i++) for (let j = 0; j < q.length; j++) out[i + j]! += p[i]! * q[j]!
  return polyTrim(out)
}

export function polyPow(p: readonly number[], n: number): number[] {
  let out = [1]
  for (let k = 0; k < n; k++) out = polyMul(out, p)
  return out
}

/** Long division p = q·d + r with deg r < deg d. Throws on d = 0. */
export function polyDivMod(p: readonly number[], d: readonly number[]): { q: number[]; r: number[] } {
  const dd = polyTrim(d)
  if (!dd.length) throw new RangeError('division by the zero polynomial')
  const r = polyTrim(p).slice()
  const m = dd.length - 1
  const lead = dd[m]!
  if (r.length - 1 < m) return { q: [], r }
  const q = new Array<number>(r.length - m).fill(0)
  for (let k = r.length - 1; k >= m; k--) {
    const c = r[k]! / lead
    q[k - m] = c
    for (let j = 0; j <= m; j++) r[k - m + j]! -= c * dd[j]!
  }
  return { q: polyTrim(q), r: polyTrim(r.slice(0, m)) }
}

export const polyDerivative = (p: readonly number[]): number[] => polyTrim(p.slice(1).map((c, k) => c * (k + 1)))

/** The primitive with constant term 0. */
export const polyIntegral = (p: readonly number[]): number[] => polyTrim([0, ...p.map((c, k) => c / (k + 1))])
