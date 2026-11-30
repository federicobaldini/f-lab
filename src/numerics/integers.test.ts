import { describe, expect, it } from 'vitest'
import { divMod, extendedGcd, gcd } from './integers'

describe('integer arithmetic', () => {
  it('divMod gives 0 ≤ r < |b| for every sign', () => {
    for (const [a, b] of [[17, 5], [-17, 5], [17, -5], [-17, -5]]) {
      const { q, r } = divMod(a!, b!)
      expect(r).toBeGreaterThanOrEqual(0)
      expect(r).toBeLessThan(Math.abs(b!))
      expect(q * b! + r).toBe(a)
    }
  })
  it('gcd and Bézout coefficients', () => {
    expect(gcd(1071, -462)).toBe(21)
    expect(gcd(0, 0)).toBe(0)
    for (const [a, b] of [[240, 46], [-7, 3], [0, 5], [12, 0]]) {
      const { d, x, y } = extendedGcd(a!, b!)
      expect(d).toBe(gcd(a!, b!))
      expect(a! * x + b! * y).toBe(d)
    }
  })
})
