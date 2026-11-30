/**
 * Real polynomials, stored as coefficient arrays in increasing degree: [c0, c1, …, cn] is Σ c_k x^k.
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
