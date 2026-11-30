import { describe, expect, it } from 'vitest'
import { divisors, factorize, isPrime, phi } from '@/numerics/integers'
import {
  dirichletConvolve,
  dirichletInverse,
  divisorCount,
  divisorMainTerm,
  divisorSigma,
  divisorSummatory,
  EULER_GAMMA,
  eulerPhi,
  harmonic,
  hyperbolaPoints,
  identity,
  irreducibleCount,
  irreducibleCountBrute,
  isCompletelyMultiplicative,
  isMultiplicative,
  logTable,
  mangoldt,
  mobius,
  omega,
  one,
  squarefreeCount,
  summatory,
  tablesEqual,
  totientSummatory,
  unit,
} from './model'

const N = 600

describe('the classical functions', () => {
  it('agree with their definitions', () => {
    const d = divisorCount(N)
    const s = divisorSigma(N)
    const ph = eulerPhi(N)
    const mu = mobius(N)
    const L = mangoldt(N)
    for (let n = 1; n <= N; n++) {
      const D = divisors(n)
      const f = n === 1 ? [] : factorize(n)
      expect(d[n]).toBe(D.length)
      expect(s[n]).toBe(D.reduce((a, b) => a + b, 0))
      expect(ph[n]).toBe(phi(n))
      expect(mu[n]).toBe(f.some(([, k]) => k > 1) ? 0 : (-1) ** f.length)
      expect(L[n]).toBeCloseTo(f.length === 1 ? Math.log(f[0]![0]) : 0, 12)
    }
  })
  it('the values quoted for 360: d = 24, σ = 1170, φ = 96, μ = 0, ω = 3', () => {
    expect([divisorCount(360)[360], divisorSigma(360)[360], eulerPhi(360)[360], mobius(360)[360], omega(360)[360]]).toEqual([24, 1170, 96, 0, 3])
  })
  it('d, σ, φ, μ are multiplicative; 1, id, ε are completely multiplicative; d, φ, μ are not completely multiplicative; Λ is not multiplicative', () => {
    const M = 200
    for (const f of [divisorCount(M), divisorSigma(M), eulerPhi(M), mobius(M)]) {
      expect(isMultiplicative(f)).toBe(true)
      expect(isCompletelyMultiplicative(f)).toBe(false)
    }
    for (const f of [one(M), identity(M), unit(M)]) expect(isCompletelyMultiplicative(f)).toBe(true)
    expect(isMultiplicative(mangoldt(M))).toBe(false)
    expect(divisorCount(4)[4]).toBe(3)
    expect(divisorCount(2)[2]! ** 2).toBe(4)
  })
  it('perfect numbers: σ(n) = 2n for 6, 28, 496 and no other n ≤ 600', () => {
    const s = divisorSigma(N)
    const perfect = []
    for (let n = 1; n <= N; n++) if (s[n] === 2 * n) perfect.push(n)
    expect(perfect).toEqual([6, 28, 496])
  })
})

describe('Dirichlet convolution', () => {
  it('is commutative and associative with identity ε', () => {
    const f = divisorCount(N)
    const g = mangoldt(N)
    const h = eulerPhi(N)
    expect(tablesEqual(dirichletConvolve(f, g), dirichletConvolve(g, f))).toBe(true)
    expect(tablesEqual(dirichletConvolve(dirichletConvolve(f, g), h), dirichletConvolve(f, dirichletConvolve(g, h)))).toBe(true)
    expect(tablesEqual(dirichletConvolve(f, unit(N)), f)).toBe(true)
  })
  it('the identities of the text: 1∗1 = d, id∗1 = σ, μ∗1 = ε, φ∗1 = id, μ∗id = φ, Λ∗1 = log, μ∗log = Λ', () => {
    const u = one(N)
    expect(tablesEqual(dirichletConvolve(u, u), divisorCount(N))).toBe(true)
    expect(tablesEqual(dirichletConvolve(identity(N), u), divisorSigma(N))).toBe(true)
    expect(tablesEqual(dirichletConvolve(mobius(N), u), unit(N))).toBe(true)
    expect(tablesEqual(dirichletConvolve(eulerPhi(N), u), identity(N))).toBe(true)
    expect(tablesEqual(dirichletConvolve(mobius(N), identity(N)), eulerPhi(N))).toBe(true)
    expect(tablesEqual(dirichletConvolve(mangoldt(N), u), logTable(N))).toBe(true)
    expect(tablesEqual(dirichletConvolve(mobius(N), logTable(N)), mangoldt(N))).toBe(true)
  })
  it('the inverse of 1 is μ; inverses exist iff f(1) ≠ 0', () => {
    expect(tablesEqual(dirichletInverse(one(N)), mobius(N))).toBe(true)
    const f = divisorCount(N)
    expect(tablesEqual(dirichletConvolve(f, dirichletInverse(f)), unit(N))).toBe(true)
    expect(() => dirichletInverse(mangoldt(N))).toThrow()
  })
  it('the convolution of multiplicative functions is multiplicative (and of completely multiplicative ones need not be completely multiplicative)', () => {
    const M = 200
    expect(isMultiplicative(dirichletConvolve(eulerPhi(M), divisorSigma(M)))).toBe(true)
    expect(isCompletelyMultiplicative(dirichletConvolve(one(M), one(M)))).toBe(false)
  })
  it('|μ| ∗ 1 = 2^ω and Σ_{d² | n} μ(d) = μ(n)²', () => {
    const mu = mobius(N)
    const w = omega(N)
    const absMu = mu.map(Math.abs)
    const c = dirichletConvolve(absMu, one(N))
    for (let n = 1; n <= N; n++) expect(c[n]).toBe(2 ** w[n]!)
    for (let n = 1; n <= N; n++) {
      let s = 0
      for (let d = 1; d * d <= n; d++) if (n % (d * d) === 0) s += mu[d]!
      expect(s).toBe(mu[n]! ** 2)
    }
  })
  it('Dirichlet series multiply: (Σ f(n) n^{-s})(Σ g(n) n^{-s}) = Σ (f∗g)(n) n^{-s}, here ζ(2)² = Σ d(n)/n² and ζ(2)·Σ μ(n)/n² = 1', () => {
    const M = 200000
    const z2 = Math.PI ** 2 / 6
    const d = divisorCount(M)
    const mu = mobius(M)
    let sd = 0
    let smu = 0
    for (let n = M; n >= 1; n--) {
      sd += d[n]! / (n * n)
      smu += mu[n]! / (n * n)
    }
    expect(sd).toBeCloseTo(z2 * z2, 3)
    expect(smu * z2).toBeCloseTo(1, 4)
  })
})

