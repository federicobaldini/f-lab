import { describe, expect, it } from 'vitest'
import { chebyshevTheta, Li, logGamma, mertensTrig, primeCounts, primesUpTo, stirling, stirlingErrors } from './model'

describe('log Γ and Stirling', () => {
  it('special values', () => {
    expect(logGamma(1)).toBeCloseTo(0, 13)
    expect(logGamma(5)).toBeCloseTo(Math.log(24), 13)
    expect(logGamma(0.5)).toBeCloseTo(0.5 * Math.log(Math.PI), 13)
    // recurrence
    expect(logGamma(3.7) - logGamma(2.7)).toBeCloseTo(Math.log(2.7), 13)
  })
  it('Stirling is asymptotic, not convergent: at x = 1 the error first falls, then grows', () => {
    const e = stirlingErrors(1, 12)
    const best = e.indexOf(Math.min(...e))
    expect(best).toBeGreaterThan(0)
    expect(best).toBeLessThan(12)
    expect(e[12]!).toBeGreaterThan(10 * e[best]!)
    // at x = 3 the best error is far smaller
    expect(Math.min(...stirlingErrors(3, 12))).toBeLessThan(1e-7)
    expect(Math.min(...stirlingErrors(4, 12))).toBeLessThan(2e-12)
  })
  it('the leading Stirling term already has relative error → 0', () => {
    expect(Math.abs(stirling(50, 0) - logGamma(50)) / logGamma(50)).toBeLessThan(1e-3)
  })
})

describe('primes', () => {
  const primes = primesUpTo(1_000_000)
  it('the sieve: π(100) = 25, π(1000) = 168', () => {
    expect(primeCounts(primes, [100, 1000])).toEqual([25, 168])
  })
  it('π(x) is closer to Li(x) than to x/log x, and θ(x)/x → 1', () => {
    const x = 1_000_000
    const [pi] = primeCounts(primes, [x])
    expect(Math.abs(pi! - Li(x)) / pi!).toBeLessThan(0.005)
    expect(Math.abs(pi! - x / Math.log(x)) / pi!).toBeGreaterThan(0.05)
    expect(Math.abs(chebyshevTheta(primes, x) / x - 1)).toBeLessThan(0.01)
  })
  it('3 + 4 cos θ + cos 2θ ≥ 0', () => {
    for (let t = 0; t < 7; t += 0.01) expect(mertensTrig(t)).toBeGreaterThanOrEqual(-1e-12)
  })
})
