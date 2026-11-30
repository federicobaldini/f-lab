/**
 * Prime numbers for figures: a sieve of Eratosthenes, the prime-counting function π(x), the offset
 * logarithmic integral Li(x), sums Σ_{p ≤ x} w(p) over primes (Chebyshev's θ among them) and
 * Chebyshev's ψ(x). Pure logic, no Vue.
 */
import { integrateReal } from './quadrature'

/** Sieve of Eratosthenes up to n: returns the primes ≤ n in increasing order. */
export function primesUpTo(n: number): Uint32Array {
  const composite = new Uint8Array(n + 1)
  const out: number[] = []
  for (let p = 2; p <= n; p++) {
    if (composite[p]) continue
    out.push(p)
    for (let q = p * p; q <= n; q += p) composite[q] = 1
  }
  return Uint32Array.from(out)
}

/** π(x) for each x in xs (xs increasing), from a sorted prime list. */
export function primeCounts(primes: ArrayLike<number>, xs: readonly number[]): number[] {
  const out: number[] = []
  let i = 0
  for (const x of xs) {
    while (i < primes.length && primes[i]! <= x) i++
    out.push(i)
  }
  return out
}

/** Offset logarithmic integral Li(x) = ∫₂^x dt/log t. Integrated in u = log t, where the integrand e^u/u is smooth on the whole range. */
export const Li = (x: number) => (x <= 2 ? 0 : integrateReal((u) => Math.exp(u) / u, Math.LN2, Math.log(x), { panels: 64, order: 10 }))

/** The number of entries ≤ x in a sorted list (π(x) for a prime list), by binary search. */
export function countUpTo(sorted: ArrayLike<number>, x: number): number {
  let lo = 0
  let hi = sorted.length
  while (lo < hi) {
    const mid = (lo + hi) >>> 1
    if (sorted[mid]! <= x) lo = mid + 1
    else hi = mid
  }
  return lo
}

/**
 * The function x ↦ Σ_{p ≤ x} w(p) over a sorted prime list. Prefix sums are computed once (O(π(N))),
 * and each evaluation is a binary search. For example θ = primeSum(primes, Math.log).
 */
export function primeSum(primes: ArrayLike<number>, w: (p: number) => number): (x: number) => number {
  const prefix = new Float64Array(primes.length + 1)
  for (let i = 0; i < primes.length; i++) prefix[i + 1] = prefix[i]! + w(primes[i]!)
  return (x) => prefix[countUpTo(primes, x)]!
}

/** ⌊x^{1/k}⌋ for x ≥ 1, exact (corrects the rounding of Math.pow, e.g. 125^{1/3} = 4.999…). */
export function integerRoot(x: number, k: number): number {
  const n = Math.floor(x)
  let r = Math.floor(n ** (1 / k))
  while ((r + 1) ** k <= n) r++
  while (r > 0 && r ** k > n) r--
  return r
}

/** Chebyshev's ψ(x) = Σ_{n ≤ x} Λ(n) = Σ_{k ≥ 1} θ(x^{1/k}), given an evaluator for θ. */
export function chebyshevPsi(theta: (x: number) => number, x: number): number {
  let s = 0
  for (let k = 1; 2 ** k <= x; k++) s += theta(integerRoot(x, k))
  return s
}

let cache: Uint32Array | null = null
let cacheLimit = 0
/** The primes ≤ N from one sieve shared by every caller on the page (re-sieved, doubling, when N grows). */
export function sievedPrimes(N: number): Uint32Array {
  if (!cache || cacheLimit < N) {
    cacheLimit = Math.max(N, 2 * cacheLimit)
    cache = primesUpTo(cacheLimit)
  }
  return cache.subarray(0, countUpTo(cache, N))
}
