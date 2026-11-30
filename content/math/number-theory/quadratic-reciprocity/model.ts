/**
 * Quadratic reciprocity: quadratic residues, Euler's criterion, Gauss's and Eisenstein's lemmas, the lattice-point
 * count behind the reciprocity law, the Jacobi symbol with its fast algorithm, and sums of two squares.
 * Inputs are safe integers (moduli below about 9·10⁷, so that products stay exact). Pure logic, no Vue.
 */
import { factorize, gcd, mod, powMod } from '@/numerics/integers'

export type Sign = -1 | 0 | 1

/** The squares x² mod n of the units x, sorted: the quadratic residues modulo n (for n = 1, [0]). */
export function quadraticResidues(n: number): number[] {
  const s = new Set<number>()
  for (let x = 0; x < n; x++) if (gcd(x, n) === 1) s.add(mod(x * x, n))
  return [...s].sort((a, b) => a - b)
}

/** The solutions x ∈ {0, …, n − 1} of x² ≡ a (mod n), by search. */
export function squareRoots(a: number, n: number): number[] {
  const t = mod(a, n)
  const out: number[] = []
  for (let x = 0; x < n; x++) if (mod(x * x, n) === t) out.push(x)
  return out
}

/** a is a square modulo n: x² ≡ a has a solution (by search). */
export const isSquareMod = (a: number, n: number): boolean => squareRoots(a, n).length > 0

/** Euler's criterion: a^((p−1)/2) mod p, written as −1, 0 or 1. For an odd prime p this is the Legendre symbol. */
export function eulerCriterion(a: number, p: number): Sign {
  const v = powMod(a, (p - 1) / 2, p)
  return v === 0 ? 0 : v === 1 ? 1 : v === p - 1 ? -1 : (NaN as Sign)
}

/** The Legendre symbol (a/p) for an odd prime p, from its definition: 0 if p | a, 1 if a is a square mod p, else −1. */
export function legendreByDefinition(a: number, p: number): Sign {
  if (mod(a, p) === 0) return 0
  return isSquareMod(a, p) ? 1 : -1
}

/**
 * Gauss's lemma data for an odd prime p and p ∤ a: the least positive residues of a, 2a, …, ((p − 1)/2)a, and
 * μ, the number of them that exceed p/2. Gauss's lemma says (a/p) = (−1)^μ.
 */
export function gaussLemma(a: number, p: number): { residues: number[]; mu: number } {
  const h = (p - 1) / 2
  const residues = Array.from({ length: h }, (_, i) => mod((i + 1) * a, p))
  return { residues, mu: residues.filter((r) => r > p / 2).length }
}

/** Eisenstein's sum Σ_{k=1}^{(p−1)/2} ⌊ka/p⌋. For odd a with p ∤ a, (a/p) = (−1)^sum. */
export function eisensteinSum(a: number, p: number): number {
  let s = 0
  for (let k = 1; k <= (p - 1) / 2; k++) s += Math.floor((k * a) / p)
  return s
}

/**
 * The lattice points (x, y) with 0 < x < p/2 and 0 < y < q/2, for distinct odd primes p and q, split by the
 * diagonal y = qx/p: `below` (y < qx/p, counted column by column by Eisenstein's sum for (q/p)) and `above`
 * (y > qx/p, counted row by row by the sum for (p/q)). No point lies on the diagonal.
 */
export function reciprocityLattice(p: number, q: number): { below: [number, number][]; above: [number, number][]; onDiagonal: number } {
  const below: [number, number][] = []
  const above: [number, number][] = []
  let onDiagonal = 0
  for (let x = 1; x <= (p - 1) / 2; x++)
    for (let y = 1; y <= (q - 1) / 2; y++) {
      const c = p * y - q * x
      if (c < 0) below.push([x, y])
      else if (c > 0) above.push([x, y])
      else onDiagonal++
    }
  return { below, above, onDiagonal }
}

