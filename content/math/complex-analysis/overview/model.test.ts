import { describe, expect, it } from 'vitest'
import { lorentzian, radius, taylorCoefficients, taylorPolynomial } from './model'

describe('Taylor series of 1/(1 + x²)', () => {
  it('at 0 is 1 − x² + x⁴ − …', () => {
    const c = taylorCoefficients(0, 6)
    const expected = [1, 0, -1, 0, 1, 0, -1]
    c.forEach((v, n) => expect(v).toBeCloseTo(expected[n]!, 14))
  })
  it('matches finite-difference derivatives at a = 0.7', () => {
    const a = 0.7
    const [c0, c1, c2] = taylorCoefficients(a, 2)
    const h = 1e-4
    expect(c0).toBeCloseTo(lorentzian(a), 14)
    expect(c1).toBeCloseTo((lorentzian(a + h) - lorentzian(a - h)) / (2 * h), 7)
    expect(c2).toBeCloseTo((lorentzian(a + h) - 2 * lorentzian(a) + lorentzian(a - h)) / (2 * h * h), 4)
  })
  it('converges inside |x − a| < √(1 + a²) and diverges outside', () => {
    for (const a of [0, 1, -1.5]) {
      const R = radius(a)
      const c = taylorCoefficients(a, 400)
      const inside = a + 0.8 * R
      expect(taylorPolynomial(c, a, inside)).toBeCloseTo(lorentzian(inside), 10)
      expect(Math.abs(taylorPolynomial(c, a, a + 1.1 * R))).toBeGreaterThan(1e6)
    }
  })
  it('has |c_n|^{−1/n} → √(1 + a²) along a subsequence (root test)', () => {
    const a = 1.3
    const c = taylorCoefficients(a, 200)
    const est = Math.max(...c.slice(180).map((v) => Math.abs(v)))
    expect(est ** (-1 / 190)).toBeCloseTo(radius(a), 1)
  })
})
