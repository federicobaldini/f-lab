/**
 * Arithmetic functions as tables f[1..N] (index 0 unused): the classical functions by sieve, Dirichlet convolution
 * and inverse, Möbius inversion, the divisor summatory function by the hyperbola method, sums of φ, squarefree
 * counts, and irreducible polynomials over 𝔽_p (by the Möbius formula and by brute force). Pure logic, no Vue.
 */
import { divisors, gcd } from '@/numerics/integers'

export { divisors } from '@/numerics/integers'

/** An arithmetic function tabulated on 1..N: t[n] = f(n), t[0] unused (0). */
export type Table = Float64Array

/** The Euler–Mascheroni constant γ = lim (H_n − log n). */
export const EULER_GAMMA = 0.5772156649015329

/** Smallest prime factor of each n ≤ N (spf[1] = 1). */
export function smallestPrimeFactors(N: number): Uint32Array {
  const spf = new Uint32Array(N + 1)
  for (let n = 1; n <= N; n++) spf[n] = n
  for (let p = 2; p * p <= N; p++) if (spf[p] === p) for (let m = p * p; m <= N; m += p) if (spf[m] === m) spf[m] = p
  return spf
}

/**
 * Tabulate the multiplicative function with the given values on prime powers, f(pᵏ) = atPrimePower(p, k),
 * using the smallest-prime-factor sieve: f(n) = f(pᵏ) f(n/pᵏ) with pᵏ ‖ n.
 */
export function multiplicativeTable(N: number, atPrimePower: (p: number, k: number) => number): Table {
  const spf = smallestPrimeFactors(N)
  const t = new Float64Array(N + 1)
  if (N >= 1) t[1] = 1
  for (let n = 2; n <= N; n++) {
    const p = spf[n]!
    let m = n
    let k = 0
    while (m % p === 0) {
      m /= p
      k++
    }
    t[n] = atPrimePower(p, k) * t[m]! + 0 // + 0 turns −0 into 0
  }
  return t
}

export const tabulate = (N: number, f: (n: number) => number): Table => {
  const t = new Float64Array(N + 1)
  for (let n = 1; n <= N; n++) t[n] = f(n)
  return t
}

export const one = (N: number) => tabulate(N, () => 1)
export const identity = (N: number) => tabulate(N, (n) => n)
/** ε(n) = 1 if n = 1, else 0: the identity for Dirichlet convolution. */
export const unit = (N: number) => tabulate(N, (n) => (n === 1 ? 1 : 0))
export const logTable = (N: number) => tabulate(N, (n) => Math.log(n))
/** d(n), the number of divisors. */
export const divisorCount = (N: number) => multiplicativeTable(N, (_p, k) => k + 1)
/** σ_s(n) = Σ_{d | n} dˢ (σ = σ₁). */
export const divisorSigma = (N: number, s = 1) => multiplicativeTable(N, (p, k) => (s === 0 ? k + 1 : (p ** (s * (k + 1)) - 1) / (p ** s - 1)))
export const eulerPhi = (N: number) => multiplicativeTable(N, (p, k) => p ** k - p ** (k - 1))
export const mobius = (N: number) => multiplicativeTable(N, (_p, k) => (k === 1 ? -1 : 0))
/** ω(n), the number of distinct prime factors (additive, not multiplicative). */
export function omega(N: number): Table {
  const spf = smallestPrimeFactors(N)
  const t = new Float64Array(N + 1)
  for (let n = 2; n <= N; n++) {
    const p = spf[n]!
    let m = n
    while (m % p === 0) m /= p
    t[n] = t[m]! + 1
  }
  return t
}
/** Λ(n) = log p if n = pᵏ (k ≥ 1), else 0. */
export function mangoldt(N: number): Table {
  const spf = smallestPrimeFactors(N)
  const t = new Float64Array(N + 1)
  for (let n = 2; n <= N; n++) {
    const p = spf[n]!
    let m = n
    while (m % p === 0) m /= p
    t[n] = m === 1 ? Math.log(p) : 0
  }
  return t
}

/** (f ∗ g)(n) = Σ_{ab = n} f(a) g(b) for n ≤ N, in O(N log N). */
export function dirichletConvolve(f: Table, g: Table, N = Math.min(f.length, g.length) - 1): Table {
  const h = new Float64Array(N + 1)
  for (let a = 1; a <= N; a++) {
    const fa = f[a]!
    if (fa === 0) continue
    for (let b = 1, n = a; n <= N; b++, n += a) h[n] = h[n]! + fa * g[b]!
  }
  return h
}

/** The Dirichlet inverse of f (requires f(1) ≠ 0): g(1) = 1/f(1), g(n) = −(1/f(1)) Σ_{d | n, d < n} f(n/d) g(d). */
export function dirichletInverse(f: Table, N = f.length - 1): Table {
  if (f[1] === 0) throw new RangeError('f(1) = 0: no Dirichlet inverse')
  const g = new Float64Array(N + 1)
  g[1] = 1 / f[1]!
  for (let n = 2; n <= N; n++) {
    let s = 0
    for (const d of divisors(n)) if (d < n) s += f[n / d]! * g[d]!
    g[n] = -s / f[1]!
  }
  return g
}

/** f is multiplicative on 1..N: f(1) = 1 and f(mn) = f(m)f(n) whenever gcd(m, n) = 1 and mn ≤ N. */
export function isMultiplicative(f: Table, tol = 1e-9): boolean {
  const N = f.length - 1
  if (Math.abs(f[1]! - 1) > tol) return false
  for (let m = 2; m <= N; m++) for (let n = m; m * n <= N; n++) if (gcd(m, n) === 1 && Math.abs(f[m * n]! - f[m]! * f[n]!) > tol * Math.max(1, Math.abs(f[m * n]!))) return false
  return true
}

