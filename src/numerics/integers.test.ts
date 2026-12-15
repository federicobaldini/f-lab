import { describe, expect, it } from 'vitest'
import { discreteLog, divisors, divMod, euclidSteps, extendedGcd, factorize, fibonacci, gcd, inverseMod, isPrime, isPrimitiveRoot, isqrt, isSquare, leastPrimitiveRoot, mod, mulMod, multiplicativeOrder, phi, powMod, primeDivisors, units } from './integers'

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

describe('orders and primitive roots', () => {
  it('multiplicativeOrder matches repeated multiplication', () => {
    for (const n of [7, 12, 27, 50]) for (const a of units(n)) {
      let k = 1
      for (let x = a % n; x !== 1 % n; x = (x * a) % n) k++
      expect(multiplicativeOrder(a, n)).toBe(k)
    }
    expect(multiplicativeOrder(6, 9)).toBeNull()
  })
  it('least primitive roots: 3 mod 7, 2 mod 9, none mod 8 or 15', () => {
    expect([7, 9, 8, 15].map(leastPrimitiveRoot)).toEqual([3, 2, null, null])
    expect(isPrimitiveRoot(14, 29)).toBe(true)
    expect(isPrimitiveRoot(14, 29 * 29)).toBe(false)
  })
  it('discreteLog inverts powMod', () => {
    for (let i = 0; i < 16; i++) expect(discreteLog(powMod(3, i, 17), 3, 17)).toBe(i)
    expect(discreteLog(3, 2, 7)).toBeNull()
  })
})

describe('integer square roots', () => {
  it('isqrt is exact around perfect squares, including near 2^53', () => {
    for (let k = 0; k < 200; k++) {
      expect(isqrt(k * k)).toBe(k)
      if (k > 0) expect(isqrt(k * k - 1)).toBe(k - 1)
    }
    const big = 94906265 // ⌊√(2^53)⌋
    expect(isqrt(big * big)).toBe(big)
    expect(isqrt(big * big - 1)).toBe(big - 1)
  })
  it('isSquare recognises squares only', () => {
    expect([0, 1, 4, 9, 1681].every(isSquare)).toBe(true)
    expect([2, 3, 8, 1680, -4, 2.25].some(isSquare)).toBe(false)
  })
})

describe('Fibonacci numbers', () => {
  it('starts 0, 1, 1, 2, 3, 5, 8 and satisfies Cassini’s identity', () => {
    expect([0, 1, 2, 3, 4, 5, 6].map(fibonacci)).toEqual([0, 1, 1, 2, 3, 5, 8])
    for (let n = 1; n <= 30; n++) expect(fibonacci(n - 1) * fibonacci(n + 1) - fibonacci(n) ** 2).toBe((-1) ** n)
  })
})
