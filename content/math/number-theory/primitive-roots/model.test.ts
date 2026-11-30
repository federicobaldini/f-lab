import { describe, expect, it } from 'vitest'
import { gcd } from '@/numerics/integers'
import { primesUpTo } from '@/numerics/primes'
import {
  carmichaelLambda,
  diffieHellman,
  discreteLog,
  divisors,
  hasPrimitiveRootForm,
  isPrimitiveRoot,
  kthRoots,
  leastPrimitiveRoot,
  multiplicationCycles,
  multiplicativeOrder,
  orderByIteration,
  orderCensus,
  phi,
  powMod,
  primitiveRoots,
  primitiveRootTest,
  units,
} from './model'

describe('the order of a unit', () => {
  it('agrees with repeated multiplication and divides φ(n)', () => {
    for (let n = 1; n <= 150; n++)
      for (let a = 0; a < n; a++) {
        const k = multiplicativeOrder(a, n)
        expect(k, `a=${a}, n=${n}`).toBe(orderByIteration(a, n))
        if (k !== null) expect(phi(n) % k).toBe(0)
      }
  })
  it('aᵏ ≡ 1 iff ord(a) | k', () => {
    for (const n of [13, 20, 27, 49]) for (const a of units(n)) for (let k = 1; k <= 2 * phi(n); k++) expect(powMod(a, k, n) === 1).toBe(k % multiplicativeOrder(a, n)! === 0)
  })
  it('ord(aʲ) = ord(a)/gcd(j, ord(a))', () => {
    for (const n of [19, 35, 64]) for (const a of units(n)) {
      const k = multiplicativeOrder(a, n)!
      for (let j = 0; j <= k; j++) expect(multiplicativeOrder(powMod(a, j, n), n)).toBe(k / gcd(j, k))
    }
  })
  it('non-units have no order', () => {
    expect(multiplicativeOrder(6, 9)).toBeNull()
  })
})

describe('primitive roots modulo a prime', () => {
  const primes = Array.from(primesUpTo(600))
  it('there are exactly φ(p − 1) of them', () => {
    for (const p of primes) expect(primitiveRoots(p).length, `p=${p}`).toBe(phi(p - 1))
  })
  it('exactly φ(d) units have order d, for every d | p − 1', () => {
    for (const p of primes) for (const { d, count, phiD } of orderCensus(p)) expect(count, `p=${p}, d=${d}`).toBe(phiD)
  })
  it('xᵈ ≡ 1 has exactly d solutions for d | p − 1', () => {
    for (const p of [13, 31, 61]) for (const d of divisors(p - 1)) expect(kthRoots(1, d, p).length).toBe(d)
  })
  it('the test g^((p−1)/q) ≢ 1 for every prime q | p − 1 decides primitivity', () => {
    for (const p of primes.slice(0, 40)) for (let g = 1; g < p; g++) expect(primitiveRootTest(g, p).every(({ value }) => value !== 1)).toBe(isPrimitiveRoot(g, p))
  })
  it('the primitive roots mod 11 are 2, 6, 7, 8, the powers 2ʲ with gcd(j, 10) = 1', () => {
    expect(primitiveRoots(11)).toEqual([2, 6, 7, 8])
    expect([1, 3, 7, 9].map((j) => powMod(2, j, 11)).sort((a, b) => a - b)).toEqual([2, 6, 7, 8])
  })
  it('a polynomial of degree d can have more than d roots modulo a composite: x² − 1 mod 8', () => {
    expect(kthRoots(1, 2, 8)).toEqual([1, 3, 5, 7])
  })
})

