import { describe, expect, it } from 'vitest'
import { abs, c, sub } from '@/numerics/complex'
import { integrateClosedPolygon, windingNumberPolygon } from '@/numerics/quadrature'
import { figureEight, makeIntegrand, predictedIntegral, type Singularity, starPolygon } from './model'

const sings: Singularity[] = [
  { a: c(0.2, 0.1), coeff: c(1, 0), order: 1 },
  { a: c(1.6, 0), coeff: c(0, 1), order: 1 },
  { a: c(-0.3, -0.4), coeff: c(2, -1), order: 2 },
]

describe('Cauchy lab model', () => {
  it('numerical integral matches the exact prediction (pentagram, winding 2 at the centre)', () => {
    const poly = starPolygon(5, 2, 2.3)
    expect(windingNumberPolygon(poly, sings[0]!.a)).toBe(2)
    const f = makeIntegrand('exp', sings)
    const { value } = integrateClosedPolygon(f, poly, { subdivisions: 96, order: 10 })
    expect(abs(sub(value, predictedIntegral(poly, sings)))).toBeLessThan(1e-7)
  })
  it('figure eight: opposite winding numbers on the two lobes', () => {
    const fig = figureEight()
    const left = windingNumberPolygon(fig, c(-1.6, 0))
    const right = windingNumberPolygon(fig, c(1.6, 0))
    expect(left * right).toBe(-1)
  })
})
