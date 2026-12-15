/**
 * Integer arithmetic for number-theory models: the division theorem, gcd and Bézout coefficients,
 * residues, inverses and powers modulo n, primality and factorisation by trial division, Euler's φ,
 * multiplicative orders, primitive roots and discrete logarithms, Fibonacci numbers.
 * All inputs are safe integers (|n| < 2^53); products modulo n go through BigInt when they could
 * exceed 2^53. Pure logic, no Vue.
 */

/** Quotient and remainder with 0 ≤ r < |b| (the division theorem), for any integer a and b ≠ 0. */
export function divMod(a: number, b: number): { q: number; r: number } {
  if (b === 0) throw new RangeError('division by zero')
  const m = Math.abs(b)
  const r = ((a % m) + m) % m
  return { q: (a - r) / b, r }
}

/** One line a = q·b + r of the Euclidean algorithm. */
export interface EuclidStep {
  a: number
  b: number
  q: number
  r: number
}

/**
 * The division steps of the Euclidean algorithm on an integer a and b ≥ 1 (the last one has r = 0).
 * The quotients are the partial quotients of the continued fraction of a/b.
 */
export function euclidSteps(a: number, b: number): EuclidStep[] {
  if (!Number.isInteger(a) || !Number.isInteger(b) || b < 1) throw new RangeError('euclidSteps expects an integer a and an integer b ≥ 1')
  const steps: EuclidStep[] = []
  while (b !== 0) {
    const { q, r } = divMod(a, b)
    steps.push({ a, b, q, r })
    ;[a, b] = [b, r]
  }
  return steps
}

export function gcd(a: number, b: number): number {
  a = Math.abs(a)
  b = Math.abs(b)
  while (b !== 0) [a, b] = [b, a % b]
  return a
}

/** d = gcd(a, b) ≥ 0 together with Bézout coefficients: a·x + b·y = d. */
export function extendedGcd(a: number, b: number): { d: number; x: number; y: number } {
  // Invariants: a·x0 + b·y0 = r0 and a·x1 + b·y1 = r1.
  let [r0, r1] = [a, b]
  let [x0, x1] = [1, 0]
  let [y0, y1] = [0, 1]
  while (r1 !== 0) {
    const { q, r } = divMod(r0, r1)
    ;[r0, r1] = [r1, r]
    ;[x0, x1] = [x1, x0 - q * x1]
    ;[y0, y1] = [y1, y0 - q * y1]
  }
  // `+ 0` turns −0 into 0.
  return r0 < 0 ? { d: -r0, x: -x0 + 0, y: -y0 + 0 } : { d: r0, x: x0 + 0, y: y0 + 0 }
}

/** The least non-negative residue of a modulo n ≥ 1. */
export const mod = (a: number, n: number): number => divMod(a, n).r

/** The inverse of a modulo n in {0, …, n − 1}, or null if gcd(a, n) ≠ 1. */
export function inverseMod(a: number, n: number): number | null {
  const { d, x } = extendedGcd(mod(a, n), n)
  if (n === 1) return 0
  return d === 1 ? mod(x, n) : null
}

/** a·b mod n, exact for all safe integers. */
export function mulMod(a: number, b: number, n: number): number {
  const p = a * b
  if (Number.isSafeInteger(p)) return mod(p, n)
  return Number(((BigInt(a) * BigInt(b)) % BigInt(n) + BigInt(n)) % BigInt(n))
}

/** aᵏ mod n for k ≥ 0, by square-and-multiply (right to left). */
export function powMod(a: number, k: number, n: number): number {
  if (n === 1) return 0
  let base = mod(a, n)
  let r = 1
  while (k > 0) {
    if (k % 2 === 1) r = mulMod(r, base, n)
    base = mulMod(base, base, n)
    k = Math.floor(k / 2)
  }
  return r
}

/** The units of ℤ/nℤ: the residues coprime to n. */
export const units = (n: number): number[] => Array.from({ length: n }, (_, k) => k).filter((k) => gcd(k, n) === 1)

