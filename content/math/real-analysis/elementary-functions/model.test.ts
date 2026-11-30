import { describe, expect, it } from 'vitest'
import { C, cosPartial, E, expPartial, firstZero, inscribedLength, quarterPiPartial, S, sinPartial, slope } from './model'

const rel = (a: number, b: number) => Math.abs(a - b) / Math.abs(b)

describe('the exponential series', () => {
  it('sums to exp to machine precision on [−30, 30]', () => {
    for (let x = -30; x <= 30; x += 0.37) expect(rel(E(x), Math.exp(x)), `x=${x}`).toBeLessThan(1e-13)
  })
  it('satisfies the functional equation E(x + y) = E(x)E(y)', () => {
    for (const [x, y] of [[0.3, 1.1], [-2.5, 4], [7, -7], [10, 3.3]] as const) expect(rel(E(x + y), E(x) * E(y))).toBeLessThan(1e-13)
  })
  it('is its own derivative', () => {
    for (const x of [-3, -0.5, 0, 1, 4]) expect(rel(slope(E, x), E(x))).toBeLessThan(1e-8)
  })
  it('numerical aside: the alternating sum at x = −20 loses all accuracy, 1/E(20) does not', () => {
    expect(rel(expPartial(-20, 120), Math.exp(-20))).toBeGreaterThan(1e-3)
    expect(rel(1 / expPartial(20, 120), Math.exp(-20))).toBeLessThan(1e-14)
  })
  it('x^n/E(x) → 0: E(x) > x^{n+1}/(n+1)! for x > 0', () => {
    expect(10 ** 5 / E(10)).toBeGreaterThan(1)
    expect(30 ** 5 / E(30)).toBeLessThan(1e-5)
  })
})

describe('the logarithm and real powers', () => {
  it('log x = ∫₁ˣ dt/t: E(log y) = y', () => {
    for (const y of [1e-3, 0.5, 2, 1e4]) expect(rel(E(Math.log(y)), y)).toBeLessThan(1e-13)
  })
  it('the slope of a^x at 0 is log a, and equals 1 only for a = e', () => {
    for (const a of [0.5, 2, Math.E, 10]) expect(Math.abs(slope((x) => E(x * Math.log(a)), 0) - Math.log(a))).toBeLessThan(1e-8)
  })
  it('(a^x)′ / a^x is the constant log a', () => {
    const a = 3
    for (const x of [-2, 0, 1.5]) expect(rel(slope((t) => a ** t, x) / a ** x, Math.log(a))).toBeLessThan(1e-8)
  })
})

describe('sine, cosine and π', () => {
  it('the series agree with Math.cos and Math.sin on [−8, 8]', () => {
    for (let x = -8; x <= 8; x += 0.13) {
      expect(Math.abs(C(x) - Math.cos(x)), `x=${x}`).toBeLessThan(1e-13)
      expect(Math.abs(S(x) - Math.sin(x)), `x=${x}`).toBeLessThan(1e-13)
    }
  })
  it('C(2) ≤ 1 − 2 + 2/3 = −1/3, and S(x) ≥ x − x³/6 > 0 on (0, 2]', () => {
    expect(C(2)).toBeLessThanOrEqual(-1 / 3)
    expect(cosPartial(2, 2)).toBeCloseTo(-1 / 3, 15)
    for (let x = 0.01; x <= 2; x += 0.01) {
      expect(S(x)).toBeGreaterThanOrEqual(x - x ** 3 / 6)
      expect(x - x ** 3 / 6).toBeGreaterThan(0)
    }
  })
  it('the first positive zero of C is π/2', () => {
    expect(Math.abs(2 * firstZero(C, 0, 2) - Math.PI)).toBeLessThan(1e-14)
  })
  it('the zeros of the truncations C_N converge to π/2; C_1 = 1 − x²/2 gives √2', () => {
    expect(firstZero((x) => cosPartial(x, 1), 0, 2)).toBeCloseTo(Math.SQRT2, 12)
    expect(firstZero((x) => cosPartial(x, 0), 0, 2)).toBeNaN()
    const err = (N: number) => Math.abs(2 * firstZero((x) => cosPartial(x, N), 0, 4) - Math.PI)
    expect(err(2)).toBeGreaterThan(err(4))
    expect(err(4)).toBeGreaterThan(err(8))
    expect(err(10)).toBeLessThan(1e-12)
  })
  it('C² + S² = 1, and the period is 2π', () => {
    for (let x = -8; x <= 8; x += 0.29) {
      expect(Math.abs(C(x) ** 2 + S(x) ** 2 - 1)).toBeLessThan(1e-13)
      expect(Math.abs(C(x + Math.PI / 2) + S(x))).toBeLessThan(1e-12)
    }
  })
  it('figure caption: N = 8 gives π to ten digits, N = 16 keeps the curve on the circle up to t = 7', () => {
    expect(Math.abs(2 * firstZero((x) => cosPartial(x, 8), 0, 4) - Math.PI)).toBeLessThan(1e-10)
    for (let t = 0; t <= 7; t += 0.01) expect(Math.abs(cosPartial(t, 16) ** 2 + sinPartial(t, 16) ** 2 - 1)).toBeLessThan(1e-9)
    const gamma = (s: number) => [cosPartial(s, 16), sinPartial(s, 16)] as const
    for (const t of [1, 2.5, 7]) expect(Math.abs(inscribedLength(gamma, t, 2000) - t)).toBeLessThan(4e-6)
  })
  it('exercise: N = 5 is the first N with 2 × (first zero of C_N) within 1e−6 of π', () => {
    const err = (N: number) => Math.abs(2 * firstZero((x) => cosPartial(x, N), 0, 4) - Math.PI)
    expect(err(4)).toBeGreaterThan(4e-5)
    expect(err(5)).toBeLessThan(1e-6)
    expect(err(5)).toBeGreaterThan(8e-7)
  })
  it('a truncated series leaves the circle', () => {
    const t = 5
    expect(Math.abs(cosPartial(t, 3) ** 2 + sinPartial(t, 3) ** 2 - 1)).toBeGreaterThan(1)
  })
  it('the inscribed polygons of t ↦ (C(t), S(t)) on [0, t] have lengths increasing to t', () => {
    const gamma = (s: number) => [C(s), S(s)] as const
    for (const t of [1, Math.PI, 2 * Math.PI]) {
      const L = [8, 64, 512, 4096].map((m) => inscribedLength(gamma, t, m))
      for (let i = 1; i < L.length; i++) expect(L[i]!).toBeGreaterThan(L[i - 1]!)
      expect(L[L.length - 1]!).toBeLessThan(t)
      expect(t - L[L.length - 1]!).toBeLessThan(1e-6)
    }
  })
})

describe('the alternating series for π/4', () => {
  it('error lies between 1/(2(2n+1)) and 1/(2n+1)', () => {
    for (const n of [1, 2, 10, 100, 1000, 10000]) {
      const err = Math.abs(quarterPiPartial(n) - Math.PI / 4)
      expect(err).toBeLessThan(1 / (2 * n + 1))
      expect(err).toBeGreaterThan(1 / (2 * (2 * n + 1)))
    }
  })
})
