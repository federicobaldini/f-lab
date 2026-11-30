/**
 * Fermat, Euler and Wilson: Euler's φ, modular exponentiation by square-and-multiply, Wilson's theorem,
 * the Fermat test with its liars and witnesses, Carmichael numbers (Korselt's criterion), and toy RSA.
 * Inputs are safe integers; products modulo n go through BigInt when they could exceed 2^53.
 * Pure logic, no Vue.
 */
import { factorize, gcd, inverseMod, mod } from '@/numerics/integers'

/** a·b mod n, exact for all safe integers. */
export function mulMod(a: number, b: number, n: number): number {
  const p = a * b
  if (Number.isSafeInteger(p)) return mod(p, n)
  return Number(((BigInt(a) * BigInt(b)) % BigInt(n) + BigInt(n)) % BigInt(n))
}

/** One step of square-and-multiply, for display: the bit read and the accumulator after it. */
export interface PowStep {
  bit: 0 | 1
  value: number
}

/**
 * aᵏ mod n by left-to-right square-and-multiply: for each binary digit of k, square, and multiply by a if
 * the digit is 1. Uses at most 2⌊log₂ k⌋ multiplications.
 */
export function powModSteps(a: number, k: number, n: number): { value: number; steps: PowStep[]; multiplications: number } {
  if (n === 1) return { value: 0, steps: [], multiplications: 0 }
  const base = mod(a, n)
  const bits = k.toString(2)
  let value = 1
  let multiplications = 0
  const steps: PowStep[] = []
  for (let i = 0; i < bits.length; i++) {
    if (i > 0) {
      value = mulMod(value, value, n)
      multiplications++
    }
    if (bits[i] === '1') {
      if (i > 0) multiplications++
      value = i === 0 ? base : mulMod(value, base, n)
      steps.push({ bit: 1, value })
    } else steps.push({ bit: 0, value })
  }
  return { value: k === 0 ? 1 : value, steps, multiplications }
}

export const powMod = (a: number, k: number, n: number): number => powModSteps(a, k, n).value

/** Euler's φ(n) = n ∏_{p | n} (1 − 1/p), from the factorisation. */
export function phi(n: number): number {
  let r = n
  for (const [p] of factorize(n)) r = (r / p) * (p - 1)
  return r
}

/** (n − 1)! mod n. */
export function factorialMod(n: number): number {
  let r = 1 % n
  for (let k = 2; k < n; k++) r = mulMod(r, k, n)
  return r
}

export type FermatStatus = 'liar' | 'witness' | 'nonunit'

/**
 * For each base a = 1, …, n − 1: 'liar' if aⁿ⁻¹ ≡ 1 (mod n), 'witness' if a is a unit with aⁿ⁻¹ ≢ 1,
 * 'nonunit' if gcd(a, n) > 1 (then aⁿ⁻¹ ≢ 1 automatically).
 */
export function fermatStatuses(n: number): FermatStatus[] {
  return Array.from({ length: n - 1 }, (_, i) => {
    const a = i + 1
    if (gcd(a, n) > 1) return 'nonunit'
    return powMod(a, n - 1, n) === 1 ? 'liar' : 'witness'
  })
}

/** Korselt: n composite, squarefree, and p − 1 | n − 1 for every prime p | n. */
export function isCarmichael(n: number): boolean {
  const f = factorize(n)
  if (n < 2 || (f.length === 1 && f[0]![1] === 1)) return false
  return f.every(([p, e]) => e === 1 && (n - 1) % (p - 1) === 0)
}

/** Table T[i][k − 1] = a_iᵏ mod n for the given bases and k = 1, …, K. */
export const powerTable = (bases: number[], n: number, K: number): number[][] => bases.map((a) => Array.from({ length: K }, (_, k) => powMod(a, k + 1, n)))

export interface RsaKey {
  p: number
  q: number
  n: number
  phi: number
  e: number
  d: number
}

/** A toy RSA key from distinct primes p, q and an exponent e coprime to φ(n) = (p − 1)(q − 1); null otherwise. */
export function rsaKey(p: number, q: number, e: number): RsaKey | null {
  const n = p * q
  const ph = (p - 1) * (q - 1)
  const d = inverseMod(e, ph)
  return p === q || d === null ? null : { p, q, n, phi: ph, e, d }
}

/** Recover p and q from n and φ(n): they are the roots of x² − (n − φ + 1)x + n. */
export function factorFromPhi(n: number, ph: number): [number, number] | null {
  const s = n - ph + 1
  const disc = s * s - 4 * n
  if (disc < 0) return null
  const r = Math.round(Math.sqrt(disc))
  if (r * r !== disc) return null
  return [(s - r) / 2, (s + r) / 2]
}
