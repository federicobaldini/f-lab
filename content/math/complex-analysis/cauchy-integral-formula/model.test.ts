import { describe, expect, it } from 'vitest'
import { abs, c, type C, sub } from '@/numerics/complex'
import { laurentCoefficients } from '@/numerics/circle'
import { chain, derivativeAt, errorCurve, exactIntegral, type LabSetup, rootEstimate, sumTerms, trapezoidTerms, twoPoles, twoPoleTaylor } from './model'

const close = (a: C, b: C, tol: number) => expect(abs(sub(a, b))).toBeLessThan(tol)
const base: LabSetup = { fn: 'exp', p: c(1.6, 0.9), r: 1.2, a: c(0.35, 0.4), k: 0 }

describe('Cauchy integral formula lab', () => {
  it('trapezoid sum equals f^{(k)}(a) inside, for every preset and k ≤ 3', () => {
    for (const fn of ['exp', 'cos', 'pole'] as const) {
      for (let k = 0; k <= 3; k++) {
        const s = { ...base, fn, k }
        close(sumTerms(trapezoidTerms(s, 96).terms), derivativeAt(s), 1e-10 * Math.max(1, abs(derivativeAt(s))))
        expect(exactIntegral(s)).toEqual(derivativeAt(s))
      }
    }
  })
  it('a outside the circle: the integral is 0', () => {
    const s = { ...base, a: c(1.8, -0.3) }
    expect(abs(exactIntegral(s))).toBe(0)
    expect(abs(sumTerms(trapezoidTerms(s, 128).terms))).toBeLessThan(1e-12)
  })
  it('pole p and a both inside: the integral of 1/((w − p)(w − a)) is 0, not f(a)', () => {
    const s: LabSetup = { ...base, fn: 'pole', p: c(-0.5, -0.3) }
    for (let k = 0; k <= 2; k++) {
      expect(abs(exactIntegral({ ...s, k }))).toBeLessThan(1e-14)
      expect(abs(sumTerms(trapezoidTerms({ ...s, k }, 128).terms))).toBeLessThan(1e-9)
    }
  })
  it('pole inside, a outside: the integral is −f^{(k)}(a)', () => {
    const s: LabSetup = { ...base, fn: 'pole', p: c(0.2, 0.1), a: c(1.7, 0.4), k: 1 }
    close(exactIntegral(s), sub(c(), derivativeAt(s)), 1e-14)
    close(sumTerms(trapezoidTerms(s, 160).terms), exactIntegral(s), 1e-9)
  })
  it('chain ends at the trapezoid sum; error decays geometrically in N', () => {
    const { terms } = trapezoidTerms(base, 20)
    close(chain(terms)[20]!, sumTerms(terms), 1e-15)
    const err = errorCurve(base, 40)
    // a at |a| = 0.53 inside |w| = 1.2: error ~ (|a|/r)^N.
    expect(err[36]![1]).toBeLessThan(1e-11)
    expect(err[36]![1]).toBeLessThan(err[6]![1] * 1e-8)
  })
})

describe('Taylor coefficients of 1/((z − p₁)(z − p₂))', () => {
  const p1 = c(1.2, 0.8)
  const p2 = c(-1.5, -0.4)
  const a = c(0.1, 0.2)
  it('trapezoidal coefficients on |z − a| = d/2 match partial fractions', () => {
    const d = Math.min(abs(sub(p1, a)), abs(sub(p2, a)))
    const num = laurentCoefficients(twoPoles(p1, p2), a, d / 2, 0, 30, 128)
    const ex = twoPoleTaylor(p1, p2, a, 31)
    num.forEach((v, n) => expect(abs(sub(v, ex[n]!)) / abs(ex[n]!)).toBeLessThan(1e-6))
  })
  it('|c_n|^{−1/n} tends to the distance to the nearest pole', () => {
    const d = Math.min(abs(sub(p1, a)), abs(sub(p2, a)))
    const ex = twoPoleTaylor(p1, p2, a, 201)
    expect(Math.abs(rootEstimate(ex[200]!, 200) / d - 1)).toBeLessThan(0.01)
  })
})
