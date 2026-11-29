import { describe, expect, it } from 'vitest'
import { abs, add, c, type C, div, exp, ONE, sub } from './complex'
import { cauchyIntegral, cauchyTerms, circleMean, laurentCoefficients } from './circle'

const close = (a: C, b: C, tol: number) => expect(abs(sub(a, b))).toBeLessThan(tol)

describe('trapezoidal rule on circles', () => {
  it('(1/2πi)∮ (w − c)^n dw = [n = −1] exactly for |n| < N', () => {
    for (const n of [-3, -1, 0, 2]) {
      const v = circleMean((w) => {
        let p = ONE
        const d = sub(w, c(0.3, -0.2))
        for (let k = 0; k < Math.abs(n); k++) p = n > 0 ? { re: p.re * d.re - p.im * d.im, im: p.re * d.im + p.im * d.re } : div(p, d)
        return p
      }, c(0.3, -0.2), 1.7, 16)
      close(v, n === -1 ? ONE : c(), 1e-14)
    }
  })
  it('Cauchy integral formula: f(a) inside, 0 outside, derivatives', () => {
    const a = c(0.4, 0.3)
    close(cauchyIntegral(exp, c(), 1, a, 64), exp(a), 1e-14)
    close(cauchyIntegral(exp, c(), 1, a, 64, 3), exp(a), 1e-12)
    // a outside: the pole of the integrand at a limits the rate to about |a|^{−N} ≈ 3·10⁻¹².
    close(cauchyIntegral(exp, c(), 1, c(1.5, 0.2), 64), c(), 1e-10)
    const terms = cauchyTerms(exp, c(), 1, a, 64)
    close(terms.reduce(add, c()), exp(a), 1e-14)
  })
  it('geometric convergence in N for a pole at distance d: error ≈ (r/|p − c|)^N', () => {
    const p = c(2, 0)
    const f = (w: C) => div(ONE, sub(w, p))
    const a = c(0)
    const errs = [8, 16, 32].map((N) => abs(sub(cauchyIntegral(f, c(), 1, a, N), f(a))))
    expect(errs[1]! / errs[0]!).toBeCloseTo(2 ** -8, 3)
    expect(errs[2]!).toBeLessThan(1e-9)
  })
  it('Taylor coefficients of e^z and the aliasing identity ĉ_n = Σ_k c_{n+kN} r^{kN}', () => {
    const fact = (n: number): number => (n <= 1 ? 1 : n * fact(n - 1))
    const cs = laurentCoefficients(exp, c(), 1, 0, 10, 32)
    cs.forEach((v, n) => close(v, c(1 / fact(n)), 1e-15))
    // 1/(1 − z) has c_n = 1; with N = 4 on r = 0.5: ĉ_0 = Σ_k 0.5^{4k} = 1/(1 − 1/16).
    const g = (w: C) => div(ONE, sub(ONE, w))
    const [c0] = laurentCoefficients(g, c(), 0.5, 0, 0, 4)
    expect(c0!.re).toBeCloseTo(16 / 15, 14)
  })
  it('Laurent coefficients of 1/(z(z − 2)) on |z| = 1: c_{−1} = −1/2, c_n = −2^{−n−2} for n ≥ 0', () => {
    const f = (w: C) => div(ONE, { re: w.re * (w.re - 2) - w.im * w.im, im: w.im * (w.re - 2) + w.re * w.im })
    const cs = laurentCoefficients(f, c(), 1, -3, 4, 128)
    close(cs[0]!, c(), 1e-14)
    close(cs[1]!, c(), 1e-14)
    close(cs[2]!, c(-0.5), 1e-14)
    for (let n = 0; n <= 4; n++) close(cs[n + 3]!, c(-(2 ** (-n - 2))), 1e-14)
  })
})
