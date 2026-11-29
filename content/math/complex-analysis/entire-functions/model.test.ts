import { describe, expect, it } from 'vitest'
import { abs, c, type C, sub } from '@/numerics/complex'
import { elementaryFactor, jensenF, jensenRHS, meanLogModulus, orderEstimate, sineProductExpr, sinePartialProduct, sinPi, wallis } from './model'

describe('Weierstrass factors and the sine product', () => {
  it('|1 − E_p(z)| ≤ |z|^{p+1} on the closed unit disc', () => {
    for (const p of [0, 1, 2, 5]) {
      for (const z of [c(0.3, 0.2), c(-0.9, 0.1), c(0, 1), c(0.6, -0.7)]) {
        expect(abs(sub(c(1), elementaryFactor(p, z)))).toBeLessThanOrEqual(abs(z) ** (p + 1) + 1e-12)
      }
    }
  })
  it('partial products converge to sin πz, with error O(|z|²/N) relative', () => {
    const z = c(1.3, 0.6)
    const rel = (N: number) => abs(sub(sinePartialProduct(z, N), sinPi(z))) / abs(sinPi(z))
    expect(rel(1000)).toBeLessThan(5e-3)
    expect(rel(1000)).toBeLessThan(rel(100) / 5)
    expect(abs(sinePartialProduct(c(3), 10))).toBeLessThan(1e-12)
  })
  it('Wallis: Π 4n²/(4n² − 1) → π/2 with error ≈ π/(8N)', () => {
    const N = 10000
    expect(Math.PI / 2 - wallis(N)).toBeGreaterThan(0)
    expect((Math.PI / 2 - wallis(N)) * 8 * N).toBeCloseTo(Math.PI, 2)
  })
  it('the expression has the right number of factors', () => {
    expect(sineProductExpr(2)).toBe('pi*z*(1 - z^2/1)*(1 - z^2/4)')
  })
})

describe('Jensen and growth', () => {
  it('Jensen: mean of log|f| on |z| = r equals log|f(0)| + Σ log(r/|a_k|)', () => {
    const zeros: C[] = [c(0.4, 0.2), c(-0.7, 0.5), c(0.1, -1.2), c(1.8, 0.3)]
    const f = jensenF(zeros, 0.7)
    for (const r of [0.6, 1, 1.5, 2.2]) expect(meanLogModulus(f, r)).toBeCloseTo(jensenRHS(f, zeros, r), 8)
  })
  it('orders: e^z → 1, cos √z → 1/2, e^{z²} → 2 (finite-r estimates)', () => {
    const r = 1e4
    expect(orderEstimate((z) => z.re, r)).toBeCloseTo(1, 6)
    // log|e^{z²}| = Re z² = r² cos 2θ
    expect(orderEstimate((z) => z.re * z.re - z.im * z.im, r)).toBeCloseTo(2, 6)
    // |cos √z| ≤ e^{|Im √z|} with equality asymptotically on the negative axis: log M(r) ≈ √r
    const logCosSqrt = (z: C) => {
      const m = Math.hypot(z.re, z.im)
      const t = Math.atan2(z.im, z.re) / 2
      const y = Math.sqrt(m) * Math.sin(t)
      return Math.abs(y) + Math.log1p(Math.exp(-2 * Math.abs(y))) - Math.LN2
    }
    expect(orderEstimate(logCosSqrt, 1e8)).toBeCloseTo(0.5, 1)
  })
})
