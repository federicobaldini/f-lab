import { describe, expect, it } from 'vitest'
import { gamma, gammaTailBound, incompleteGamma, presets, sincIntegrals } from './model'

describe('Γ as an integral', () => {
  it('Γ(n) = (n − 1)!, Γ(1/2) = √π, Γ(3/2) = √π/2', () => {
    let f = 1
    for (let n = 1; n <= 8; n++) {
      expect(gamma(n) / f, `Γ(${n})`).toBeCloseTo(1, 11)
      f *= n
    }
    expect(gamma(0.5)).toBeCloseTo(Math.sqrt(Math.PI), 10)
    expect(gamma(1.5)).toBeCloseTo(Math.sqrt(Math.PI) / 2, 11)
  })
  it('functional equation Γ(s + 1) = sΓ(s) and log-convexity', () => {
    for (const s of [0.3, 0.77, 1.9, 3.4]) expect(gamma(s + 1) / (s * gamma(s))).toBeCloseTo(1, 10)
    const h = 0.05
    for (let s = 0.3; s < 5; s += 0.37) {
      const second = Math.log(gamma(s + h)) - 2 * Math.log(gamma(s)) + Math.log(gamma(s - h > 0 ? s - h : s))
      if (s - h > 0) expect(second).toBeGreaterThan(0)
    }
  })
  it('the tail bound really bounds the tail', () => {
    for (const s of [0.4, 1, 2.5, 5]) {
      for (const R of [3, 8, 15]) {
        if (s > 1 && R <= s - 1) continue
        const tail = gamma(s) - incompleteGamma(s, R)
        expect(tail).toBeGreaterThan(0)
        expect(tail).toBeLessThanOrEqual(gammaTailBound(s, R) * (1 + 1e-9))
      }
    }
  })
})

describe('sin x / x', () => {
  it('converges to π/2 within the proved tail bound 2/R', () => {
    const Rs = [5, 10, 50, 100, 500, 1000]
    const v = sincIntegrals(Rs)
    Rs.forEach((R, k) => expect(Math.abs(v[k]! - Math.PI / 2), `R=${R}`).toBeLessThanOrEqual(2 / R))
    expect(Math.abs(v.at(-1)! - Math.PI / 2)).toBeLessThan(1e-3)
  })
  it('is not absolutely convergent: ∫_0^{Nπ} |sin x|/x ≥ (2/π) H_N', () => {
    const N = 300
    const [v] = sincIntegrals([N * Math.PI], true)
    let H = 0
    for (let k = 1; k <= N; k++) H += 1 / k
    expect(v!).toBeGreaterThanOrEqual((2 / Math.PI) * H)
  })
})

describe('p-integrals', () => {
  it('closed forms converge exactly when predicted, within the tail bound', () => {
    const inf = presets.find((p) => p.id === 'p-infinity')!
    const [v] = inf.values([1e6], 2)
    expect(Math.abs(inf.limit(2) - v!)).toBeLessThanOrEqual(inf.tail!(1e6, 2) + 1e-15)
    expect(inf.limit(1)).toBe(Infinity)
    const zero = presets.find((p) => p.id === 'p-zero')!
    expect(zero.limit(0.5)).toBeCloseTo(2, 14)
    expect(zero.limit(1)).toBe(Infinity)
  })
})
