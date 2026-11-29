/**
 * The real function 1/(1 + x²) and its Taylor series at a real point a: the radius of convergence
 * is the distance from a to the complex poles ±i, which are invisible on the real line.
 * Pure logic, no Vue.
 */

export const lorentzian = (x: number) => 1 / (1 + x * x)

/**
 * Taylor coefficients c_0, …, c_{N} of 1/(1 + x²) at a. From the partial fractions
 * 1/(1 + z²) = (1/2i)(1/(z − i) − 1/(z + i)) and 1/(z − p) = −Σ (z − a)ⁿ/(p − a)ⁿ⁺¹,
 * c_n = −Im (i − a)^{−(n+1)}.
 */
export function taylorCoefficients(a: number, N: number): number[] {
  // (i − a)^{−1} = (−a − i)/(1 + a²); raise it to successive powers.
  const d = 1 + a * a
  const wr = -a / d
  const wi = -1 / d
  const out: number[] = []
  let pr = wr
  let pi = wi
  for (let n = 0; n <= N; n++) {
    out.push(-pi)
    ;[pr, pi] = [pr * wr - pi * wi, pr * wi + pi * wr]
  }
  return out
}

/** The Taylor polynomial Σ_{n≤N} c_n (x − a)ⁿ, evaluated by Horner's rule. */
export function taylorPolynomial(coeffs: readonly number[], a: number, x: number): number {
  let s = 0
  for (let n = coeffs.length - 1; n >= 0; n--) s = s * (x - a) + coeffs[n]!
  return s
}

/** Radius of convergence at a: the distance |a − i| = √(1 + a²) to the nearest pole. */
export const radius = (a: number) => Math.hypot(1, a)
