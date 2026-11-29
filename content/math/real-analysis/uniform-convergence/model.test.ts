import { describe, expect, it } from 'vitest'
import { integrateReal } from '@/numerics/quadrature'
import { supDistance } from '@/numerics/sup-norm'
import { presets } from './model'

describe('uniform-convergence presets', () => {
  it('numerical sup-distance matches the exact one (continuous limits)', () => {
    for (const p of presets.filter((q) => q.id !== 'power01')) {
      for (const n of [1, 3, 10, 40]) {
        const num = supDistance((x) => p.fn(n, x), p.limit, p.domain[0], p.domain[1], 4000).value
        expect(Math.abs(num - p.supExact(n)), `${p.id} n=${n}`).toBeLessThan(1e-9 * (1 + p.supExact(n)))
      }
    }
  })
  it('x^n on [0, 1): the sup 1 is approached but not attained', () => {
    const p = presets.find((q) => q.id === 'power01')!
    for (const n of [5, 50, 500]) {
      const x = 1 - 1e-9
      expect(p.fn(n, x) - p.limit(x)).toBeGreaterThan(0.99)
      expect(p.fn(n, x)).toBeLessThan(1)
    }
  })
  it('exact integrals are right, and the bump does not commute with ∫', () => {
    for (const p of presets.filter((q) => q.integral)) {
      for (const n of [1, 4, 25]) {
        const num = integrateReal((x) => p.fn(n, x), p.domain[0], p.domain[1], { panels: 400 })
        expect(Math.abs(num - p.integral!(n)), `${p.id} n=${n}`).toBeLessThan(1e-9)
      }
    }
    const bump = presets.find((q) => q.id === 'bump')!
    expect(bump.integral!(1000)).toBeCloseTo(0.5, 12)
    expect(bump.limitIntegral).toBe(0)
  })
})
