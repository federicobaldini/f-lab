import { describe, expect, it } from 'vitest'
import { circleMean } from '@/numerics/circle'
import { abs, c, type C, div, localDerivative } from '@/numerics/complex'
import { compress, countInside, type Divisor, imageCurve, polyEval, polyRoots, rational, roucheTest, rouchePresets, unwrappedArg, windingAroundZero } from './model'

const ds: Divisor[] = [
  { a: c(0.3, 0.2), order: 2 },
  { a: c(-0.5, -0.4), order: 1 },
  { a: c(1.4, 0.1), order: 1 },
  { a: c(-0.2, 0.6), order: -1 },
  { a: c(0.9, -1.3), order: -2 },
]

describe('argument principle', () => {
  it('winding number of f(γ) = zeros − poles inside, for several circles', () => {
    const f = rational(ds)
    for (const [center, r] of [[c(), 1], [c(), 2], [c(0.5, 0), 0.5], [c(0.6, -0.8), 1.2]] as [C, number][]) {
      expect(windingAroundZero(imageCurve(f, center, r, 2000))).toBe(countInside(ds, center, r))
    }
  })
  it('(1/2πi)∮ f′/f equals the same count (trapezoidal rule)', () => {
    const f = rational(ds)
    const fp = (z: C) => localDerivative(f, z).dz
    const v = circleMean((z) => div(fp(z), f(z)), c(), 1, 512)
    expect(v.re).toBeCloseTo(countInside(ds, c(), 1), 5)
    expect(Math.abs(v.im)).toBeLessThan(1e-5)
  })
  it('unwrapped argument increases by 2π × count', () => {
    const curve = imageCurve(rational(ds), c(), 1, 2000)
    const t = unwrappedArg(curve)
    expect((t[t.length - 1]! - t[0]!) / (2 * Math.PI)).toBeCloseTo(countInside(ds, c(), 1), 10)
  })
  it('radial compression preserves the argument', () => {
    const w = c(-30, 40)
    const v = compress(w)
    expect(Math.atan2(v.im, v.re)).toBeCloseTo(Math.atan2(w.im, w.re), 14)
    expect(abs(v)).toBeCloseTo(Math.log1p(50), 14)
  })
})

describe('Rouché and Durand–Kerner', () => {
  it('roots are roots', () => {
    for (const p of rouchePresets) {
      const roots = polyRoots(p.coeffs)
      expect(roots).toHaveLength(p.coeffs.length - 1)
      for (const z of roots) expect(abs(polyEval(p.coeffs, z))).toBeLessThan(1e-10)
    }
  })
  it('certified counts agree with the roots: z⁵+3z+1 (1 in |z|<1, 5 in |z|<2); z⁴+6z+3 (1, 4); z⁷−5z³+z−1 (3, 7)', () => {
    const expected: Record<string, [number, number, number, number]> = { p5: [1, 1, 2, 5], p4: [1, 1, 2, 4], p7: [3, 3, 2, 7] }
    for (const p of rouchePresets) {
      const [k1, n1, , n2] = expected[p.id]!
      const t1 = roucheTest(p.coeffs, 1, k1)
      const t2 = roucheTest(p.coeffs, 2, p.coeffs.length - 1)
      expect(t1.holds && t1.triangleSafe).toBe(true)
      expect(t2.holds && t2.triangleSafe).toBe(true)
      const roots = polyRoots(p.coeffs)
      expect(roots.filter((z) => abs(z) < 1).length).toBe(n1)
      expect(roots.filter((z) => abs(z) < 2).length).toBe(n2)
    }
  })
  it('a failing test is reported: z⁵+3z+1 on |z| = 1.3 with neither term dominant', () => {
    const p = rouchePresets[0]!
    expect(roucheTest(p.coeffs, 1.3, 1).holds).toBe(false)
    expect(roucheTest(p.coeffs, 1.3, 5).holds).toBe(false)
  })
})
