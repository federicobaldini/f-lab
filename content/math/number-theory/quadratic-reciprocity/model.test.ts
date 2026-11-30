import { describe, expect, it } from 'vitest'
import { gcd, isPrime, powMod } from '@/numerics/integers'
import {
  eisensteinSum,
  eulerCriterion,
  gaussLemma,
  isSquareMod,
  jacobi,
  jacobiByFactoring,
  jacobiTrace,
  legendreByDefinition,
  quadraticResidues,
  reciprocityLattice,
  squareRoots,
  twoSquareRepresentations,
  twoSquaresCriterion,
  twoSquaresPrime,
} from './model'

const oddPrimes = (max: number) => Array.from({ length: max }, (_, k) => k).filter((p) => p > 2 && isPrime(p))
const sign = (k: number) => (k % 2 === 0 ? 1 : -1)

describe('quadratic residues and Euler’s criterion', () => {
  it('there are exactly (p − 1)/2 residues modulo an odd prime, each with exactly two square roots', () => {
    for (const p of oddPrimes(400)) {
      const R = quadraticResidues(p)
      expect(R.length, `p=${p}`).toBe((p - 1) / 2)
      for (const a of R) expect(squareRoots(a, p).length).toBe(2)
    }
  })

  it('Euler’s criterion agrees with the definition of the Legendre symbol', () => {
    for (const p of oddPrimes(300)) for (let a = -p; a < 2 * p; a++) expect(eulerCriterion(a, p), `a=${a}, p=${p}`).toBe(legendreByDefinition(a, p))
  })

  it('the Legendre symbol is completely multiplicative in a', () => {
    for (const p of oddPrimes(120))
      for (let a = 0; a < p; a++) for (let b = 0; b < p; b++) expect(eulerCriterion(a * b, p)).toBe(eulerCriterion(a, p) * eulerCriterion(b, p) || 0)
  })

  it('the examples in the text', () => {
    expect(quadraticResidues(13)).toEqual([1, 3, 4, 9, 10, 12])
    expect(quadraticResidues(23)).toEqual([1, 2, 3, 4, 6, 8, 9, 12, 13, 16, 18])
    // Composite moduli: 4 has four square roots mod 15, and the only square unit mod 8 is 1.
    expect(squareRoots(4, 15)).toEqual([2, 7, 8, 13])
    expect(quadraticResidues(15)).toEqual([1, 4])
    expect(quadraticResidues(8)).toEqual([1])
    expect(squareRoots(5, 11)).toEqual([4, 7])
    expect(squareRoots(5, 19)).toEqual([9, 10])
    expect(isSquareMod(3, 103)).toBe(false)
  })
})

describe('the supplements', () => {
  it('(−1/p) = (−1)^((p−1)/2) and (2/p) = (−1)^((p²−1)/8)', () => {
    for (const p of oddPrimes(2000)) {
      expect(eulerCriterion(-1, p)).toBe(sign((p - 1) / 2))
      expect(eulerCriterion(2, p)).toBe(sign((p * p - 1) / 8))
      expect(eulerCriterion(2, p)).toBe(p % 8 === 1 || p % 8 === 7 ? 1 : -1)
    }
  })
})

describe('Gauss’s and Eisenstein’s lemmas', () => {
  it('Gauss: (a/p) = (−1)^μ', () => {
    for (const p of oddPrimes(250))
      for (let a = 1; a < 3 * p; a++) {
        if (a % p === 0) continue
        expect(sign(gaussLemma(a, p).mu), `a=${a}, p=${p}`).toBe(eulerCriterion(a, p))
      }
  })

  it('in the proof, the residues r ≤ p/2 and p − r for r > p/2 are exactly 1, …, (p − 1)/2', () => {
    for (const p of oddPrimes(150))
      for (let a = 1; a < p; a++) {
        const folded = gaussLemma(a, p).residues.map((r) => (r > p / 2 ? p - r : r)).sort((x, y) => x - y)
        expect(folded).toEqual(Array.from({ length: (p - 1) / 2 }, (_, i) => i + 1))
      }
  })

  it('Eisenstein: μ ≡ Σ⌊ka/p⌋ (mod 2) for odd a, but not in general for even a', () => {
    for (const p of oddPrimes(250))
      for (let a = 1; a < 3 * p; a += 2) {
        if (a % p === 0) continue
        expect((eisensteinSum(a, p) - gaussLemma(a, p).mu) % 2, `a=${a}, p=${p}`).toBe(0)
      }
    // a = 2: the sum is 0, while (2/3) = −1.
    expect(eisensteinSum(2, 3)).toBe(0)
    expect(eulerCriterion(2, 3)).toBe(-1)
  })

  it('the worked examples', () => {
    expect(gaussLemma(3, 13)).toEqual({ residues: [3, 6, 9, 12, 2, 5], mu: 2 })
    expect(gaussLemma(5, 13)).toEqual({ residues: [5, 10, 2, 7, 12, 4], mu: 3 })
    expect(eisensteinSum(5, 13)).toBe(5)
  })
})

