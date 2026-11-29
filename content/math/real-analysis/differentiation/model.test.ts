import { describe, expect, it } from 'vitest'
import {
  dyadicSlopes,
  solveOnGrid,
  stolzF,
  stolzFPrime,
  stolzG,
  stolzGPrime,
  takagi,
  weierstrass,
  xSquaredSin,
  xSquaredSinPrime,
  zoomPresets,
} from './model'

const central = (f: (x: number) => number, x: number, h = 1e-6) => (f(x + h) - f(x - h)) / (2 * h)

describe('Takagi function', () => {
  it('known values: T(0) = 0, T(1/2) = 1/2, T(1/3) = 2/3, symmetric about 1/2', () => {
    expect(takagi(0)).toBe(0)
    expect(takagi(0.5)).toBeCloseTo(0.5, 14)
    expect(takagi(1 / 3)).toBeCloseTo(2 / 3, 12)
    for (const x of [0.1, 0.27, 0.4]) expect(takagi(x)).toBeCloseTo(takagi(1 - x), 12)
  })
  it('dyadic slopes change by exactly ±1 at every level', () => {
    for (const x of [1 / 3, Math.SQRT1_2, 0.123456, Math.PI - 3]) {
      const s = dyadicSlopes(x, 30)
      expect(s[0]).toBe(0) // T(0) = T(1) = 0
      for (let n = 1; n < s.length; n++) expect(Math.abs(s[n]! - s[n - 1]!)).toBe(1)
    }
  })
})

describe('other presets', () => {
  it('exact derivatives match difference quotients where they exist', () => {
    for (const p of zoomPresets) {
      for (const x of [0.37, 1.2]) {
        const d = p.derivative(x)
        if (d !== null) expect(Math.abs(central(p.f, x) - d), `${p.id} at ${x}`).toBeLessThan(1e-6 * (1 + Math.abs(d)))
      }
    }
  })
  it('x² sin(1/x): f′(0) = 0 by definition, but f′ takes values near ±1 arbitrarily close to 0', () => {
    for (const h of [1e-2, 1e-4, 1e-6]) expect(Math.abs(xSquaredSin(h) / h)).toBeLessThanOrEqual(h)
    for (const k of [10, 1000, 100000]) {
      expect(xSquaredSinPrime(1 / (2 * Math.PI * k))).toBeCloseTo(-1, 6)
      expect(xSquaredSinPrime(1 / ((2 * k + 1) * Math.PI))).toBeCloseTo(1, 6)
    }
  })
  it('Weierstrass partial sums are bounded by 1/(1 − a)', () => {
    for (const x of [0, 0.1, 0.33, 0.9]) expect(Math.abs(weierstrass(x))).toBeLessThanOrEqual(2)
    expect(weierstrass(0)).toBeCloseTo(2, 8) // Σ 2^{−n} at x = 0
  })
})

describe('Darboux: f′ = c is solvable near 0 for every c ∈ [−1, 1]', () => {
  it('more and more solutions as the interval grows, and every root is genuine', () => {
    for (const c of [-0.9, -0.3, 0.5, 0.99]) {
      const small = solveOnGrid(xSquaredSinPrime, c, 0.01, 0.05)
      const large = solveOnGrid(xSquaredSinPrime, c, 0.005, 0.05)
      expect(small.length).toBeGreaterThan(0)
      expect(large.length).toBeGreaterThan(small.length)
      for (const r of large) expect(Math.abs(xSquaredSinPrime(r) - c)).toBeLessThan(1e-6)
    }
  })
})

describe("Stolz's counterexample to L'Hôpital", () => {
  it('derivative formulas are correct', () => {
    for (const x of [3.1, 10.7, 50.2]) {
      expect(central(stolzF, x)).toBeCloseTo(stolzFPrime(x), 5)
      expect(central(stolzG, x)).toBeCloseTo(stolzGPrime(x), 4)
    }
  })
  it("f/g = e^{−sin x} keeps oscillating while f′/g′ → 0 (where defined)", () => {
    const x1 = 2 * Math.PI * 1000 + Math.PI / 2
    const x2 = 2 * Math.PI * 1000 - Math.PI / 2
    expect(stolzF(x1) / stolzG(x1)).toBeCloseTo(Math.exp(-1), 10)
    expect(stolzF(x2) / stolzG(x2)).toBeCloseTo(Math.E, 10)
    for (const x of [1e3 + 0.3, 1e4 + 0.3, 1e5 + 0.3]) {
      const r = stolzFPrime(x) / stolzGPrime(x)
      expect(Math.abs(r)).toBeLessThan(10 / x)
    }
  })
})