describe('which moduli have a primitive root', () => {
  it('exactly n = 1, 2, 4, pᵏ, 2pᵏ (brute force up to 1000)', () => {
    for (let n = 1; n <= 1000; n++) expect(leastPrimitiveRoot(n) !== null, `n=${n}`).toBe(hasPrimitiveRootForm(n))
  })
  it('λ(n) is the largest order of a unit', () => {
    for (let n = 1; n <= 400; n++) expect(carmichaelLambda(n), `n=${n}`).toBe(Math.max(...units(n).map((a) => multiplicativeOrder(a, n)!)))
  })
  it('lifting: g or g + p is a primitive root mod p² and then mod pᵏ', () => {
    for (const p of primesUpTo(60).slice(1)) {
      const g = leastPrimitiveRoot(p)!
      const h = powMod(g, p - 1, p * p) === 1 ? g + p : g
      for (let k = 2; p ** k <= 2e5; k++) expect(isPrimitiveRoot(h, p ** k), `p=${p}, k=${k}`).toBe(true)
      const H = h % 2 === 1 ? h : h + p * p
      expect(isPrimitiveRoot(H, 2 * p * p)).toBe(true)
    }
  })
  it('the lift is needed: 14 is a primitive root mod 29 but not mod 29², and 3 mod 7 lifts (3⁶ ≡ 43 mod 49)', () => {
    expect(isPrimitiveRoot(14, 29)).toBe(true)
    expect(powMod(14, 28, 29 * 29)).toBe(1)
    expect(isPrimitiveRoot(14, 29 * 29)).toBe(false)
    expect(powMod(3, 6, 49)).toBe(43)
    expect(isPrimitiveRoot(3, 343)).toBe(true)
  })
  it('modulo 2ᵏ (k ≥ 3): 5 has order 2ᵏ⁻², and ±5ⁱ are all the units', () => {
    for (let k = 3; k <= 16; k++) {
      const n = 2 ** k
      expect(multiplicativeOrder(5, n)).toBe(2 ** (k - 2))
      for (const a of units(n)) expect(powMod(a, 2 ** (k - 2), n)).toBe(1)
      const pm = new Set<number>()
      for (let i = 0; i < 2 ** (k - 2); i++) {
        pm.add(powMod(5, i, n))
        pm.add(n - powMod(5, i, n))
      }
      expect(pm.size).toBe(phi(n))
    }
  })
})

describe('the cycles of x ↦ gx', () => {
  it('all have length ord(g), there are φ(n)/ord(g) of them, and they partition the units', () => {
    for (let n = 2; n <= 60; n++)
      for (const g of units(n)) {
        const cycles = multiplicationCycles(g, n)
        const k = multiplicativeOrder(g, n)!
        expect(cycles.every((c) => c.length === k)).toBe(true)
        expect(cycles.length).toBe(phi(n) / k)
        expect(cycles.flat().sort((a, b) => a - b)).toEqual(units(n))
      }
  })
  it('one cycle iff g is a primitive root', () => {
    expect(multiplicationCycles(3, 7)).toEqual([[1, 3, 2, 6, 4, 5]])
    expect(multiplicationCycles(2, 7)).toEqual([[1, 2, 4], [3, 6, 5]])
    expect(multiplicationCycles(4, 6)).toEqual([])
  })
})

describe('discrete logarithms and Diffie–Hellman', () => {
  it('ind(ab) ≡ ind a + ind b (mod p − 1)', () => {
    const p = 23
    const g = 5
    expect(isPrimitiveRoot(g, p)).toBe(true)
    for (let a = 1; a < p; a++) for (let b = 1; b < p; b++) expect((discreteLog(a * b, g, p)! - discreteLog(a, g, p)! - discreteLog(b, g, p)! + 4 * (p - 1)) % (p - 1)).toBe(0)
  })
  it('xᵏ ≡ a (mod p) has gcd(k, p − 1) solutions when gcd(k, p − 1) | ind a, and none otherwise', () => {
    for (const p of [13, 17, 31]) {
      const g = leastPrimitiveRoot(p)!
      for (let k = 1; k <= p; k++)
        for (let a = 1; a < p; a++) {
          const d = gcd(k, p - 1)
          expect(kthRoots(a, k, p).length).toBe(discreteLog(a, g, p)! % d === 0 ? d : 0)
        }
    }
  })
  it('the worked example: p = 23, g = 5, a = 6, b = 15', () => {
    expect(diffieHellman(23, 5, 6, 15)).toEqual({ A: 8, B: 19, alice: 2, bob: 2 })
  })
})

describe('exercises and remarks', () => {
  it('the decimal period of 1/p is ord_p(10): 6 for 7, 16 for 17, 3 for 37', () => {
    expect([7, 17, 37].map((p) => multiplicativeOrder(10, p))).toEqual([6, 16, 3])
  })
  it('−1 is a square mod p iff p ≡ 1 (mod 4)', () => {
    for (const p of primesUpTo(200).slice(1)) expect(kthRoots(p - 1, 2, p).length > 0).toBe(p % 4 === 1)
  })
  it('the smallest Carmichael number 561 has λ(561) = 80, which divides 560', () => {
    expect(carmichaelLambda(561)).toBe(80)
    expect(560 % 80).toBe(0)
  })
  it('modulo 15 no unit has order above 4 although φ(15) = 8', () => {
    expect(carmichaelLambda(15)).toBe(4)
    expect(multiplicationCycles(2, 15)).toEqual([[1, 2, 4, 8], [7, 14, 13, 11]])
  })
  it('Artin: the share of primes p ≤ 10⁵ with 2 as a primitive root', () => {
    const ps = Array.from(primesUpTo(100000)).filter((p) => p > 2)
    const share = ps.filter((p) => isPrimitiveRoot(2, p)).length / ps.length
    expect(share).toBeGreaterThan(0.37)
    expect(share).toBeLessThan(0.38)
  })
})
