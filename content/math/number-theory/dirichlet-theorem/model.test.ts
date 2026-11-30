import { describe, expect, it } from 'vitest'
import { abs, mul, sub } from '@/numerics/complex'
import { multiplicativeOrder } from '@/numerics/integers'
import {
  characterGroup,
  characterWalk,
  chiValue,
  classCounter,
  columnSum,
  cyclicFactors,
  digamma,
  EULER_GAMMA,
  innerProduct,
  isPrincipal,
  isReal,
  lAtOne,
  lPartialSum,
  phi,
  primesByClass,
  raceLeadChanges,
  raceSeries,
  realCharacters,
  realCharacterSums,
  realValue,
  sievedPrimes,
  squaresLowerBound,
  units,
} from './model'

const MODULI = [1, 2, 3, 4, 5, 7, 8, 9, 12, 15, 16, 20, 24, 63]

describe('the character group', () => {
  it('has φ(q) characters, the principal one first, and the cyclic factors multiply to φ(q)', () => {
    for (const q of MODULI) {
      const G = characterGroup(q)
      expect(G.characters.length, `q=${q}`).toBe(phi(q))
      expect(cyclicFactors(q).reduce((s, f) => s * f.m, 1)).toBe(phi(q))
      expect(isPrincipal(G.characters[0]!)).toBe(true)
      expect(G.characters.filter(isPrincipal).length).toBe(1)
    }
  })
  it('each character is completely multiplicative, periodic, and zero exactly off the units', () => {
    for (const q of [8, 12, 15, 63]) {
      for (const chi of characterGroup(q).characters) {
        for (let m = 0; m < 2 * q; m++) {
          expect(abs(chiValue(chi, m)) === 0).toBe(units(q).indexOf(m % q) < 0)
          expect(abs(sub(chiValue(chi, m), chiValue(chi, m + q)))).toBe(0)
          for (let n = 0; n < q; n++) expect(abs(sub(chiValue(chi, m * n), mul(chiValue(chi, m), chiValue(chi, n))))).toBeLessThan(1e-12)
        }
      }
    }
  })
  it('the characters are distinct, and orthogonal (rows): ⟨χ, ψ⟩ = δ', () => {
    for (const q of [5, 8, 12, 15, 16, 20]) {
      const G = characterGroup(q)
      G.characters.forEach((chi, i) =>
        G.characters.forEach((psi, j) => {
          const ip = innerProduct(chi, psi)
          expect(Math.abs(ip.re - (i === j ? 1 : 0)) + Math.abs(ip.im), `q=${q} ${i},${j}`).toBeLessThan(1e-12)
        }),
      )
    }
  })
  it('orthogonality (columns): Σ_χ χ̄(a)χ(b) = φ(q)·[a ≡ b] for units a', () => {
    for (const q of [7, 12, 24]) {
      const G = characterGroup(q)
      for (const a of G.units)
        for (let b = 0; b < q; b++) {
          const s = columnSum(G, a, b)
          expect(Math.abs(s.re - (a === b ? G.size : 0)) + Math.abs(s.im)).toBeLessThan(1e-10)
        }
    }
  })
  it('generators: g_i has order m_i, and the characters are determined by their values on them', () => {
    const G = characterGroup(15)
    expect(G.generators.map((x) => x.g)).toEqual([11, 7])
    for (const q of [8, 12, 15, 63]) {
      const H = characterGroup(q)
      for (const { g, m } of H.generators) expect(multiplicativeOrder(g, q)).toBe(m)
      const keys = H.characters.map((chi) => H.generators.map(({ g }) => chi.turns[g]).join(','))
      expect(new Set(keys).size).toBe(H.size)
    }
  })
  it('real characters: χ² = χ₀; counts 2^{r} where r is the number of cyclic factors of even order', () => {
    // mod 8: 4 real characters (the group is ℤ/2 × ℤ/2); mod 7: 2; mod 15: 4; mod 16: 4
    expect([7, 8, 15, 16].map((q) => characterGroup(q).characters.filter(isReal).length)).toEqual([2, 4, 4, 4])
    // the quadratic character mod 7 is the Legendre symbol: squares 1, 2, 4
    const [leg] = realCharacters(characterGroup(7))
    expect([1, 2, 3, 4, 5, 6].map((a) => realValue(leg!, a))).toEqual([1, 1, -1, 1, -1, -1])
  })
  it('the walk of partial sums closes after each period iff χ is non-principal, and |Σ_{n ≤ N} χ(n)| ≤ φ(q)', () => {
    for (const q of [5, 12, 15]) {
      for (const chi of characterGroup(q).characters) {
        const w = characterWalk(chi, 3 * q)
        expect(abs(w[q]!)).toBeCloseTo(isPrincipal(chi) ? phi(q) : 0, 10)
        if (!isPrincipal(chi)) for (const z of w) expect(abs(z)).toBeLessThanOrEqual(phi(q) / 2 + 1e-9)
      }
    }
  })
})

