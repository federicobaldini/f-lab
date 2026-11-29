import { describe, expect, it } from 'vitest'
import {
  divMod,
  euclidSteps,
  extendedGcd,
  factorize,
  fibonacci,
  gcd,
  hIrreducible,
  isPrime,
  latticeSolutions,
  sieve,
  sieveState,
  squareTiling,
} from './model'
import { primesUpTo } from '@/numerics/primes'

describe('division theorem', () => {
  it('gives 0 ≤ r < |b| and a = qb + r for all signs', () => {
    for (let a = -30; a <= 30; a++)
      for (const b of [-7, -3, -1, 1, 2, 5, 9]) {
        const { q, r } = divMod(a, b)
        expect(Number.isInteger(q)).toBe(true)
        expect(a).toBe(q * b + r)
        expect(r >= 0 && r < Math.abs(b)).toBe(true)
      }
    expect(divMod(-7, 3)).toEqual({ q: -3, r: 2 })
    expect(() => divMod(1, 0)).toThrow()
  })
})

describe('Euclidean algorithm', () => {
  it('the example in the text: 1071 and 462', () => {
    const s = euclidSteps(1071, 462)
    expect(s.map((t) => [t.a, t.q, t.b, t.r])).toEqual([
      [1071, 2, 462, 147],
      [462, 3, 147, 21],
      [147, 7, 21, 0],
    ])
    expect(extendedGcd(1071, 462)).toEqual({ d: 21, x: -3, y: 7 })
    expect(extendedGcd(252, 198)).toEqual({ d: 18, x: 4, y: -5 }) // exercise 1
  })
  it('ends with remainder 0, and the last divisor is the gcd', () => {
    for (let a = 1; a <= 120; a++)
      for (let b = 1; b <= 120; b++) {
        const s = euclidSteps(a, b)
        expect(s.at(-1)!.r).toBe(0)
        expect(s.at(-1)!.b).toBe(gcd(a, b))
        // Every common divisor of a and b divides the gcd.
        for (let c = 1; c <= Math.min(a, b); c++) if (a % c === 0 && b % c === 0) expect(gcd(a, b) % c).toBe(0)
      }
  })
  it('extended Euclid returns Bézout coefficients, including signs and zeros', () => {
    for (let a = -40; a <= 40; a++)
      for (let b = -40; b <= 40; b++) {
        const { d, x, y } = extendedGcd(a, b)
        expect(d).toBe(gcd(a, b))
        expect(a * x + b * y).toBe(d)
      }
  })
  it('the Fibonacci bound: n steps with a > b ≥ 1 force b ≥ F(n+1) and a ≥ F(n+2), sharply', () => {
    for (let a = 2; a <= 400; a++)
      for (let b = 1; b < a; b++) {
        const n = euclidSteps(a, b).length
        expect(b).toBeGreaterThanOrEqual(fibonacci(n + 1))
        expect(a).toBeGreaterThanOrEqual(fibonacci(n + 2))
      }
    for (let n = 1; n <= 40; n++) {
      const s = euclidSteps(fibonacci(n + 2), fibonacci(n + 1))
      expect(s.length).toBe(n)
      expect(s.slice(0, -1).every((t) => t.q === 1)).toBe(true)
    }
    expect(euclidSteps(89, 55).length).toBe(9)
    expect(squareTiling(89, 55).length).toBe(10) // exercise: 8 quotients 1 and a last quotient 2
    const fib = euclidSteps(233, 144)
    expect(fib.length).toBe(11) // the Fibonacci preset in the figure
    expect([...new Set(squareTiling(233, 144).map((t) => t.size))]).toEqual([144, 89, 55, 34, 21, 13, 8, 5, 3, 2, 1])
    expect(euclidSteps(1071, 462).map((t) => t.q)).toEqual([2, 3, 7]) // 1071/462 = [2; 3, 7]
  })
  it('Lamé: the number of steps is at most 5 × (decimal digits of b)', () => {
    for (let a = 2; a <= 3000; a++)
      for (let b = 1; b < a; b += 7) expect(euclidSteps(a, b).length).toBeLessThanOrEqual(5 * String(b).length)
    // F(n+1) ≥ φ^(n−1), the inequality behind it.
    const phi = (1 + Math.sqrt(5)) / 2
    for (let n = 1; n <= 70; n++) expect(fibonacci(n + 1)).toBeGreaterThanOrEqual(phi ** (n - 1) * (1 - 1e-12))
  })
})

describe('square tiling', () => {
  const inside = (t: { x: number; y: number; size: number }, a: number, b: number) =>
    t.x >= 0 && t.y >= 0 && t.x + t.size <= a && t.y + t.size <= b
  const overlap = (s: { x: number; y: number; size: number }, t: { x: number; y: number; size: number }) =>
    s.x < t.x + t.size && t.x < s.x + s.size && s.y < t.y + t.size && t.y < s.y + s.size
  it('tiles the rectangle exactly, with one square per unit of quotient', () => {
    for (let a = 1; a <= 40; a++)
      for (let b = 1; b <= 40; b++) {
        const tiles = squareTiling(a, b)
        expect(tiles.reduce((s, t) => s + t.size ** 2, 0)).toBe(a * b)
        expect(tiles.every((t) => inside(t, a, b))).toBe(true)
        for (let i = 0; i < tiles.length; i++) for (let j = i + 1; j < tiles.length; j++) expect(overlap(tiles[i]!, tiles[j]!)).toBe(false)
        // Same quotients as the algorithm on (max, min); a < b only swaps the roles of the sides.
        const steps = euclidSteps(Math.max(a, b), Math.min(a, b))
        expect(tiles.length).toBe(steps.reduce((s, t) => s + t.q, 0))
        expect(Math.min(...tiles.map((t) => t.size))).toBe(gcd(a, b))
      }
  })
})

