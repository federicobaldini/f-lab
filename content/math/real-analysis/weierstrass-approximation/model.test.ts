import { describe, expect, it } from 'vitest'
import { supDistance } from '@/numerics/sup-norm'
import { bernsteinAt, bernsteinWeights, piecewiseLinear, presets, provedBound, sampleAtNodes } from './model'

const byId = (id: string) => presets.find((p) => p.id === id)!
const error = (f: (x: number) => number, n: number) => {
  const s = sampleAtNodes(f, n)
  return supDistance((x) => bernsteinAt(s, x), f, 0, 1, 800).value
}

describe('Bernstein weights: a binomial distribution', () => {
  it('Σ b = 1, Σ (k/n) b = x, Σ (k/n − x)² b = x(1 − x)/n', () => {
    for (const n of [1, 7, 50, 400]) {
      for (const x of [0, 0.1, 0.5, 0.77, 1]) {
        const w = bernsteinWeights(n, x)
        let s0 = 0
        let s1 = 0
        let s2 = 0
        w.forEach((b, k) => {
          s0 += b
          s1 += (k / n) * b
          s2 += (k / n - x) ** 2 * b
        })
        expect(s0).toBeCloseTo(1, 10) // log-space weights: ~1e-12 relative error at n = 400
        expect(s1).toBeCloseTo(x, 10)
        expect(s2).toBeCloseTo((x * (1 - x)) / n, 10)
      }
    }
  })
  it('B_n(x²) = x² + x(1 − x)/n', () => {
    const n = 13
    const s = sampleAtNodes((x) => x * x, n)
    for (const x of [0.2, 0.5, 0.9]) expect(bernsteinAt(s, x)).toBeCloseTo(x * x + (x * (1 - x)) / n, 12)
  })
})

describe('error bounds', () => {
  it('the proved bound ω(δ) + ‖f‖/(2nδ²) holds', () => {
    const user = piecewiseLinear([0, 0.8, -0.4, 0.3, 1, -0.2])
    const cases = [...presets.filter((p) => p.omega), { f: user, omega: (d: number) => 6 * 1.4 * d, supNorm: 1 }]
    for (const p of cases) {
      for (const n of [4, 32, 256]) expect(error(p.f, n)).toBeLessThanOrEqual(provedBound(p.omega!, p.supNorm!, n))
    }
  })
  it('C² functions: error ≤ ‖f″‖∞/(8n)  (e^x: ‖f″‖ = e)', () => {
    for (const n of [5, 50, 500]) expect(error(Math.exp, n)).toBeLessThanOrEqual(Math.E / (8 * n) + 1e-12)
  })
  it('|x − 1/2|: the error decays like n^{−1/2} (slope fitted between n = 100 and 1000)', () => {
    const f = byId('abs').f
    const slope = Math.log(error(f, 1000) / error(f, 100)) / Math.log(10)
    expect(slope).toBeGreaterThan(-0.55)
    expect(slope).toBeLessThan(-0.45)
  })
  it('even the Takagi function is approximated (error decreasing)', () => {
    const f = byId('takagi').f
    expect(error(f, 400)).toBeLessThan(error(f, 25))
  })
})
