/**
 * Trapezoidal rule on circles: Cauchy integrals and Taylor/Laurent coefficients.
 *
 * On the circle w = c + r e^{iθ}, the N-point trapezoidal rule with nodes θ_j = 2πj/N is
 * spectrally accurate for integrands analytic in an annulus around the circle (the error decays
 * geometrically in N; Trefethen–Weideman 2014). For Laurent coefficients it is exactly the DFT,
 * and the error is pure aliasing: the computed c_n equals Σ_k c_{n+kN} r^{kN} (see tests).
 */
import { add, c, type C, div, fromPolar, mul, powi, scale, sub } from './complex'

/** Nodes c + r e^{2πij/N}, j = 0, …, N − 1. */
export function circleNodes(center: C, r: number, N: number): C[] {
  return Array.from({ length: N }, (_, j) => add(center, fromPolar(r, (2 * Math.PI * j) / N)))
}

/**
 * (1/2πi) ∮_{|w−c|=r} g(w) dw by the N-point trapezoidal rule.
 * With w = c + r e^{iθ}, dw = i (w − c) dθ, so the integral is the mean of g(w_j)(w_j − c).
 */
export function circleMean(g: (w: C) => C, center: C, r: number, N: number): C {
  let s = c()
  for (const w of circleNodes(center, r, N)) s = add(s, mul(g(w), sub(w, center)))
  return scale(s, 1 / N)
}

/**
 * Cauchy integral (k!/2πi) ∮_{|w−c|=r} f(w)/(w−a)^{k+1} dw. For f holomorphic on a neighbourhood of
 * the closed disc this is f^{(k)}(a) when |a − c| < r and 0 when |a − c| > r.
 */
export function cauchyIntegral(f: (w: C) => C, center: C, r: number, a: C, N: number, k = 0): C {
  let fact = 1
  for (let j = 2; j <= k; j++) fact *= j
  return scale(
    circleMean((w) => div(f(w), powi(sub(w, a), k + 1)), center, r, N),
    fact,
  )
}

/** The individual trapezoidal terms (1/N) f(w_j)(w_j − c)/(w_j − a), whose sum is cauchyIntegral(…, k = 0). */
export function cauchyTerms(f: (w: C) => C, center: C, r: number, a: C, N: number): C[] {
  return circleNodes(center, r, N).map((w) => scale(div(mul(f(w), sub(w, center)), sub(w, a)), 1 / N))
}

/**
 * Laurent coefficients c_n = (1/2πi) ∮_{|w−c|=r} f(w)(w−c)^{−n−1} dw for n = nMin, …, nMax,
 * by the N-point trapezoidal rule: c_n ≈ r^{−n} (1/N) Σ_j f(w_j) e^{−2πijn/N}.
 * For nMin = 0 and f holomorphic on the closed disc these are the Taylor coefficients at c.
 */
export function laurentCoefficients(f: (w: C) => C, center: C, r: number, nMin: number, nMax: number, N: number): C[] {
  const values = circleNodes(center, r, N).map(f)
  const out: C[] = []
  for (let n = nMin; n <= nMax; n++) {
    let s = c()
    for (let j = 0; j < N; j++) s = add(s, mul(values[j]!, fromPolar(1, (-2 * Math.PI * j * n) / N)))
    out.push(scale(s, r ** -n / N))
  }
  return out
}
