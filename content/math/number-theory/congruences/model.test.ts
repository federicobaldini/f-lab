import { describe, expect, it } from 'vitest'
import { gcd } from '@/numerics/integers'
import { alternatingBlockSum, alternatingDigitSum, crt, crtTable, digitSum, inverseMod, lcm, mod, solveLinearCongruence, torusWalk, units } from './model'

describe('residues and units', () => {
  it('mod is the least non-negative residue', () => {
    expect(mod(-7, 5)).toBe(3)
    expect(mod(12, 4)).toBe(0)
  })
  it('a is invertible mod n iff gcd(a, n) = 1, and the inverse is correct', () => {
    for (let n = 2; n <= 40; n++) {
      for (let a = 0; a < n; a++) {
        const inv = inverseMod(a, n)
        const brute = Array.from({ length: n }, (_, x) => x).find((x) => (a * x) % n === 1) ?? null
        expect(inv, `${a} mod ${n}`).toBe(brute)
        expect(inv !== null).toBe(gcd(a, n) === 1)
      }
    }
    expect(inverseMod(17, 101)).toBe(6)
  })
  it('ℤ/nℤ is a field iff n is prime', () => {
    for (let n = 2; n <= 50; n++) {
      const prime = Array.from({ length: n - 2 }, (_, k) => k + 2).every((k) => n % k !== 0)
      expect(units(n).length === n - 1).toBe(prime)
    }
  })
})

describe('linear congruences', () => {
  it('ax ≡ b (mod n) has gcd(a, n) solutions if gcd(a, n) | b, none otherwise (brute force)', () => {
    for (let n = 1; n <= 30; n++) {
      for (let a = 0; a < n; a++) {
        for (let b = 0; b < n; b++) {
          const brute = Array.from({ length: n }, (_, x) => x).filter((x) => (a * x - b) % n === 0)
          const { d, solutions } = solveLinearCongruence(a, b, n)
          expect(solutions, `${a}x ≡ ${b} mod ${n}`).toEqual(brute)
          expect(solutions.length).toBe(b % d === 0 ? d : 0)
        }
      }
    }
  })
  it('the exercise: 6x ≡ 4 (mod 10) has x ≡ 4, 9', () => {
    expect(solveLinearCongruence(6, 4, 10).solutions).toEqual([4, 9])
  })
})

describe('Chinese remainder theorem', () => {
  it('coprime moduli: k ↦ (k mod m, k mod n) is a bijection, and crt inverts it', () => {
    for (const [m, n] of [[3, 5], [4, 9], [7, 12], [1, 6]] as const) {
      const seen = new Set(torusWalk(m, n, m * n).map(([i, j]) => `${i},${j}`))
      expect(seen.size).toBe(m * n)
      const T = crtTable(m, n)
      for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) {
        const k = T[i]![j]!
        expect(k % m).toBe(i)
        expect(k % n).toBe(j)
      }
    }
  })
  it('it respects + and ×', () => {
    const [m, n] = [8, 15]
    for (const [x, y] of [[3, 100], [77, 41], [119, 1]] as const) {
      expect([((x + y) % m), ((x + y) % n)]).toEqual([(x % m + y % m) % m, (x % n + y % n) % n])
      expect([((x * y) % m), ((x * y) % n)]).toEqual([((x % m) * (y % m)) % m, ((x % n) * (y % n)) % n])
    }
  })
  it('non-coprime moduli: solvable iff a ≡ b mod gcd, unique mod lcm; the walk visits lcm(m, n) cells', () => {
    for (const [m, n] of [[4, 6], [6, 9], [10, 4]] as const) {
      const visited = new Set(torusWalk(m, n, m * n).map(([i, j]) => `${i},${j}`))
      expect(visited.size).toBe(lcm(m, n))
      for (let a = 0; a < m; a++) for (let b = 0; b < n; b++) {
        const r = crt(a, m, b, n)
        const brute = Array.from({ length: lcm(m, n) }, (_, x) => x).filter((x) => x % m === a && x % n === b)
        expect(r === null ? [] : [r.x]).toEqual(brute)
        expect(r !== null).toBe((a - b) % gcd(m, n) === 0)
      }
    }
  })
  it('the classical example: x ≡ 2 (3), 3 (5), 2 (7) gives 23 mod 105', () => {
    const s = crt(2, 3, 3, 5)!
    expect(crt(s.x, s.modulus, 2, 7)).toEqual({ x: 23, modulus: 105 })
  })
})

describe('divisibility tests', () => {
  it('digit sums are congruent mod 9, alternating sums mod 11, block sums mod 1001', () => {
    for (const n of [0, 7, 99, 1234567, 987654321, 2 ** 40]) {
      expect(mod(digitSum(n) - n, 9)).toBe(0)
      expect(mod(alternatingDigitSum(n) - n, 11)).toBe(0)
      expect(mod(alternatingBlockSum(n) - n, 1001)).toBe(0)
    }
  })
  it('casting out nines: 1234 · 5678 = 7006652 passes, and so does the transposed 7060652', () => {
    expect(1234 * 5678).toBe(7006652)
    const check = mod(digitSum(1234), 9) * mod(digitSum(5678), 9)
    expect(mod(check, 9)).toBe(mod(digitSum(7006652), 9))
    expect(mod(digitSum(7060652), 9)).toBe(mod(digitSum(7006652), 9))
    expect(mod(alternatingDigitSum(7060652) - alternatingDigitSum(7006652), 11)).not.toBe(0)
  })
  it('1001 = 7 · 11 · 13', () => {
    expect(7 * 11 * 13).toBe(1001)
  })
})

describe('exercises', () => {
  it('23⁻¹ ≡ 47 (mod 60)', () => {
    expect(inverseMod(23, 60)).toBe(47)
    expect(47 * 23 - 18 * 60).toBe(1)
  })
  it('no n ≡ 7 (mod 8) is a sum of three squares', () => {
    const squares = new Set(Array.from({ length: 8 }, (_, x) => (x * x) % 8))
    expect([...squares].sort()).toEqual([0, 1, 4])
    for (const a of squares) for (const b of squares) for (const c of squares) expect((a + b + c) % 8).not.toBe(7)
  })
  it('x ≡ 5 (mod 6), x ≡ 2 (mod 9) gives 11 mod 18; the walk on 6 × 9 visits 18 cells', () => {
    expect(crt(5, 6, 2, 9)).toEqual({ x: 11, modulus: 18 })
    expect(new Set(torusWalk(6, 9, 54).map(([i, j]) => `${i},${j}`)).size).toBe(18)
  })
  it('n⁵ ≡ n (mod 30)', () => {
    for (let n = -50; n <= 50; n++) expect(mod(n ** 5 - n, 30)).toBe(0)
  })
  it('Sunzi via Bézout: 2·3 − 1·5 = 1 gives 8 (mod 15); 1·15 − 2·7 = 1 gives −82 ≡ 23 (mod 105)', () => {
    expect(2 * -5 + 3 * 6).toBe(8)
    expect(8 * -14 + 2 * 15).toBe(-82)
    expect(mod(-82, 105)).toBe(23)
  })
})
