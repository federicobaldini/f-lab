import { describe, expect, it } from 'vitest'
import { abs, add, c, powi, sub } from '@/numerics/complex'
import { chordal, nthRoots, toSphere } from './model'

describe('n-th roots', () => {
  it('each root raised to n gives w, and the roots are distinct', () => {
    const w = c(-3, 4)
    for (const n of [1, 2, 3, 7]) {
      const roots = nthRoots(w, n)
      expect(roots).toHaveLength(n)
      for (const z of roots) expect(abs(sub(powi(z, n), w))).toBeLessThan(1e-12)
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) expect(abs(sub(roots[i]!, roots[j]!))).toBeGreaterThan(1e-6)
    }
  })
  it('roots of unity sum to zero for n ≥ 2', () => {
    for (const n of [2, 3, 5, 12]) {
      const s = nthRoots(c(1, 0), n).reduce(add, c())
      expect(abs(s)).toBeLessThan(1e-12)
    }
  })
})

describe('Riemann sphere', () => {
  it('projects onto the unit sphere; unit circle ↦ equator; 0 ↦ south pole', () => {
    const [x, y, z] = toSphere(c(0.3, -2))
    expect(x * x + y * y + z * z).toBeCloseTo(1, 14)
    expect(toSphere(c(Math.SQRT1_2, Math.SQRT1_2))[2]).toBeCloseTo(0, 14)
    expect(toSphere(c(0, 0))).toEqual([0, 0, -1])
  })
  it('chordal distance equals the Euclidean distance between images', () => {
    const z = c(1, 2)
    const w = c(-0.5, 0.25)
    const [a, b] = [toSphere(z), toSphere(w)]
    expect(chordal(z, w)).toBeCloseTo(Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), 14)
  })
})
