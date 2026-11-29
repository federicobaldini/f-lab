import { describe, expect, it } from 'vitest'
import { presets, taylorPolynomial } from './model'

const byId = (id: string) => presets.find((p) => p.id === id)!

describe('Taylor polynomials', () => {
  it('coefficients match difference-free checks: P_n → f inside the radius', () => {
    for (const id of ['exp', 'sin', 'log', 'runge']) {
      const p = byId(id)
      const x = 0.5
      expect(Math.abs(taylorPolynomial(p.coeff, 60, x) - p.f(x)), id).toBeLessThan(1e-12)
    }
  })
  it('the Lagrange bound really bounds the error', () => {
    for (const id of ['exp', 'sin', 'log']) {
      const p = byId(id)
      for (const n of [0, 1, 2, 5, 10, 20]) {
        for (let i = 0; i <= 50; i++) {
          const x = p.window[0] + ((p.window[1] - p.window[0]) * i) / 50
          if (id === 'log' && x >= 1) continue // the bound is stated for −1 < x < 1 in the figure's range of use
          const err = Math.abs(p.f(x) - taylorPolynomial(p.coeff, n, x))
          expect(err, `${id} n=${n} x=${x}`).toBeLessThanOrEqual(p.bound!(n, x) * (1 + 1e-9) + 1e-14)
        }
      }
    }
  })
  it('log(1+x) at x = 1: the alternating harmonic partial sums, within 1/(n+1) of log 2', () => {
    const p = byId('log')
    for (const n of [1, 10, 100, 1000]) {
      expect(Math.abs(taylorPolynomial(p.coeff, n, 1) - Math.LN2)).toBeLessThanOrEqual(1 / (n + 1))
    }
  })
  it('1/(1+x²): the Taylor polynomials diverge for |x| > 1', () => {
    const p = byId('runge')
    const err = (n: number) => Math.abs(taylorPolynomial(p.coeff, n, 1.2) - p.f(1.2))
    expect(err(40)).toBeGreaterThan(err(20))
    expect(err(80)).toBeGreaterThan(1e4)
  })
  it('e^{−1/x²} is flatter than every power at 0', () => {
    const f = byId('flat').f
    for (const k of [1, 5, 10, 20]) expect(f(0.05) / 0.05 ** k).toBeLessThan(1e-100)
  })
})
