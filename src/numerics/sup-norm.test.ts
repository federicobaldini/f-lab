import { describe, expect, it } from 'vitest'
import { integrateReal } from './quadrature'
import { supDistance, supNorm } from './sup-norm'

describe('sup norm', () => {
  it('finds interior maxima to high accuracy', () => {
    // max of x(1 − x) is 1/4 at 1/2; max of x e^{−x} on [0, 5] is 1/e at 1
    expect(supNorm((x) => x * (1 - x), 0, 1).value).toBeCloseTo(0.25, 12)
    const r = supNorm((x) => x * Math.exp(-x), 0, 5)
    expect(r.value).toBeCloseTo(1 / Math.E, 12)
    expect(r.at).toBeCloseTo(1, 5)
  })
  it('distance between functions; endpoint maxima', () => {
    expect(supDistance((x) => x, (x) => x * x, 0, 1).value).toBeCloseTo(0.25, 12)
    expect(supNorm((x) => x ** 7, 0, 0.9).value).toBeCloseTo(0.9 ** 7, 12)
  })
})

describe('real Gauss–Legendre integration', () => {
  it('integrates smooth functions to machine precision', () => {
    expect(integrateReal(Math.sin, 0, Math.PI)).toBeCloseTo(2, 13)
    expect(integrateReal((x) => Math.exp(-x * x), -6, 6, { panels: 64 })).toBeCloseTo(Math.sqrt(Math.PI), 12)
    expect(integrateReal((x) => x ** 19, 0, 1, { panels: 1 })).toBeCloseTo(1 / 20, 14)
  })
})
