import { describe, expect, it } from 'vitest'
import { abs, c, exp, div, ONE, sub } from '@/numerics/complex'
import { laurentCoefficients } from '@/numerics/circle'
import { annulusIndex, preimagesOfExpInv, presetById, presets } from './model'

describe('Laurent coefficients', () => {
  it('trapezoidal coefficients on |z| = ρ match the exact ones, in every annulus', () => {
    for (const p of presets) {
      const radii = p.id === 'two-poles' ? [0.5, 1.5, 3] : [0.3, 0.6, 1.5]
      for (const rho of radii) {
        const num = laurentCoefficients(p.f, c(), rho, -8, 8, 256)
        num.forEach((v, j) => {
          const n = j - 8
          expect(abs(sub(v, c(p.coeff(n, rho))))).toBeLessThan(1e-12 * Math.max(1, rho ** -n))
        })
      }
    }
  })
  it('two poles: three annuli', () => {
    const p = presetById('two-poles')
    expect([0.5, 1.5, 3].map((r) => annulusIndex(p, r))).toEqual([0, 1, 2])
  })
  it('the expansion on 1 < |z| < 2 sums to f', () => {
    const p = presetById('two-poles')
    const z = c(1.2, 0.9)
    let s = c()
    for (let n = -200; n <= 200; n++) {
      const zn = n >= 0 ? exp(c(n * Math.log(abs(z)), n * Math.atan2(z.im, z.re))) : div(ONE, exp(c(-n * Math.log(abs(z)), -n * Math.atan2(z.im, z.re))))
      s = { re: s.re + p.coeff(n, 1.5) * zn.re, im: s.im + p.coeff(n, 1.5) * zn.im }
    }
    expect(abs(sub(s, p.f(z)))).toBeLessThan(1e-12)
  })
})

describe('Casorati–Weierstrass for e^{1/z}', () => {
  it('every preimage solves e^{1/z} = w, and they accumulate at 0', () => {
    const w = c(-2, 0.7)
    const zs = preimagesOfExpInv(w, 50)
    for (const z of zs) expect(abs(sub(exp(div(ONE, z)), w))).toBeLessThan(1e-9)
    expect(abs(zs[zs.length - 1]!)).toBeLessThan(1 / (2 * Math.PI * 49))
  })
})