/** One step of the Jacobi-symbol algorithm, recording the pair (a/n) before the step and the rule applied. */
export interface JacobiStep {
  a: number
  n: number
  rule: 'reduce' | 'two' | 'flip' | 'end'
  /** The sign picked up by this step (1 or −1). */
  sign: 1 | -1
}

/**
 * The Jacobi symbol (a/n) for odd n ≥ 1, by the Euclid-like algorithm: reduce a mod n, take out factors of 2 with
 * the supplement (2/n) = (−1)^((n²−1)/8), and flip with reciprocity (a/n) = (−1)^((a−1)/2·(n−1)/2)(n/a) for odd
 * coprime a, n. No factorisation is needed. Returns the value and the steps.
 */
export function jacobiTrace(a0: number, n0: number): { value: Sign; steps: JacobiStep[] } {
  if (n0 < 1 || n0 % 2 === 0) throw new RangeError('n must be odd and positive')
  const steps: JacobiStep[] = []
  let a = a0
  let n = n0
  let s: 1 | -1 = 1
  for (;;) {
    const r = mod(a, n)
    if (r !== a) {
      steps.push({ a, n, rule: 'reduce', sign: 1 })
      a = r
    }
    if (a <= 1 || n === 1) {
      steps.push({ a, n, rule: 'end', sign: 1 })
      return { value: a === 0 && n > 1 ? 0 : s, steps }
    }
    if (a % 2 === 0) {
      const t: 1 | -1 = n % 8 === 3 || n % 8 === 5 ? -1 : 1
      steps.push({ a, n, rule: 'two', sign: t })
      s = (s * t) as 1 | -1
      a /= 2
      continue
    }
    const t: 1 | -1 = a % 4 === 3 && n % 4 === 3 ? -1 : 1
    steps.push({ a, n, rule: 'flip', sign: t })
    s = (s * t) as 1 | -1
    ;[a, n] = [n, a]
  }
}

/** The Jacobi symbol (a/n) for odd n ≥ 1 by the fast algorithm. */
export const jacobi = (a: number, n: number): Sign => jacobiTrace(a, n).value

/** The Jacobi symbol from its definition: the product of Legendre symbols (a/p)^e over pᵉ ‖ n (Euler's criterion). */
export function jacobiByFactoring(a: number, n: number): Sign {
  let v = 1
  for (const [p, e] of factorize(n)) v *= eulerCriterion(a, p) ** e
  return (v || 0) as Sign
}

/** A representation p = x² + y² with 0 < y ≤ x, of a prime p ≡ 1 (mod 4), through Thue's lemma. */
export function twoSquaresPrime(p: number): [number, number] {
  // a with a² ≡ −1: a = c^((p−1)/4) for any non-residue c.
  let c = 2
  while (eulerCriterion(c, p) !== -1) c++
  const a = powMod(c, (p - 1) / 4, p)
  // Thue: some 0 < |y| ≤ ⌊√p⌋ has |ay mod p| (centred) ≤ ⌊√p⌋.
  const r = Math.floor(Math.sqrt(p))
  for (let y = 1; y <= r; y++) {
    let x = mod(a * y, p)
    if (x > p / 2) x = p - x
    if (x <= r && x * x + y * y === p) return x >= y ? [x, y] : [y, x]
  }
  throw new Error(`no representation found for ${p}`)
}

/** All representations n = x² + y² with x ≥ y ≥ 0 (by search). */
export function twoSquareRepresentations(n: number): [number, number][] {
  const out: [number, number][] = []
  for (let y = 0; 2 * y * y <= n; y++) {
    const x = Math.round(Math.sqrt(n - y * y))
    if (x * x + y * y === n) out.push([x, y])
  }
  return out
}

/** The criterion: n ≥ 1 is a sum of two squares iff every prime q ≡ 3 (mod 4) divides n to an even power. */
export const twoSquaresCriterion = (n: number): boolean => factorize(n).every(([q, e]) => q % 4 !== 3 || e % 2 === 0)
