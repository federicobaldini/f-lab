/**
 * Elementary estimates for the primes: the Chebyshev functions θ, ψ and π at many points, the prime
 * factorisation of the central binomial coefficient (Legendre's formula, Erdős's proof of Bertrand's
 * postulate), and the three sums of Mertens with their residuals. Pure logic, no Vue; the sieve and the
 * prime sums are in @/numerics/primes.
 */
import { chebyshevPsi, countUpTo, primeSum, primesUpTo } from '@/numerics/primes'
import { EULER_GAMMA } from '@/numerics/series'

export { EULER_GAMMA } from '@/numerics/series'

/** The Meissel–Mertens constant M = lim (Σ_{p ≤ x} 1/p − log log x) (OEIS A077761). */
export const MEISSEL_MERTENS = 0.2614972128476428

/** Chebyshev's constant A = log(2^{1/2} 3^{1/3} 5^{1/5} / 30^{1/30}); his bounds were A and 6A/5. */
export const CHEBYSHEV_A = Math.log(2) / 2 + Math.log(3) / 3 + Math.log(5) / 5 - Math.log(30) / 30

let cache: Uint32Array | null = null
let cacheLimit = 0
/** The primes ≤ N, sieved once per page and shared by the figures. */
export function sievedPrimes(N: number): Uint32Array {
  if (!cache || cacheLimit < N) {
    cacheLimit = Math.max(N, 2 * cacheLimit)
    cache = primesUpTo(cacheLimit)
  }
  return cache.subarray(0, countUpTo(cache, N))
}

/** Evaluators for the functions of the module, built from one prime list (all O(log n) per call). */
export interface PrimeFunctions {
  pi: (x: number) => number
  theta: (x: number) => number
  psi: (x: number) => number
  /** Σ_{p ≤ x} log p / p (Mertens 1). */
  logOverP: (x: number) => number
  /** Σ_{p ≤ x} 1/p (Mertens 2). */
  reciprocal: (x: number) => number
  /** Π_{p ≤ x} (1 − 1/p) (Mertens 3). */
  product: (x: number) => number
}

export function primeFunctions(primes: ArrayLike<number>): PrimeFunctions {
  const theta = primeSum(primes, Math.log)
  const logSum = primeSum(primes, (p) => Math.log1p(-1 / p))
  return {
    pi: (x) => countUpTo(primes, x),
    theta,
    psi: (x) => chebyshevPsi(theta, x),
    logOverP: primeSum(primes, (p) => Math.log(p) / p),
    reciprocal: primeSum(primes, (p) => 1 / p),
    product: (x) => Math.exp(logSum(x)),
  }
}

/** n points from a to b, evenly spaced in log x. */
export const logSpaced = (a: number, b: number, n: number): number[] => Array.from({ length: n }, (_, j) => a * (b / a) ** (j / (n - 1)))

// ---------------------------------------------------------------- the central binomial coefficient

/** Legendre's formula: the exponent of the prime p in n!, Σ_{k ≥ 1} ⌊n / p^k⌋. */
export function legendre(n: number, p: number): number {
  let v = 0
  for (let q = p; q <= n; q *= p) v += Math.floor(n / q)
  return v
}

/** The exponent of p in the central binomial coefficient C(2n, n). */
export const centralValuation = (n: number, p: number): number => legendre(2 * n, p) - 2 * legendre(n, p)

/** log C(2n, n) = Σ_{k=1}^n log((n + k)/k). */
export function logCentralBinomial(n: number): number {
  let s = 0
  for (let k = 1; k <= n; k++) s += Math.log((n + k) / k)
  return s
}

export type BinomialGroup = 'small' | 'middle' | 'gap' | 'large'

/** The groups of the proof of Bertrand's postulate: p ≤ √(2n), √(2n) < p ≤ 2n/3, 2n/3 < p ≤ n, n < p ≤ 2n. */
export function binomialGroup(n: number, p: number): BinomialGroup {
  if (p * p <= 2 * n) return 'small'
  if (3 * p <= 2 * n) return 'middle'
  if (p <= n) return 'gap'
  return 'large'
}

export interface BinomialFactor {
  p: number
  v: number
  group: BinomialGroup
}

/** Every prime p ≤ 2n with its exponent in C(2n, n) (possibly 0) and its group. */
export function centralBinomialFactors(n: number): BinomialFactor[] {
  return Array.from(sievedPrimes(2 * n)).map((p) => ({ p, v: centralValuation(n, p), group: binomialGroup(n, p) }))
}

/** Σ v_p log p over each group: the logarithm of the part of C(2n, n) made of the primes in that group. */
export function groupLogs(factors: readonly BinomialFactor[]): Record<BinomialGroup, number> {
  const out = { small: 0, middle: 0, gap: 0, large: 0 }
  for (const f of factors) out[f.group] += f.v * Math.log(f.p)
  return out
}

/** The smallest prime p with n < p ≤ 2n, or null if there is none. */
export function bertrandPrime(n: number): number | null {
  const ps = sievedPrimes(2 * n + 2)
  const i = countUpTo(ps, n)
  return i < ps.length && ps[i]! <= 2 * n ? ps[i]! : null
}

/**
 * The inequality that the absence of a prime in (n, 2n] would force, in logarithms:
 * n log 4 − log(2n) ≤ √(2n) log(2n) + (2n/3) log 4. Returns the two sides.
 */
export function erdosSides(n: number): { lhs: number; rhs: number } {
  return { lhs: n * Math.log(4) - Math.log(2 * n), rhs: Math.sqrt(2 * n) * Math.log(2 * n) + ((2 * n) / 3) * Math.log(4) }
}

/** A chain of primes, each less than twice the one before: Bertrand's postulate for all n < 631. */
export const BERTRAND_CHAIN = [2, 3, 5, 7, 13, 23, 43, 83, 163, 317, 631] as const

// ---------------------------------------------------------------- Mertens

/** The residuals of the three theorems of Mertens (and the sieve heuristic) at x ≥ 2. */
export function mertensResiduals(f: PrimeFunctions, x: number) {
  const L = Math.log(x)
  return {
    /** Σ log p / p − log x, bounded. */
    first: f.logOverP(x) - L,
    /** Σ 1/p − log log x − M, O(1 / log x). */
    second: f.reciprocal(x) - Math.log(L) - MEISSEL_MERTENS,
    /** e^γ log x Π (1 − 1/p), tends to 1. */
    third: Math.exp(EULER_GAMMA) * L * f.product(x),
    /** π(x) / (x Π_{p ≤ √x} (1 − 1/p)), tends to e^γ / 2 by the prime number theorem and Mertens 3. */
    sieve: f.pi(x) / (x * f.product(Math.sqrt(x))),
  }
}

/** γ + Σ_{p ≤ P} (log(1 − 1/p) + 1/p): converges to M with error below Σ_{n > P} 1/n² < 1/P. */
export function meisselMertensEstimate(primes: ArrayLike<number>): number {
  let s = 0
  for (let i = 0; i < primes.length; i++) s += Math.log1p(-1 / primes[i]!) + 1 / primes[i]!
  return EULER_GAMMA + s
}
