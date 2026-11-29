import { describe, expect, it } from 'vitest'
import { deltaProfile, numericDelta, presets, thomaeDelta, thomaePoints } from './model'

const byId = (id: string) => presets.find((p) => p.id === id)!

describe('largest δ', () => {
  it('numeric δ agrees with the exact formulas', () => {
    for (const id of ['square', 'sqrt', 'reciprocal', 'sign']) {
      const p = byId(id)
      for (const x0 of [0.2, 0.7, 1.5]) {
        for (const eps of [1.5, 0.5, 0.1, 0.01]) {
          const exact = p.exactDelta!(x0, eps)
          const num = numericDelta(p.f, x0, eps, p.domain)
          if (exact === Infinity) expect(num, `${id} x0=${x0} ε=${eps}`).toBe(Infinity)
          else expect(Math.abs(num - exact), `${id} x0=${x0} ε=${eps}`).toBeLessThan(2e-5 + 1e-3 * exact)
        }
      }
    }
  })
  it('the exact δ really works, and slightly larger δ fails', () => {
    const p = byId('square')
    const x0 = 1.3
    const eps = 0.2
    const d = p.exactDelta!(x0, eps)
    for (let t = -0.999; t <= 0.999; t += 0.001) expect(Math.abs(p.f(x0 + t * d) - p.f(x0))).toBeLessThan(eps)
    expect(Math.abs(p.f(x0 + 1.001 * d) - p.f(x0))).toBeGreaterThanOrEqual(eps)
  })
  it('no δ works at a discontinuity', () => {
    expect(numericDelta(byId('sin-inv').f, 0, 0.5, [-1, 1])).toBeLessThan(1e-4)
    expect(byId('sign').exactDelta!(0, 0.5)).toBe(0)
  })
  it('uniform continuity: inf δ > 0 for √x, → 0 for 1/x', () => {
    const inf = (id: string) => Math.min(...deltaProfile(byId(id), 0.1).map(([, d]) => d))
    expect(inf('sqrt')).toBeGreaterThanOrEqual(0.01 - 1e-12) // δ ≥ ε²
    expect(inf('reciprocal')).toBeLessThan(1e-6)
  })
})

describe('Thomae', () => {
  it('lists reduced fractions once', () => {
    const pts = thomaePoints(12)
    const keys = new Set(pts.map(([x]) => x.toFixed(12)))
    expect(keys.size).toBe(pts.length)
    // 2 + Σ_{q=2}^{12} φ(q) = 2 + (1+2+2+4+2+6+4+6+4+10+4)
    expect(pts.length).toBe(47)
  })
  it('δ at an irrational is positive and shrinks with ε; T < ε inside the window', () => {
    const x0 = Math.SQRT1_2
    let prev = Infinity
    for (const eps of [0.3, 0.1, 0.03, 0.01]) {
      const { delta } = thomaeDelta(x0, eps)
      expect(delta).toBeGreaterThan(0)
      expect(delta).toBeLessThanOrEqual(prev)
      prev = delta
      for (const [x, y] of thomaePoints(200)) if (Math.abs(x - x0) < delta) expect(y).toBeLessThan(eps)
    }
  })
})
