import { describe, expect, it } from 'vitest'
import { bisectSqrt2, presets, rationalBelowSqrt2 } from './model'

describe('supremum presets', () => {
  it('sample elements respect sup and inf, and attainment flags match the samples', () => {
    for (const p of presets) {
      if (!p.elements) continue
      const max = Math.max(...p.elements)
      const min = Math.min(...p.elements)
      expect(max, p.id).toBeLessThanOrEqual(p.sup + 1e-12)
      expect(min, p.id).toBeGreaterThanOrEqual(p.inf - 1e-12)
      if (p.maxAttained) expect(max, p.id).toBeCloseTo(p.sup, 12)
      if (p.minAttained) expect(min, p.id).toBeCloseTo(p.inf, 12)
    }
  })
  it('witnesses satisfy the approximation property sup − ε < s ≤ sup', () => {
    for (const p of presets) {
      for (const eps of [0.5, 0.1, 0.01, 0.001]) {
        const { s } = p.witness(eps)
        expect(s, `${p.id} ε=${eps}`).toBeGreaterThan(p.sup - eps)
        expect(s, `${p.id} ε=${eps}`).toBeLessThanOrEqual(p.sup + 1e-12)
      }
    }
  })
  it('rational witnesses below √2 are exact decimal truncations', () => {
    const { s, digits } = rationalBelowSqrt2(1e-6)
    expect(digits).toBe(7)
    expect(s).toBe(1.4142135)
    expect(s * s).toBeLessThan(2)
  })
})

describe('bisection toward √2', () => {
  it('produces nested dyadic intervals of length 2^−k with a² < 2 ≤ b²', () => {
    const steps = bisectSqrt2(25)
    for (let k = 1; k < steps.length; k++) {
      const prev = steps[k - 1]!
      const cur = steps[k]!
      expect(cur.a).toBeGreaterThanOrEqual(prev.a)
      expect(cur.b).toBeLessThanOrEqual(prev.b)
      expect(cur.pb - cur.pa).toBe(1)
      expect(cur.pa * cur.pa).toBeLessThan(2 * 4 ** k)
      expect(cur.pb * cur.pb).toBeGreaterThanOrEqual(2 * 4 ** k)
    }
    const last = steps.at(-1)!
    expect(last.a).toBeLessThan(Math.SQRT2)
    expect(last.b).toBeGreaterThan(Math.SQRT2)
  })
})
