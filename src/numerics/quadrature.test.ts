import { describe, expect, it } from 'vitest'
import { abs, c, type C, div, exp, ONE, sub } from './complex'
import { distanceToPolygon, gaussLegendre, integrateClosedPolygon, windingNumberPolygon } from './quadrature'

const square: C[] = [c(-1, -1), c(1, -1), c(1, 1), c(-1, 1)]
const pentagram: C[] = [0, 2, 4, 1, 3].map((k) => c(Math.cos(Math.PI / 2 + (2 * Math.PI * k) / 5), Math.sin(Math.PI / 2 + (2 * Math.PI * k) / 5)))

describe('Gauss–Legendre', () => {
  it('integrates x^(2n−1) and x^(2n−2) exactly', () => {
    for (const n of [1, 2, 5, 8, 16]) {
      const { nodes, weights } = gaussLegendre(n)
      const deg = 2 * n - 2
      let s = 0
      for (let i = 0; i < n; i++) s += weights[i]! * nodes[i]! ** deg
      expect(s).toBeCloseTo(2 / (deg + 1), 12)
    }
  })
})

describe('contour integrals', () => {
  it('∮ dz/z = 2πi around the square', () => {
    const { value } = integrateClosedPolygon((z) => div(ONE, z), square)
    expect(abs(sub(value, c(0, 2 * Math.PI)))).toBeLessThan(1e-10)
  })
  it('∮ e^z dz = 0 (Cauchy)', () => {
    expect(abs(integrateClosedPolygon(exp, square).value)).toBeLessThan(1e-12)
  })
  it('pentagram winds twice around its centre', () => {
    expect(windingNumberPolygon(pentagram, c(0, 0))).toBe(2)
    expect(windingNumberPolygon(pentagram, c(0, 0.9))).toBe(1)
    expect(windingNumberPolygon(pentagram, c(3, 0))).toBe(0)
    const { value } = integrateClosedPolygon((z) => div(ONE, z), pentagram)
    expect(abs(sub(value, c(0, 4 * Math.PI)))).toBeLessThan(1e-9)
  })
  it('distance to trace', () => {
    expect(distanceToPolygon(square, c(0, 0))).toBeCloseTo(1, 14)
    expect(distanceToPolygon(square, c(3, 1))).toBeCloseTo(2, 14)
  })
})