describe('Möbius inversion and its applications', () => {
  it('g = f ∗ 1 iff f = g ∗ μ, for an arbitrary f', () => {
    const f = new Float64Array(N + 1).map((_, n) => (n === 0 ? 0 : Math.sin(n) * n))
    const g = dirichletConvolve(f, one(N))
    expect(tablesEqual(dirichletConvolve(g, mobius(N)), f)).toBe(true)
  })
  it('monic irreducible polynomials over 𝔽_p: the Möbius formula agrees with brute force', () => {
    for (const [p, nMax] of [[2, 10], [3, 6], [5, 4]] as const) for (let n = 1; n <= nMax; n++) expect(irreducibleCountBrute(p, n), `p=${p}, n=${n}`).toBe(irreducibleCount(p, n))
  })
  it('the values quoted: 3 of degree 4 over 𝔽₂, 335 of degree 12 over 𝔽₂, and Σ_{d | n} d I_d = pⁿ', () => {
    expect(irreducibleCount(2, 4)).toBe(3)
    expect(irreducibleCount(2, 12)).toBe(335)
    for (const p of [2, 3, 7]) for (let n = 1; n <= 12; n++) expect(divisors(n).reduce((s, d) => s + d * irreducibleCount(p, d), 0)).toBe(p ** n)
  })
  it('the number of irreducibles of prime degree ℓ is (p^ℓ − p)/ℓ', () => {
    for (const p of [2, 3, 5]) for (const l of [2, 3, 5, 7]) expect(irreducibleCount(p, l)).toBe((p ** l - p) / l)
  })
})

describe('average orders', () => {
  it('the hyperbola method counts the same lattice points as Σ d(n)', () => {
    const D = summatory(divisorCount(5000))
    for (let x = 1; x <= 5000; x++) expect(divisorSummatory(x)).toBe(D[x])
    for (const n of [10, 30, 60]) expect(hyperbolaPoints(n).length).toBe(D[n])
  })
  it('H(x) = log x + γ + O(1/x), with |H(x) − log x − γ| ≤ 1/⌊x⌋ ≤ 2/x', () => {
    for (let x = 1; x <= 3000; x += 0.37) {
      const e = Math.abs(harmonic(x) - Math.log(x) - EULER_GAMMA)
      expect(e).toBeLessThanOrEqual(1 / Math.floor(x) + 1e-12)
      expect(1 / Math.floor(x)).toBeLessThanOrEqual(2 / x)
    }
    expect(harmonic(1e6) - Math.log(1e6) - 1 / 2e6).toBeCloseTo(EULER_GAMMA, 11)
  })
  it('|D(x) − x log x − (2γ − 1)x| stays below √x for 1 ≤ x ≤ 10⁵ (the claim of the figure)', () => {
    let worst = 0
    for (let x = 1; x <= 100000; x++) {
      const r = Math.abs(divisorSummatory(x) - divisorMainTerm(x)) / Math.sqrt(x)
      expect(r).toBeLessThanOrEqual(1)
      worst = Math.max(worst, r)
    }
    expect(worst).toBeLessThan(1.5)
  })
  it('the quoted values: D(100) = 482 and D(10⁶) = 13970034', () => {
    expect(divisorSummatory(100)).toBe(482)
    expect(divisorSummatory(1e6)).toBe(13970034)
  })
  it('Σ φ(n) = (3/π²)x² + O(x log x), checked by two methods', () => {
    const S = summatory(eulerPhi(20000))
    for (const x of [10, 100, 1000, 20000]) expect(totientSummatory(x)).toBe(S[x])
    for (const x of [1000, 20000]) expect(Math.abs(S[x]! - (3 / Math.PI ** 2) * x * x)).toBeLessThan(x * Math.log(x))
  })
  it('Q(x) = (6/π²)x + O(√x): the Möbius formula agrees with a direct count', () => {
    const mu = mobius(20000)
    let q = 0
    for (let x = 1; x <= 20000; x++) {
      if (mu[x] !== 0) q++
      if (x % 997 === 0 || x === 20000) expect(squarefreeCount(x)).toBe(q)
    }
    for (const x of [1e4, 1e6]) expect(Math.abs(squarefreeCount(x) - (6 / Math.PI ** 2) * x)).toBeLessThan(Math.sqrt(x) + 1)
  })
  it('d(n) ≤ 2√n, and d(p) = 2 for primes', () => {
    const d = divisorCount(N)
    for (let n = 1; n <= N; n++) {
      expect(d[n]).toBeLessThanOrEqual(2 * Math.sqrt(n))
      if (isPrime(n)) expect(d[n]).toBe(2)
    }
  })
})