describe('L(1, χ)', () => {
  it('digamma: ψ(1) = −γ, ψ(1/2) = −γ − 2 log 2, ψ(x + 1) = ψ(x) + 1/x', () => {
    expect(digamma(1)).toBeCloseTo(-EULER_GAMMA, 13)
    expect(digamma(0.5)).toBeCloseTo(-EULER_GAMMA - 2 * Math.log(2), 13)
    for (const x of [0.1, 0.37, 2.5, 13]) expect(digamma(x + 1) - digamma(x)).toBeCloseTo(1 / x, 12)
  })
  it('closed forms: π/4 (mod 4), π/(3√3) (mod 3), 2 log((1+√5)/2)/√5 (mod 5)', () => {
    const L = (q: number) => lAtOne(realCharacters(characterGroup(q))[0]!)
    expect(L(4).re).toBeCloseTo(Math.PI / 4, 12)
    expect(L(3).re).toBeCloseTo(Math.PI / (3 * Math.sqrt(3)), 12)
    expect(L(5).re).toBeCloseTo((2 * Math.log((1 + Math.sqrt(5)) / 2)) / Math.sqrt(5), 12)
  })
  it('agrees with the partial sums of the series, within φ(q)/M', () => {
    const M = 200_000
    for (const q of [7, 8, 12, 15]) {
      for (const chi of characterGroup(q).characters) {
        if (isPrincipal(chi)) continue
        expect(abs(sub(lAtOne(chi), lPartialSum(chi, 1, M))), `q=${q}`).toBeLessThan(phi(q) / M)
      }
    }
  })
  it('L(1, χ) ≠ 0 for every non-principal χ mod q ≤ 60, and L(1, χ) > 0 for real χ', () => {
    for (let q = 3; q <= 60; q++) {
      for (const chi of characterGroup(q).characters) {
        if (isPrincipal(chi)) continue
        const L = lAtOne(chi)
        expect(abs(L), `q=${q}`).toBeGreaterThan(0.05)
        if (isReal(chi)) {
          expect(L.re).toBeGreaterThan(0)
          expect(Math.abs(L.im)).toBeLessThan(1e-12)
        }
      }
    }
  })
})

describe('primes in progressions', () => {
  const primes = sievedPrimes(10_000_000)
  it('π(10⁷; q, a) is close to π(10⁷)/φ(q) in every class coprime to q, and the other classes hold at most one prime', () => {
    for (const q of [3, 4, 5, 8, 10, 12]) {
      const byClass = primesByClass(primes, q)
      for (let a = 0; a < q; a++) {
        const n = classCounter(byClass, a)(1e7)
        if (units(q).includes(a)) expect(Math.abs(n / (primes.length / phi(q)) - 1), `q=${q} a=${a}`).toBeLessThan(0.002)
        else expect(n).toBeLessThanOrEqual(1)
      }
    }
  })
  it('π(10⁶; 4, 1) = 39175 and π(10⁶; 4, 3) = 39322 (sum 78497 = π(10⁶) − 1)', () => {
    const byClass = primesByClass(primes, 4)
    expect(classCounter(byClass, 1)(1e6)).toBe(39175)
    expect(classCounter(byClass, 3)(1e6)).toBe(39322)
  })
  it('Chebyshev bias mod 4: the class 3 leads until the prime 26861; mod 3 the class 2 leads throughout up to 10⁷', () => {
    const changes = raceLeadChanges(primes, 4, 1, 3)
    expect(changes[0]).toBe(26861)
    expect(changes.length).toBe(24)
    expect(raceLeadChanges(primes, 3, 1, 2)).toEqual([])
  })
  it('the thinned race series keeps the first lead change mod 4', () => {
    const pts = raceSeries(primes, 4, 1, 3, 1e7)
    expect(pts.length).toBeLessThan(6000)
    expect(pts.find(([x]) => x === 26861)?.[1]).toBe(-1)
    expect(pts.filter(([, y]) => y < 0).length).toBe(raceSeries(primes, 4, 1, 3, 1e7, 1e9).filter(([, y]) => y < 0).length)
  })
})

describe('the real-character argument', () => {
  it('r = χ * 1 is non-negative, at least 1 on squares, and S(x) − 2√x L(1, χ) stays bounded', () => {
    for (const q of [3, 4, 5, 8, 13]) {
      for (const chi of realCharacters(characterGroup(q))) {
        const X = 100_000
        const { r, S } = realCharacterSums(chi, X)
        for (let n = 1; n <= X; n++) expect(r[n]).toBeGreaterThanOrEqual(0)
        for (let m = 1; m * m <= X; m++) expect(r[m * m]).toBeGreaterThanOrEqual(1)
        const L = lAtOne(chi).re
        let worst = 0
        for (let x = 10; x <= X; x += 997) {
          expect(S[x]).toBeGreaterThanOrEqual(squaresLowerBound(x) - 1e-9)
          worst = Math.max(worst, Math.abs(S[x]! - 2 * Math.sqrt(x) * L))
        }
        expect(worst, `q=${q}`).toBeLessThan(6 * phi(q) + 3)
      }
    }
  })
})
