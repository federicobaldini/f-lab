import { describe, expect, it } from 'vitest'
import { divMod, extendedGcd, factorize, gcd, inverseMod, isPrime, mod, units } from './integers'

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

describe('residues, primes and factorisation', () => {
  it('mod, inverseMod and units', () => {
    expect(mod(-7, 5)).toBe(3)
    expect(inverseMod(17, 101)).toBe(6)
    expect(inverseMod(4, 10)).toBeNull()
    expect(units(12)).toEqual([1, 5, 7, 11])
  })
  it('isPrime and factorize', () => {
    expect([1, 2, 9, 97, 561].map(isPrime)).toEqual([false, true, false, true, false])
    expect(factorize(561)).toEqual([[3, 1], [11, 1], [17, 1]])
    expect(factorize(360)).toEqual([[2, 3], [3, 2], [5, 1]])
  })
})