/** f is completely multiplicative on 1..N: f(1) = 1 and f(mn) = f(m)f(n) for all m, n with mn ≤ N. */
export function isCompletelyMultiplicative(f: Table, tol = 1e-9): boolean {
  const N = f.length - 1
  if (Math.abs(f[1]! - 1) > tol) return false
  for (let m = 2; m <= N; m++) for (let n = m; m * n <= N; n++) if (Math.abs(f[m * n]! - f[m]! * f[n]!) > tol * Math.max(1, Math.abs(f[m * n]!))) return false
  return true
}

export const tablesEqual = (f: Table, g: Table, tol = 1e-9): boolean => {
  const N = Math.min(f.length, g.length) - 1
  for (let n = 1; n <= N; n++) if (Math.abs(f[n]! - g[n]!) > tol * Math.max(1, Math.abs(f[n]!))) return false
  return true
}

/** Summatory function: S[x] = Σ_{n ≤ x} f(n) for x = 0..N. */
export function summatory(f: Table): Float64Array {
  const S = new Float64Array(f.length)
  for (let n = 1; n < f.length; n++) S[n] = S[n - 1]! + f[n]!
  return S
}

/** D(x) = Σ_{n ≤ x} d(n), the number of lattice points (a, b) with a, b ≥ 1 and ab ≤ x, by the hyperbola method. */
export function divisorSummatory(x: number): number {
  const r = Math.floor(Math.sqrt(x))
  let s = 0
  for (let a = 1; a <= r; a++) s += Math.floor(x / a)
  return 2 * s - r * r
}

/** Dirichlet's main term x log x + (2γ − 1)x for D(x). */
export const divisorMainTerm = (x: number): number => x * Math.log(x) + (2 * EULER_GAMMA - 1) * x

/** H(x) = Σ_{n ≤ x} 1/n. */
export function harmonic(x: number): number {
  let s = 0
  for (let n = Math.floor(x); n >= 1; n--) s += 1 / n
  return s
}

/** The lattice points (a, b), a, b ≥ 1, ab ≤ N, tagged by the hyperbola-method region: a ≤ √N, b ≤ √N, or both. */
export function hyperbolaPoints(N: number): { a: number; b: number; region: 'left' | 'bottom' | 'square' }[] {
  const r = Math.floor(Math.sqrt(N))
  const out: { a: number; b: number; region: 'left' | 'bottom' | 'square' }[] = []
  for (let a = 1; a <= N; a++)
    for (let b = 1; a * b <= N; b++) out.push({ a, b, region: a <= r && b <= r ? 'square' : a <= r ? 'left' : 'bottom' })
  return out
}

/** Q(x), the number of squarefree n ≤ x, by Q(x) = Σ_{d ≤ √x} μ(d) ⌊x/d²⌋. */
export function squarefreeCount(x: number): number {
  const r = Math.floor(Math.sqrt(x))
  const mu = mobius(Math.max(r, 1))
  let s = 0
  for (let d = 1; d <= r; d++) s += mu[d]! * Math.floor(x / (d * d))
  return s
}

/** Φ(x) = Σ_{n ≤ x} φ(n) by the identity Φ(x) = Σ_{d ≤ x} μ(d) T(⌊x/d⌋), T(m) = m(m + 1)/2. */
export function totientSummatory(x: number): number {
  const mu = mobius(Math.max(x, 1))
  let s = 0
  for (let d = 1; d <= x; d++) {
    const m = Math.floor(x / d)
    s += (mu[d]! * m * (m + 1)) / 2
  }
  return s
}

/** The number of monic irreducible polynomials of degree n over 𝔽_q, (1/n) Σ_{d | n} μ(d) q^{n/d}. */
export function irreducibleCount(q: number, n: number): number {
  const mu = mobius(n)
  let s = 0
  for (const d of divisors(n)) s += mu[d]! * q ** (n / d)
  return s / n
}

/** Remainder of a modulo b over 𝔽_p, b monic; polynomials as coefficient arrays in increasing degree. */
function polyRemMod(a: number[], b: number[], p: number): number[] {
  const r = a.slice()
  const db = b.length - 1
  for (let i = r.length - 1; i >= db; i--) {
    const c = r[i]! % p
    if (c === 0) continue
    for (let j = 0; j <= db; j++) r[i - db + j] = (((r[i - db + j]! - c * b[j]!) % p) + p) % p
  }
  return r.slice(0, db)
}

/** The monic polynomials of degree n over 𝔽_p. */
function monicPolys(p: number, n: number): number[][] {
  const out: number[][] = []
  const total = p ** n
  for (let code = 0; code < total; code++) {
    const c: number[] = []
    let x = code
    for (let i = 0; i < n; i++) {
      c.push(x % p)
      x = Math.floor(x / p)
    }
    c.push(1)
    out.push(c)
  }
  return out
}

/** Count monic irreducible polynomials of degree n over 𝔽_p by trial division by all monic polynomials of degree ≤ n/2. */
export function irreducibleCountBrute(p: number, n: number): number {
  const divisorsByDeg: number[][] = []
  for (let d = 1; 2 * d <= n; d++) divisorsByDeg.push(...monicPolys(p, d))
  return monicPolys(p, n).filter((f) => divisorsByDeg.every((g) => polyRemMod(f, g, p).some((c) => c !== 0))).length
}
