import { describe, expect, it } from 'vitest'
import { chebyshevTheta, Li, primeCounts, primesUpTo } from './primes'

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
    expect(Math.abs(chebyshevTheta(primes, x) / x - 1)).toBeLessThan(0.01)
  })
  it('Li(x) matches tabulated values', () => {
    // li(10⁶) = 78627.549…, and Li(x) = li(x) − li(2) with li(2) = 1.04516…
    expect(Li(1_000_000)).toBeCloseTo(78627.549 - 1.04516, 2)
  })
})
