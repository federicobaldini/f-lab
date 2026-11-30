import { describe, expect, it } from 'vitest'
import { gcd, isPrime, units } from '@/numerics/integers'
import { factorFromPhi, factorialMod, fermatStatuses, isCarmichael, mulMod, phi, powMod, powModSteps, powerTable, rsaKey } from './model'

describe('Euler’s φ', () => {
  it('matches the count of units, and is multiplicative on coprime arguments', () => {
    for (let n = 1; n <= 300; n++) expect(phi(n), `n=${n}`).toBe(units(n).length || 1)
    for (let m = 1; m <= 40; m++) for (let n = 1; n <= 40; n++) if (gcd(m, n) === 1) expect(phi(m * n)).toBe(phi(m) * phi(n))
  })
  it('Gauss: Σ_{d | n} φ(d) = n', () => {
    for (let n = 1; n <= 500; n++) {
      let s = 0
      for (let d = 1; d <= n; d++) if (n % d === 0) s += phi(d)
      expect(s).toBe(n)
    }
  })
  it('φ(p^k) = p^k − p^{k−1}; φ(360) = 96', () => {
    expect(phi(81)).toBe(54)
    expect(phi(360)).toBe(96)
  })
})

describe('square-and-multiply', () => {
  it('agrees with BigInt exponentiation and uses at most 2⌊log₂ k⌋ multiplications', () => {
    for (const [a, k, n] of [[7, 2026, 10], [2, 340, 341], [123456, 789012, 999983], [3, 0, 7], [5, 1, 13]] as const) {
      const r = powModSteps(a, k, n)
      expect(r.value).toBe(Number(BigInt(a) ** BigInt(k) % BigInt(n)))
      expect(r.multiplications).toBeLessThanOrEqual(k > 0 ? 2 * Math.floor(Math.log2(k)) : 0)
    }
  })
  it('mulMod is exact beyond 2^53', () => {
    const n = 2 ** 40 + 15
    expect(mulMod(n - 1, n - 1, n)).toBe(1)
  })
  it('7^2026 ends in 9', () => {
    expect(powMod(7, 2026, 10)).toBe(9)
  })
})

describe('Euler and Fermat', () => {
  it('a^φ(n) ≡ 1 for every unit, for n ≤ 200', () => {
    for (let n = 2; n <= 200; n++) for (const a of units(n)) expect(powMod(a, phi(n), n)).toBe(1)
  })
  it('a^p ≡ a (mod p) for all a, p prime', () => {
    for (let p = 2; p < 100; p++) if (isPrime(p)) for (let a = 0; a < 3 * p; a++) expect(powMod(a, p, p)).toBe(a % p)
  })
  it('the power table: column φ(n) is all ones, and each row is periodic with period dividing φ(n)', () => {
    const n = 21
    const U = units(n)
    const T = powerTable(U, n, 2 * phi(n))
    for (const row of T) {
      expect(row[phi(n) - 1]).toBe(1)
      for (let k = 0; k < phi(n); k++) expect(row[k + phi(n)]).toBe(row[k])
    }
  })
  it('341 = 11 · 31 passes the base-2 test but not base 3', () => {
    expect(powMod(2, 340, 341)).toBe(1)
    expect(341).toBe(11 * 31)
    expect(powMod(3, 340, 341)).not.toBe(1)
  })
})

describe('figure caption', () => {
  it('modulo 15 every unit satisfies a⁴ ≡ 1, although φ(15) = 8', () => {
    expect(phi(15)).toBe(8)
    for (const a of units(15)) expect(powMod(a, 4, 15)).toBe(1)
    expect(units(15).some((a) => powMod(a, 2, 15) !== 1)).toBe(true)
  })
})

describe('Wilson', () => {
  it('(n − 1)! ≡ −1 (mod n) iff n is prime; (n − 1)! ≡ 0 for composite n > 4; 3! ≡ 2 (mod 4)', () => {
    for (let n = 2; n <= 400; n++) {
      const f = factorialMod(n)
      expect(f === n - 1, `n=${n}`).toBe(isPrime(n))
      if (!isPrime(n) && n > 4) expect(f).toBe(0)
    }
    expect(factorialMod(4)).toBe(2)
  })
})

describe('Fermat test and Carmichael numbers', () => {
  it('Korselt’s criterion agrees with brute force up to 3000', () => {
    const brute: number[] = []
    for (let n = 3; n <= 3000; n++) {
      if (isPrime(n)) continue
      if (fermatStatuses(n).every((s) => s !== 'witness')) brute.push(n)
      expect(isCarmichael(n), `n=${n}`).toBe(brute.at(-1) === n)
    }
    expect(brute).toEqual([561, 1105, 1729, 2465, 2821])
  })
  it('if a composite n has one witness, at least half of the units are witnesses', () => {
    for (let n = 4; n <= 1500; n++) {
      if (isPrime(n) || isCarmichael(n)) continue
      const s = fermatStatuses(n)
      const liars = s.filter((x) => x === 'liar').length
      const witnesses = s.filter((x) => x === 'witness').length
      expect(witnesses, `n=${n}`).toBeGreaterThanOrEqual(liars)
    }
  })
  it('figure presets: counts of liars', () => {
    const liars = (n: number) => fermatStatuses(n).filter((x) => x === 'liar').length
    expect(liars(341)).toBe(100)
    expect(liars(561)).toBe(phi(561))
    expect(phi(561)).toBe(320)
    expect(liars(97)).toBe(96)
  })
})

describe('RSA', () => {
  it('decryption inverts encryption for every message, including those not coprime to n', () => {
    const key = rsaKey(61, 53, 17)!
    expect(key).toMatchObject({ n: 3233, phi: 3120, d: 2753 })
    for (let m = 0; m < key.n; m++) expect(powMod(powMod(m, key.e, key.n), key.d, key.n)).toBe(m)
  })
  it('rejects exponents not coprime to φ(n)', () => {
    expect(rsaKey(61, 53, 3)).toBeNull()
  })
  it('knowing φ(n) factors n', () => {
    expect(factorFromPhi(3233, 3120)).toEqual([53, 61])
  })
})

describe('exercises', () => {
  it('3^1000 ≡ 1 (mod 100); (6!)² ≡ −1 (mod 13); 1729 satisfies Korselt; 17 · 2753 ≡ 1 (mod 3120)', () => {
    expect(phi(100)).toBe(40)
    expect(powMod(3, 1000, 100)).toBe(1)
    expect(720 % 13).toBe(5)
    expect((5 * 5) % 13).toBe(12)
    expect(isCarmichael(1729)).toBe(true)
    expect(17 * 2753).toBe(15 * 3120 + 1)
  })
  it('a 2048-bit exponent needs at most 2 · 2047 = 4094 products', () => {
    expect(2 * 2047).toBe(4094)
  })
})

