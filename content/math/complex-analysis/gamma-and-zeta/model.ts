/**
 * Γ and ζ, numerically: Stirling's asymptotic series for log Γ(x) and its optimal truncation, and
 * prime counting against x/log x and the offset logarithmic integral Li(x). Pure logic, no Vue.
 * (Complex ζ and Γ for the phase portraits are evaluated in Rust: crates/special.)
 */
import { integrateReal } from '@/numerics/quadrature'

/** Bernoulli numbers B_2, B_4, …, B_24. */
export const BERNOULLI = [1 / 6, -1 / 30, 1 / 42, -1 / 30, 5 / 66, -691 / 2730, 7 / 6, -3617 / 510, 43867 / 798, -174611 / 330, 854513 / 138, -236364091 / 2730]

/**
 * Stirling's series truncated after K correction terms:
 * log Γ(x) ≈ (x − ½) log x − x + ½ log 2π + Σ_{k=1}^{K} B_{2k} / (2k(2k − 1) x^{2k−1}).
 */
export function stirling(x: number, K: number): number {
  let s = (x - 0.5) * Math.log(x) - x + 0.5 * Math.log(2 * Math.PI)
  for (let k = 1; k <= K; k++) s += BERNOULLI[k - 1]! / (2 * k * (2 * k - 1) * x ** (2 * k - 1))
  return s
}

/**
 * Accurate log Γ(x) for x > 0, independent of any other Γ code: shift to x + M with the recurrence
 * log Γ(x) = log Γ(x + M) − Σ_{j<M} log(x + j), then Stirling with 12 terms at x + M ≥ 30,
 * where the truncation error is far below double precision.
 */
export function logGamma(x: number): number {
  let shift = 0
  let y = x
  while (y < 30) {
    shift += Math.log(y)
    y += 1
  }
  return stirling(y, 12) - shift
}

/** |Stirling(x, K) − log Γ(x)| for K = 0, …, Kmax. */
export const stirlingErrors = (x: number, Kmax: number) => Array.from({ length: Kmax + 1 }, (_, K) => Math.abs(stirling(x, K) - logGamma(x)))

// ── primes ─────────────────────────────────────────────────────────────────

/** Sieve of Eratosthenes up to n: returns the sorted primes. */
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
export function primeCounts(primes: Uint32Array, xs: readonly number[]): number[] {
  const out: number[] = []
  let i = 0
  for (const x of xs) {
    while (i < primes.length && primes[i]! <= x) i++
    out.push(i)
  }
  return out
}

/** Offset logarithmic integral Li(x) = ∫₂^x dt/log t (no constant needed). Integrated in u = log t, where the integrand e^u/u is smooth on the whole range. */
export const Li = (x: number) => (x <= 2 ? 0 : integrateReal((u) => Math.exp(u) / u, Math.LN2, Math.log(x), { panels: 64, order: 10 }))

/** Chebyshev θ(x) = Σ_{p ≤ x} log p. */
export function chebyshevTheta(primes: Uint32Array, x: number): number {
  let s = 0
  for (const p of primes) {
    if (p > x) break
    s += Math.log(p)
  }
  return s
}

/** The nonnegativity behind ζ(1 + it) ≠ 0: 3 + 4 cos θ + cos 2θ = 2(1 + cos θ)² ≥ 0. */
export const mertensTrig = (theta: number) => 3 + 4 * Math.cos(theta) + Math.cos(2 * theta)
