import { describe, expect, it } from 'vitest'
import { divisors, divMod, euclidSteps, extendedGcd, factorize, gcd, inverseMod, isPrime, mod, mulMod, phi, powMod, primeDivisors, units } from './integers'

describe('integer arithmetic', () => {
  it('divMod gives 0 ≤ r < |b| for every sign', () => {
    for (const [a, b] of [[17, 5], [-17, 5], [17, -5], [-17, -5]]) {
      const { q, r } = divMod(a!, b!)
      expect(r).toBeGreaterThanOrEqual(0)
      expect(r).toBeLessThan(Math.abs(b!))
      expect(q * b! + r).toBe(a)
    }
  })
  it('euclidSteps: quotients of 1071/462 and of a negative numerator', () => {
    expect(euclidSteps(1071, 462).map((s) => s.q)).toEqual([2, 3, 7])
    // −17/5 = −4 + 3/5 and 5/3 = [1; 1, 2], so −17/5 = [−4; 1, 1, 2]
    expect(euclidSteps(-17, 5).map((s) => s.q)).toEqual([-4, 1, 1, 2])
    expect(() => euclidSteps(3, 0)).toThrow()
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

describe('powers modulo n and Euler’s φ', () => {
  it('mulMod is exact beyond 2^53', () => {
    const n = 2 ** 40 + 15
    expect(mulMod(n - 1, n - 1, n)).toBe(1)
  })
  it('powMod agrees with BigInt exponentiation', () => {
    for (const [a, k, n] of [[7, 2026, 10], [2, 340, 341], [123456, 789012, 999983], [3, 0, 7], [-2, 3, 7], [5, 9, 1]] as const) {
      expect(powMod(a, k, n)).toBe(Number(((BigInt(a) ** BigInt(k) % BigInt(n)) + BigInt(n)) % BigInt(n)))
    }
  })
  it('phi counts the units', () => {
    for (let n = 1; n <= 200; n++) expect(phi(n)).toBe(units(n).length || 1)
  })
})

describe('divisors', () => {
  it('lists the divisors in increasing order', () => {
    expect(divisors(1)).toEqual([1])
    expect(divisors(36)).toEqual([1, 2, 3, 4, 6, 9, 12, 18, 36])
    for (let n = 1; n <= 300; n++) expect(divisors(n)).toEqual(Array.from({ length: n }, (_, k) => k + 1).filter((d) => n % d === 0))
  })
  it('primeDivisors', () => {
    expect(primeDivisors(360)).toEqual([2, 3, 5])
    expect(primeDivisors(1)).toEqual([])
  })
})
