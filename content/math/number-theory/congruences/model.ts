/**
 * Arithmetic modulo n: residues, inverses, linear congruences, the Chinese remainder theorem
 * (also for non-coprime moduli) and digit-sum tests. All inputs are safe integers.
 * Pure logic, no Vue.
 */
import { divMod, extendedGcd, gcd } from '@/numerics/integers'

/** The least non-negative residue of a modulo n ≥ 1. */
export const mod = (a: number, n: number): number => divMod(a, n).r

export const lcm = (a: number, b: number): number => (a === 0 || b === 0 ? 0 : Math.abs((a / gcd(a, b)) * b))

/** The inverse of a modulo n in {0, …, n − 1}, or null if gcd(a, n) ≠ 1. */
export function inverseMod(a: number, n: number): number | null {
  const { d, x } = extendedGcd(mod(a, n), n)
  if (n === 1) return 0
  return d === 1 ? mod(x, n) : null
}

/** The units of ℤ/nℤ: the residues coprime to n. */
export const units = (n: number): number[] => Array.from({ length: n }, (_, k) => k).filter((k) => gcd(k, n) === 1)

/**
 * All solutions x ∈ {0, …, n − 1} of ax ≡ b (mod n), in increasing order. There are d = gcd(a, n) of them
 * if d | b, and none otherwise: x ≡ x₀ (mod n/d) with x₀ = (b/d)·(a/d)⁻¹ mod n/d.
 */
export function solveLinearCongruence(a: number, b: number, n: number): { d: number; solutions: number[] } {
  const A = mod(a, n)
  const B = mod(b, n)
  const d = gcd(A, n) // gcd(0, n) = n
  if (B % d !== 0) return { d, solutions: [] }
  const step = n / d
  const x0 = step === 1 ? 0 : mod((B / d) * inverseMod(A / d, step)!, step)
  return { d, solutions: Array.from({ length: d }, (_, k) => x0 + k * step) }
}

/**
 * The simultaneous congruences x ≡ a (mod m), x ≡ b (mod n). Solvable iff a ≡ b (mod gcd(m, n)); then the
 * solution is unique modulo lcm(m, n). Returns the least non-negative solution, or null.
 */
export function crt(a: number, m: number, b: number, n: number): { x: number; modulus: number } | null {
  const { d, x: u } = extendedGcd(m, n) // u·m + v·n = d
  if (mod(a - b, d) !== 0) return null
  const L = lcm(m, n)
  // x = a + m·t with m·t ≡ b − a (mod n): t ≡ u·(b − a)/d (mod n/d).
  const t = mod(u * ((b - a) / d), n / d)
  return { x: mod(a + m * t, L), modulus: L }
}

/** The pairs (k mod m, k mod n) for k = 0, …, steps − 1: the diagonal walk on the m × n torus. */
export const torusWalk = (m: number, n: number, steps: number): [number, number][] =>
  Array.from({ length: steps }, (_, k) => [k % m, k % n] as [number, number])

/** For each cell (i, j) of the m × n grid, the k ∈ {0, …, mn − 1} with k ≡ i (mod m), k ≡ j (mod n), or null. */
export function crtTable(m: number, n: number): (number | null)[][] {
  return Array.from({ length: m }, (_, i) => Array.from({ length: n }, (_, j) => crt(i, m, j, n)?.x ?? null))
}

/** Decimal digits of n ≥ 0, least significant first. */
export function digits(n: number): number[] {
  const out: number[] = []
  do {
    out.push(n % 10)
    n = Math.floor(n / 10)
  } while (n > 0)
  return out
}

/** Sum of the decimal digits: n ≡ digitSum(n) (mod 9). */
export const digitSum = (n: number): number => digits(n).reduce((s, d) => s + d, 0)

/** Alternating digit sum d₀ − d₁ + d₂ − ⋯ : n ≡ it (mod 11). */
export const alternatingDigitSum = (n: number): number => digits(n).reduce((s, d, i) => s + (i % 2 ? -d : d), 0)

/** Alternating sum of 3-digit blocks: n ≡ it (mod 1001 = 7·11·13). */
export function alternatingBlockSum(n: number): number {
  let s = 0
  let sign = 1
  do {
    s += sign * (n % 1000)
    sign = -sign
    n = Math.floor(n / 1000)
  } while (n > 0)
  return s
}
