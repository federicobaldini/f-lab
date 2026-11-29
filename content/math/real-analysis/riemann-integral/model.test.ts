import { describe, expect, it } from 'vitest'
import { integrateReal } from '@/numerics/quadrature'
import { darbouxSums, meetsCantor, presets, smallestDenominator } from './model'

const byId = (id: string) => presets.find((p) => p.id === id)!

describe('exact interval helpers', () => {
  it('smallest denominator in [k/n, (k+1)/n]', () => {
    expect(smallestDenominator(0, 10)).toBe(1) // contains 0
    expect(smallestDenominator(3, 10)).toBe(3) // [0.3, 0.4] ∋ 1/3
    expect(smallestDenominator(4, 10)).toBe(2) // [0.4, 0.5] ∋ 1/2
    expect(smallestDenominator(6, 10)).toBe(3) // [0.6, 0.7] ∋ 2/3
    expect(smallestDenominator(1, 10)).toBe(5) // [0.1, 0.2] ∋ 1/5 as its right endpoint
    expect(smallestDenominator(1, 11)).toBe(6) // [1/11, 2/11] ≈ [0.091, 0.182] ∋ 1/6, and no fraction with q ≤ 5
  })
  it('Cantor set meets exactly 2^d of the 3^d triadic intervals… plus shared endpoints', () => {
    expect(meetsCantor(1, 3)).toBe(true) // [1/3, 2/3] contains its endpoints, which are in C
    expect(meetsCantor(4, 9)).toBe(false) // [4/9, 5/9] lies inside the removed middle third
    expect(meetsCantor(1, 4)).toBe(true) // [1/4, 1/2] ∋ 1/4 ∈ C
    expect(meetsCantor(2, 5)).toBe(false) // [0.4, 0.6] ⊂ (1/3, 2/3)
  })
})

describe('Darboux sums', () => {
  it('L ≤ ∫ ≤ U, and refinement squeezes them (n → 2n)', () => {
    for (const p of presets) {
      for (const n of [4, 16, 64]) {
        const a = darbouxSums(p, n)
        const b = darbouxSums(p, 2 * n)
        expect(a.lower, p.id).toBeLessThanOrEqual(b.lower + 1e-12)
        expect(b.upper, p.id).toBeLessThanOrEqual(a.upper + 1e-12)
        if (p.integral !== null) {
          expect(a.lower).toBeLessThanOrEqual(p.integral + 1e-12)
          expect(a.upper).toBeGreaterThanOrEqual(p.integral - 1e-12)
        }
      }
    }
  })
  it('the exact integrals of the continuous presets are right', () => {
    for (const id of ['square', 'sine']) expect(integrateReal(byId(id).f!, 0, 1)).toBeCloseTo(byId(id).integral!, 12)
  })
  it('U − L → 0 for the integrable presets, but stays 1 for Dirichlet', () => {
    for (const id of ['square', 'sine', 'step', 'thomae']) {
      const { upper, lower } = darbouxSums(byId(id), 729)
      expect(upper - lower, id).toBeLessThan(0.1)
    }
    const { upper, lower } = darbouxSums(byId('dirichlet'), 729)
    expect(upper - lower).toBeCloseTo(1, 12)
  })
  it('monotone x²: U − L = 1/n exactly; Cantor: (2/3)^d ≤ U ≤ 3·(2/3)^d on 3^d pieces', () => {
    const s = darbouxSums(byId('square'), 50)
    expect(s.upper - s.lower).toBeCloseTo(1 / 50, 12)
    for (const d of [1, 2, 3, 4, 5, 6, 7]) {
      const { upper, lower } = darbouxSums(byId('cantor'), 3 ** d)
      expect(lower).toBe(0)
      // the 2^d intervals of C_d always meet C; at most their 2·2^d neighbours meet it at a shared endpoint
      expect(upper).toBeGreaterThanOrEqual((2 / 3) ** d - 1e-12)
      expect(upper).toBeLessThanOrEqual(3 * (2 / 3) ** d + 1e-12)
    }
  })
})
