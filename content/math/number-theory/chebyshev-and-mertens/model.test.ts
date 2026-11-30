import { describe, expect, it } from 'vitest'
import { factorize } from '@/numerics/integers'
import {
  BERTRAND_CHAIN,
  bertrandPrime,
  binomialGroup,
  centralBinomialFactors,
  centralValuation,
  CHEBYSHEV_A,
  erdosSides,
  EULER_GAMMA,
  groupLogs,
  legendre,
  logCentralBinomial,
  logSpaced,
  meisselMertensEstimate,
  MEISSEL_MERTENS,
  mertensResiduals,
  primeFunctions,
  sievedPrimes,
} from './model'

const N = 10_000_000
const primes = sievedPrimes(N)
const f = primeFunctions(primes)
const xs = logSpaced(2, N, 600)

describe('the Chebyshev functions', () => {
  it('π(10⁷) = 664579 and θ(10) = log 210', () => {
    expect(f.pi(N)).toBe(664579)
    expect(f.theta(10)).toBeCloseTo(Math.log(210), 12)
  })
  it('ψ(x) = log lcm(1, …, ⌊x⌋) for small x', () => {
    let lcmLog = 0
    for (let n = 2; n <= 200; n++) {
      const fs = factorize(n)
      if (fs.length === 1) lcmLog += Math.log(fs[0]![0])
      expect(f.psi(n)).toBeCloseTo(lcmLog, 9)
    }
  })
  it('θ(x) ≤ ψ(x) ≤ θ(x) + √x log²x / log 2', () => {
    for (const x of xs) {
      expect(f.theta(x)).toBeLessThanOrEqual(f.psi(x) + 1e-9)
      expect(f.psi(x) - f.theta(x)).toBeLessThanOrEqual((Math.sqrt(x) * Math.log(x) ** 2) / Math.LN2 + 1e-9)
    }
  })
  it('the explicit Chebyshev bounds: θ(x) < x log 4 and ψ(x) ≥ (x − 2) log 2 − log x', () => {
    for (let x = 1; x <= 100_000; x++) expect(f.theta(x)).toBeLessThan(x * Math.log(4))
    for (let x = 2; x <= 100_000; x++) expect(f.psi(x)).toBeGreaterThanOrEqual((x - 2) * Math.LN2 - Math.log(x))
    for (const x of xs) expect(f.theta(x)).toBeLessThan(x * Math.log(4))
  })
  it('π(x) ≤ 4 log 2 · x/log x + √x and π(x) ≥ (x − 2) log 2 / log x − 1', () => {
    for (const x of xs) {
      expect(f.pi(x)).toBeLessThanOrEqual((4 * Math.LN2 * x) / Math.log(x) + Math.sqrt(x))
      expect(f.pi(x)).toBeGreaterThanOrEqual(((x - 2) * Math.LN2) / Math.log(x) - 1)
    }
  })
  it('the largest value of π(x) log x / x is 1.25506…, attained at x = 113', () => {
    let best = 0
    let at = 0
    for (let i = 0; i < primes.length; i++) {
      const r = ((i + 1) * Math.log(primes[i]!)) / primes[i]!
      if (r > best) [best, at] = [r, primes[i]!]
    }
    expect(at).toBe(113)
    expect(best).toBeCloseTo(1.25506, 5)
  })
  it('at 10⁷: π(x) log x / x ≈ 1.07, θ(x)/x and ψ(x)/x within 0.2 % of 1', () => {
    expect((f.pi(N) * Math.log(N)) / N).toBeCloseTo(1.07, 2)
    expect(Math.abs(f.theta(N) / N - 1)).toBeLessThan(0.002)
    expect(Math.abs(f.psi(N) / N - 1)).toBeLessThan(0.002)
  })
  it('Chebyshev’s constants are 0.92129… and 1.10555…', () => {
    expect(CHEBYSHEV_A).toBeCloseTo(0.92129, 5)
    expect((6 * CHEBYSHEV_A) / 5).toBeCloseTo(1.10555, 5)
  })
})

