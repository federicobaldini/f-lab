import { describe, expect, it } from 'vitest'
import { chebyshevPsi, countUpTo, integerRoot, Li, primeCounts, primeSum, primesUpTo, sievedPrimes } from './primes'

describe('primes', () => {
  const primes = primesUpTo(1_000_000)
  it('the sieve: π(100) = 25, π(1000) = 168, π(10⁶) = 78498', () => {
    expect(Array.from(primesUpTo(30))).toEqual([2, 3, 5, 7, 11, 13, 17, 19, 23, 29])
    expect(primeCounts(primes, [100, 1000, 1_000_000])).toEqual([25, 168, 78498])
  })
  it('π(x) is closer to Li(x) than to x/log x, and θ(x)/x → 1', () => {
    const x = 1_000_000
    const [pi] = primeCounts(primes, [x])
    expect(Math.abs(pi! - Li(x)) / pi!).toBeLessThan(0.005)
    expect(Math.abs(pi! - x / Math.log(x)) / pi!).toBeGreaterThan(0.05)
    expect(Math.abs(primeSum(primes, Math.log)(x) / x - 1)).toBeLessThan(0.01)
  })
  it('Li(x) matches tabulated values', () => {
    // li(10⁶) = 78627.549…, and Li(x) = li(x) − li(2) with li(2) = 1.04516…
    expect(Li(1_000_000)).toBeCloseTo(78627.549 - 1.04516, 2)
  })
  it('countUpTo agrees with primeCounts', () => {
    const xs = [0, 1, 2, 3, 10, 97, 100, 7919, 7920, 999_983, 1_000_000]
    expect(xs.map((x) => countUpTo(primes, x))).toEqual(primeCounts(primes, xs))
  })
  it('primeSum: θ(10) = log 210, and Σ_{p ≤ 30} 1 = π(30)', () => {
    expect(primeSum(primes, Math.log)(10)).toBeCloseTo(Math.log(210), 12)
    expect(primeSum(primes, () => 1)(30)).toBe(10)
  })
  it('integerRoot is exact at perfect powers', () => {
    expect(integerRoot(125, 3)).toBe(5)
    expect(integerRoot(124, 3)).toBe(4)
    expect(integerRoot(1000, 3)).toBe(10)
    expect(integerRoot(2 ** 20, 20)).toBe(2)
  })
  it('ψ(x) equals the sum of Λ(n) by brute force', () => {
    const theta = primeSum(primes, Math.log)
    let psi = 0
    for (let n = 2; n <= 2000; n++) {
      const p = primes.find((q) => n % q === 0)!
      let m = n
      while (m % p === 0) m /= p
      if (m === 1) psi += Math.log(p)
      expect(chebyshevPsi(theta, n)).toBeCloseTo(psi, 9)
    }
  })
  it('sievedPrimes agrees with the sieve and grows on demand', () => {
    expect(Array.from(sievedPrimes(30))).toEqual([2, 3, 5, 7, 11, 13, 17, 19, 23, 29])
    expect(sievedPrimes(1_000_000).length).toBe(78498)
    expect(sievedPrimes(100).length).toBe(25)
  })
})
