import { describe, expect, it } from 'vitest'
import { abs, c, conj, div, exp, format, localDerivative, log, mul, pow, sqrt, sub } from './complex'

const near = (a: { re: number; im: number }, b: { re: number; im: number }, tol = 1e-12) =>
  expect(abs(sub(a, b))).toBeLessThan(tol * (1 + abs(b)))

describe('complex arithmetic', () => {
  it('field operations', () => {
    const z = c(1.5, -2)
    const w = c(-0.3, 0.7)
    near(mul(div(z, w), w), z)
    near(mul(c(0, 1), c(0, 1)), c(-1, 0))
  })
  it('Smith division survives extreme magnitudes', () => {
    near(div(c(1e300, 1e300), c(1e300, 1e300)), c(1, 0))
  })
  it('principal branches', () => {
    near(log(c(-1, 0)), c(0, Math.PI))
    near(log(c(-1, -0)), c(0, Math.PI)) // signed zero is normalised onto the upper side
    near(sqrt(c(-4, 0)), c(0, 2))
    near(exp(c(0, Math.PI)), c(-1, 0))
    near(pow(c(0, 1), c(0, 1)), c(Math.exp(-Math.PI / 2), 0))
  })
  it('formats', () => {
    expect(format(c(1, -2), 2)).toBe('1.00 − 2.00i')
    expect(format(c(-0.0001, 0), 2)).toBe('0.00 + 0.00i')
  })
})

describe('Wirtinger derivatives', () => {
  it('z² is holomorphic with ∂f = 2z', () => {
    const z0 = c(0.4, -1.1)
    const d = localDerivative((z) => mul(z, z), z0)
    near(d.dz, mul(c(2, 0), z0), 1e-8)
    expect(abs(d.dzbar)).toBeLessThan(1e-8)
  })
  it('z̄ is anti-holomorphic: ∂f = 0, ∂̄f = 1', () => {
    const d = localDerivative(conj, c(0.3, 0.2))
    expect(abs(d.dz)).toBeLessThan(1e-8)
    near(d.dzbar, c(1, 0), 1e-8)
  })
})