/** ⌊√n⌋ for 0 ≤ n < 2⁵³, exact (corrects the rounding of Math.sqrt). */
export function isqrt(n: number): number {
  if (!Number.isInteger(n) || n < 0) throw new RangeError('isqrt expects an integer n ≥ 0')
  let s = Math.floor(Math.sqrt(n))
  while (s * s > n) s--
  while ((s + 1) * (s + 1) <= n) s++
  return s
}

/** Is n a perfect square (n = k² for an integer k)? */
export const isSquare = (n: number): boolean => Number.isInteger(n) && n >= 0 && isqrt(n) ** 2 === n

/** Primality by trial division up to √n. */
export function isPrime(n: number): boolean {
  if (!Number.isInteger(n) || n < 2) return false
  for (let p = 2; p * p <= n; p++) if (n % p === 0) return false
  return true
}

/** Prime factorisation of n ≥ 1 by trial division, as [prime, exponent] pairs in increasing order. */
export function factorize(n: number): [number, number][] {
  if (!Number.isInteger(n) || n < 1) throw new RangeError('factorize expects an integer n ≥ 1')
  const out: [number, number][] = []
  for (let p = 2; p * p <= n; p++) {
    let e = 0
    while (n % p === 0) {
      n /= p
      e++
    }
    if (e > 0) out.push([p, e])
  }
  if (n > 1) out.push([n, 1])
  return out
}

/** The distinct primes dividing n ≥ 1, increasing. */
export const primeDivisors = (n: number): number[] => factorize(n).map(([p]) => p)

/** The positive divisors of n ≥ 1, increasing, by trial division up to √n. */
export function divisors(n: number): number[] {
  const small: number[] = []
  const large: number[] = []
  for (let d = 1; d * d <= n; d++) {
    if (n % d !== 0) continue
    small.push(d)
    if (d * d !== n) large.unshift(n / d)
  }
  return [...small, ...large]
}

/** Euler's φ(n) = n ∏_{p | n} (1 − 1/p), from the factorisation. */
export function phi(n: number): number {
  let r = n
  for (const [p] of factorize(n)) r = (r / p) * (p - 1)
  return r
}

/**
 * The order of a modulo n: the least k ≥ 1 with aᵏ ≡ 1 (mod n), or null if gcd(a, n) ≠ 1. Computed from the
 * factorisation of φ(n): start from φ(n) and remove each prime factor q while a^(k/q) ≡ 1 still holds.
 */
export function multiplicativeOrder(a: number, n: number): number | null {
  if (n === 1) return 1
  if (gcd(mod(a, n), n) !== 1) return null
  let k = phi(n)
  for (const q of primeDivisors(k)) while (k % q === 0 && powMod(a, k / q, n) === 1) k /= q
  return k
}

/** g is a primitive root modulo n: a unit of order φ(n). */
export const isPrimitiveRoot = (g: number, n: number): boolean => multiplicativeOrder(g, n) === phi(n)

/** The least positive primitive root modulo n, or null if there is none. */
export function leastPrimitiveRoot(n: number): number | null {
  for (const g of units(n)) if (isPrimitiveRoot(g, n)) return g
  return null
}

/** The discrete logarithm (index) of a to the base g modulo n: the least i ≥ 0 with gⁱ ≡ a, or null. */
export function discreteLog(a: number, g: number, n: number): number | null {
  const target = mod(a, n)
  let x = 1 % n
  const ord = multiplicativeOrder(g, n)
  if (ord === null) return null
  for (let i = 0; i < ord; i++) {
    if (x === target) return i
    x = mod(x * g, n)
  }
  return null
}

/** Fibonacci numbers F_0 = 0, F_1 = 1, F_{k+1} = F_k + F_{k−1}. */
export function fibonacci(k: number): number {
  let [f0, f1] = [0, 1]
  for (let j = 0; j < k; j++) [f0, f1] = [f1, f0 + f1]
  return f0
}