describe('the reciprocity law', () => {
  it('the lattice count: below + above = (p−1)/2·(q−1)/2, nothing on the diagonal, and the counts are Eisenstein’s sums', () => {
    const P = oddPrimes(120)
    for (const p of P)
      for (const q of P) {
        if (p === q) continue
        const L = reciprocityLattice(p, q)
        expect(L.onDiagonal).toBe(0)
        expect(L.below.length + L.above.length).toBe(((p - 1) / 2) * ((q - 1) / 2))
        expect(L.below.length).toBe(eisensteinSum(q, p))
        expect(L.above.length).toBe(eisensteinSum(p, q))
      }
    const L = reciprocityLattice(11, 7)
    expect([L.below.length, L.above.length]).toEqual([7, 8])
  })

  it('(p/q)(q/p) = (−1)^((p−1)/2·(q−1)/2) for all pairs of distinct odd primes below 500', () => {
    const P = oddPrimes(500)
    for (const p of P)
      for (const q of P) {
        if (p === q) continue
        expect(eulerCriterion(p, q) * eulerCriterion(q, p), `p=${p}, q=${q}`).toBe(sign(((p - 1) / 2) * ((q - 1) / 2)))
      }
  })

  it('(5/p) depends only on p mod 5, and (3/p) only on p mod 12', () => {
    for (const p of oddPrimes(3000)) {
      if (p !== 5) expect(eulerCriterion(5, p)).toBe(p % 5 === 1 || p % 5 === 4 ? 1 : -1)
      if (p !== 3) expect(eulerCriterion(3, p)).toBe(p % 12 === 1 || p % 12 === 11 ? 1 : -1)
    }
  })
})

describe('the Jacobi symbol', () => {
  it('the fast algorithm agrees with the product of Legendre symbols', () => {
    for (let n = 1; n < 700; n += 2) for (let a = -5; a < n + 5; a++) expect(jacobi(a, n), `a=${a}, n=${n}`).toBe(jacobiByFactoring(a, n))
  })

  it('Jacobi reciprocity and supplements for odd coprime m, n', () => {
    for (let m = 1; m < 200; m += 2)
      for (let n = 1; n < 200; n += 2) {
        if (gcd(m, n) !== 1) continue
        expect(jacobi(m, n) * jacobi(n, m)).toBe(sign(((m - 1) / 2) * ((n - 1) / 2)))
      }
    for (let n = 1; n < 2000; n += 2) {
      expect(jacobi(-1, n)).toBe(sign((n - 1) / 2))
      expect(jacobi(2, n)).toBe(sign((n * n - 1) / 8))
    }
  })

  it('(a/n) = −1 forces a to be a non-square mod n, but (a/n) = 1 does not make it a square', () => {
    for (let n = 3; n < 300; n += 2)
      for (let a = 1; a < n; a++) if (gcd(a, n) === 1 && jacobi(a, n) === -1) expect(isSquareMod(a, n)).toBe(false)
    expect(jacobi(2, 15)).toBe(1)
    expect(isSquareMod(2, 15)).toBe(false)
  })

  it('the number of loop steps is at most log₂(a·n) + 1', () => {
    for (let n = 3; n < 3000; n += 2)
      for (let a = 1; a < n; a += 7) {
        const flips = jacobiTrace(a, n).steps.filter((s) => s.rule === 'flip').length
        expect(flips).toBeLessThanOrEqual(Math.log2(a * n) + 1)
      }
  })

  it('the worked examples', () => {
    const t = jacobiTrace(219, 383)
    expect(t.value).toBe(1)
    expect(isSquareMod(219, 383)).toBe(true)
    expect(t.steps.map((s) => s.rule)).toEqual(['flip', 'reduce', 'two', 'two', 'flip', 'reduce', 'two', 'flip', 'reduce', 'two', 'flip', 'reduce', 'end'])
    expect(t.steps.filter((s) => s.sign === -1).length).toBe(4)
    expect(jacobi(1001, 9907)).toBe(-1)
    expect(eulerCriterion(1001, 9907)).toBe(-1)
    expect(jacobi(3, 103)).toBe(-1)
    for (const p of [103, 383, 1009, 9907]) expect(isPrime(p)).toBe(true)
  })

  it('Euler’s criterion as a compositeness test: E(n) is all units iff n is prime, else at most half', () => {
    for (let n = 3; n < 1500; n += 2) {
      let units = 0
      let inE = 0
      for (let a = 1; a < n; a++) {
        if (gcd(a, n) !== 1) continue
        units++
        const v = powMod(a, (n - 1) / 2, n)
        if (v === (jacobi(a, n) + n) % n) inE++
      }
      if (isPrime(n)) expect(inE).toBe(units)
      else expect(2 * inE, `n=${n}`).toBeLessThanOrEqual(units)
    }
    // The Carmichael number 561: 5 is a witness, 2 is not.
    expect(powMod(5, 280, 561)).toBe(67)
    expect(jacobi(2, 561)).toBe(1)
    expect(powMod(2, 280, 561)).toBe(1)
  })
})

describe('sums of two squares', () => {
  it('every prime p ≡ 1 (mod 4) is x² + y², found by Thue’s lemma', () => {
    for (const p of oddPrimes(20000)) {
      if (p % 4 !== 1) continue
      const [x, y] = twoSquaresPrime(p)
      expect(x * x + y * y).toBe(p)
    }
    expect(twoSquaresPrime(1009)).toEqual([28, 15])
    expect((469 * 469) % 1009).toBe(1008)
  })

  it('the criterion agrees with a search for n ≤ 5000', () => {
    for (let n = 1; n <= 5000; n++) expect(twoSquaresCriterion(n), `n=${n}`).toBe(twoSquareRepresentations(n).length > 0)
    expect(twoSquareRepresentations(65)).toEqual([
      [8, 1],
      [7, 4],
    ])
    expect(twoSquareRepresentations(21)).toEqual([])
  })
})
