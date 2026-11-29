/**
 * Prime numbers for figures: a sieve of Eratosthenes, the prime-counting function π(x), the offset
 * logarithmic integral Li(x) and Chebyshev's θ(x). Pure logic, no Vue.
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

/** Chebyshev θ(x) = Σ_{p ≤ x} log p. */
export function chebyshevTheta(primes: ArrayLike<number>, x: number): number {
  let s = 0
  for (let i = 0; i < primes.length && primes[i]! <= x; i++) s += Math.log(primes[i]!)
  return s
}