describe('linear Diophantine equations', () => {
  it('solutions in a window match brute force, and exist iff gcd(a, b) | n', () => {
    const L = 12
    for (const [a, b] of [[6, 4], [3, 5], [9, 6], [7, 0], [0, 4], [8, 8], [-4, 6]] as const)
      for (let n = -20; n <= 20; n++) {
        const brute: { x: number; y: number }[] = []
        for (let x = -L; x <= L; x++) for (let y = -L; y <= L; y++) if (a * x + b * y === n) brute.push({ x, y })
        brute.sort((p, q) => p.x - q.x || p.y - q.y)
        const got = latticeSolutions(a, b, n, L).sort((p, q) => p.x - q.x || p.y - q.y)
        expect(got).toEqual(brute)
        if (n % gcd(a, b) !== 0) expect(got).toEqual([])
      }
  })
  it('consecutive solutions differ by (b/d, −a/d)', () => {
    const s = latticeSolutions(6, 4, 10, 30)
    for (let k = 1; k < s.length; k++) expect([s[k]!.x - s[k - 1]!.x, s[k]!.y - s[k - 1]!.y]).toEqual([2, -3])
  })
  it('the values a·x + b·y over the integers are exactly the multiples of gcd(a, b)', () => {
    const values = new Set<number>()
    for (let x = -20; x <= 20; x++) for (let y = -20; y <= 20; y++) values.add(6 * x + 15 * y)
    for (const v of values) expect(Math.abs(v % 3)).toBe(0)
    for (let m = -30; m <= 30; m += 3) expect(values.has(m)).toBe(true)
  })
})

describe('primes', () => {
  it('the sieve with passes only for p ≤ √N agrees with trial division', () => {
    for (const N of [2, 3, 10, 48, 49, 50, 400, 2000]) {
      const s = sieve(N)
      for (let n = 2; n <= N; n++) {
        expect(s[n] === 0).toBe(isPrime(n))
        if (s[n] !== 0) expect(s[n]).toBe(factorize(n)[0]![0]) // crossed by its smallest prime factor
      }
    }
    expect(primesUpTo(100).length).toBe(25)
    expect(primesUpTo(400).length).toBe(78)
  })
  it('the stepped sieve certifies only primes, and certifies all of them after the last pass', () => {
    for (const N of [10, 49, 120, 400]) {
      const total = sieveState(N, 99).totalPasses
      for (let k = 0; k <= total; k++) {
        const s = sieveState(N, k)
        for (const c of s.cells) {
          if (c.status === 'prime') expect(isPrime(c.n)).toBe(true)
          if (c.status === 'crossed') expect(isPrime(c.n)).toBe(false)
        }
        expect(s.next * s.next > N).toBe(k === total)
      }
      const last = sieveState(N, total)
      expect(last.finished).toBe(true)
      expect(last.cells.filter((c) => c.status === 'prime').length).toBe(primesUpTo(N).length)
      expect(last.cells.some((c) => c.status === 'open')).toBe(false)
    }
    expect(sieveState(400, 99).done).toEqual([2, 3, 5, 7, 11, 13, 17, 19])
  })
  it('a composite n has a prime factor ≤ √n', () => {
    for (let n = 4; n <= 5000; n++) if (!isPrime(n)) expect(factorize(n)[0]![0] ** 2).toBeLessThanOrEqual(n)
  })
  it('factorisations multiply back and use primes in increasing order', () => {
    for (let n = 1; n <= 3000; n++) {
      const f = factorize(n)
      expect(f.reduce((m, [p, e]) => m * p ** e, 1)).toBe(n)
      expect(f.every(([p], i) => isPrime(p) && (i === 0 || p > f[i - 1]![0]))).toBe(true)
    }
  })
  it('Euclid numbers: 2·3·5·7·11 + 1 is prime, 2·3·5·7·11·13 + 1 = 59·509 is not', () => {
    expect(isPrime(2 * 3 * 5 * 7 * 11 + 1)).toBe(true)
    expect(2 * 3 * 5 * 7 * 11 * 13 + 1).toBe(30031)
    expect(factorize(30031)).toEqual([[59, 1], [509, 1]])
  })
  it('(m+1)! + 2, …, (m+1)! + (m+1) are m consecutive composites', () => {
    for (let m = 1; m <= 9; m++) {
      let f = 1
      for (let k = 2; k <= m + 1; k++) f *= k
      for (let j = 2; j <= m + 1; j++) expect(isPrime(f + j)).toBe(false)
    }
  })
})

describe('the monoid 1 + 4ℕ', () => {
  it('441 = 9·49 = 21·21 with all three factors irreducible in it', () => {
    expect(9 * 49).toBe(441)
    expect(21 * 21).toBe(441)
    for (const n of [9, 21, 49]) expect(hIrreducible(n)).toBe(true)
    expect(hIrreducible(45)).toBe(false) // 45 = 5·9
    expect(hIrreducible(5)).toBe(true)
  })
})