describe('the central binomial coefficient', () => {
  it('Legendre’s formula: v₂(100!) = 97, v₅(100!) = 24', () => {
    expect(legendre(100, 2)).toBe(97)
    expect(legendre(100, 5)).toBe(24)
  })
  it('C(20, 10) = 184756 = 2²·11·13·17·19', () => {
    expect(Math.exp(logCentralBinomial(10))).toBeCloseTo(184756, 6)
    const nonzero = centralBinomialFactors(10).filter((x) => x.v > 0).map((x) => [x.p, x.v])
    expect(nonzero).toEqual([[2, 2], [11, 1], [13, 1], [17, 1], [19, 1]])
  })
  it('the factorisation reproduces log C(2n, n), every p^v ≤ 2n, and the groups behave as in the proof', () => {
    for (const n of [1, 2, 3, 5, 10, 37, 100, 467, 1000, 4096, 5000]) {
      const fs = centralBinomialFactors(n)
      const g = groupLogs(fs)
      expect(g.small + g.middle + g.gap + g.large).toBeCloseTo(logCentralBinomial(n), 8)
      for (const { p, v, group } of fs) {
        expect(p ** v).toBeLessThanOrEqual(2 * n)
        if (group !== 'small') expect(v).toBeLessThanOrEqual(1)
        if (group === 'large') expect(v).toBe(1)
        if (group === 'gap' && n >= 3) expect(v).toBe(0)
      }
    }
  })
  it('Bertrand: a prime in (n, 2n] for every n ≤ 10⁵', () => {
    for (let n = 1; n <= 100_000; n++) {
      const p = bertrandPrime(n)
      expect(p).not.toBeNull()
      expect(p! > n && p! <= 2 * n).toBe(true)
    }
  })
  it('the chain 2, 3, 5, …, 631: primes, each less than twice the one before', () => {
    for (let k = 0; k < BERTRAND_CHAIN.length; k++) {
      expect(factorize(BERTRAND_CHAIN[k]!)).toEqual([[BERTRAND_CHAIN[k], 1]])
      if (k > 0) expect(BERTRAND_CHAIN[k]!).toBeLessThan(2 * BERTRAND_CHAIN[k - 1]!)
    }
  })
  it('Erdős’s inequality is violated exactly from n = 468 on (checked to 10⁶)', () => {
    let last = 0
    for (let n = 1; n <= 1_000_000; n++) {
      const { lhs, rhs } = erdosSides(n)
      if (lhs <= rhs) last = n
    }
    expect(last).toBe(467)
  })
  it('binomialGroup boundaries', () => {
    expect(binomialGroup(50, 10)).toBe('small')
    expect(binomialGroup(50, 11)).toBe('middle')
    expect(binomialGroup(50, 37)).toBe('gap')
    expect(binomialGroup(50, 53)).toBe('large')
  })
})

describe('Mertens', () => {
  it('the figure’s sign observations: Mertens 2 residual > 0, Mertens 3 ratio < 1, Mertens 1 residual ≈ −1.33 at 10⁷', () => {
    for (const x of xs) {
      expect(mertensResiduals(f, x).second).toBeGreaterThan(0)
      expect(mertensResiduals(f, x).third).toBeLessThan(1)
    }
    expect(mertensResiduals(f, N).first).toBeCloseTo(-1.33, 2)
  })
  it('Σ log p/p − log x stays in (−2, 0) for 2 ≤ x ≤ 10⁷', () => {
    for (const x of xs) {
      const r = mertensResiduals(f, x).first
      expect(r).toBeLessThan(0)
      expect(r).toBeGreaterThan(-2)
    }
  })
  it('|Σ 1/p − log log x − M| < 1/log x on [2, 10⁷]', () => {
    for (const x of xs) expect(Math.abs(mertensResiduals(f, x).second)).toBeLessThan(1 / Math.log(x))
  })
  it('e^γ log x Π(1 − 1/p) → 1: within 1/log x on [2, 10⁷], within 10⁻⁴ at 10⁷', () => {
    for (const x of xs) expect(Math.abs(mertensResiduals(f, x).third - 1)).toBeLessThan(1 / Math.log(x))
    expect(Math.abs(mertensResiduals(f, N).third - 1)).toBeLessThan(1e-4)
  })
  it('M = γ + Σ_p (log(1 − 1/p) + 1/p) = 0.2614972128…', () => {
    expect(Math.abs(meisselMertensEstimate(primes) - MEISSEL_MERTENS)).toBeLessThan(1e-7)
    expect(EULER_GAMMA).toBeCloseTo(0.5772156649, 10)
  })
  it('the sieve heuristic ratio drifts below 1 towards e^γ/2 ≈ 0.8905', () => {
    const r = [1e5, 1e6, 1e7].map((x) => mertensResiduals(f, x).sieve)
    expect(mertensResiduals(f, 1e4).sieve).toBeGreaterThan(1)
    expect(r[0]!).toBeLessThan(1)
    expect(r.map((v) => v.toFixed(2))).toEqual(['0.99', '0.97', '0.95'])
    expect(r[1]!).toBeLessThan(r[0]!)
    expect(r[2]!).toBeLessThan(r[1]!)
    expect(r[2]!).toBeGreaterThan(Math.exp(EULER_GAMMA) / 2)
    expect(Math.exp(EULER_GAMMA) / 2).toBeCloseTo(0.8905, 4)
  })
})
