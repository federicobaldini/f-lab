import { describe, expect, it } from 'vitest'
import { observedN, presets, tailEnvelopes } from './model'

describe('sequence presets', () => {
  it('the proof N(ε) is valid: every checked term from N on lies in the ε-band', () => {
    for (const p of presets) {
      if (p.limit === null || !p.proofN) continue
      for (const eps of [0.3, 0.1, 0.03, 0.01, 0.003]) {
        const N = p.proofN(eps)
        for (let n = N; n <= Math.min(N + 20_000, 150_000); n++) {
          expect(Math.abs(p.a(n) - p.limit), `${p.id} ε=${eps} n=${n}`).toBeLessThan(eps)
        }
        // ...and so the observed N can never exceed it.
        expect(observedN(p.a, p.limit, eps, N + 5_000), `${p.id} ε=${eps}`).toBeLessThanOrEqual(N)
      }
    }
  })
  it('e − (1 + 1/n)^n ≤ e/(2n), as proved in the text', () => {
    const euler = presets.find((p) => p.id === 'euler')!
    for (const n of [1, 2, 5, 10, 100, 10_000]) {
      const gap = Math.E - euler.a(n)
      expect(gap).toBeGreaterThan(0)
      expect(gap).toBeLessThanOrEqual(Math.E / (2 * n) + 1e-15)
    }
  })
  it('tail envelopes are monotone and squeeze to limsup / liminf', () => {
    for (const p of presets) {
      const { upper, lower } = tailEnvelopes(p.a, 2000, 100_000)
      for (let n = 1; n < upper.length; n++) {
        expect(upper[n]!).toBeLessThanOrEqual(upper[n - 1]!)
        expect(lower[n]!).toBeGreaterThanOrEqual(lower[n - 1]!)
      }
      expect(Math.abs(upper.at(-1)! - p.limsup), p.id).toBeLessThan(5e-3) // n^{1/n} − 1 ≈ ln n / n converges slowly
      expect(Math.abs(lower.at(-1)! - p.liminf), p.id).toBeLessThan(5e-3)
    }
  })
})
