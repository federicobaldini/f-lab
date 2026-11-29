import { describe, expect, it } from 'vitest'
import { sumTerms } from '@/numerics/series'
import { greedyRearrangement, integralBounds, presets, pSeriesPartialSums } from './model'

const altHarmonic = presets.find((p) => p.id === 'alt-harmonic')!

describe('natural-order sums of the presets', () => {
  it('match the stated closed forms', () => {
    for (const p of presets) {
      const N = 2_000_000
      // Alternating series: the true sum lies between consecutive partial sums.
      const a = sumTerms(p.term, N)
      const b = a + p.term(N + 1)
      expect(p.sum, p.id).toBeGreaterThanOrEqual(Math.min(a, b) - 1e-12)
      expect(p.sum, p.id).toBeLessThanOrEqual(Math.max(a, b) + 1e-12)
    }
  })
})

describe('Riemann rearrangement (greedy)', () => {
  it('converges to any target for a conditionally convergent series, with the textbook error bound', () => {
    for (const t of [-1.5, 0, 0.3, Math.LN2, 2.2]) {
      const steps = 200_000
      const r = greedyRearrangement(altHarmonic.term, t, steps)
      expect(r.positivesUsed + r.negativesUsed).toBe(steps)
      expect(r.positivesUsed).toBeGreaterThan(0)
      expect(r.negativesUsed).toBeGreaterThan(0)
      // After the first crossing, |S − t| ≤ the larger of the last positive and last negative term used.
      const lastPos = 1 / (2 * r.positivesUsed - 1)
      const lastNeg = 1 / (2 * r.negativesUsed)
      expect(Math.abs(r.sums[steps - 1]! - t)).toBeLessThanOrEqual(Math.max(lastPos, lastNeg) + 1e-12)
    }
  })
  it('reaches (3/2) log 2, the sum of the classical two-positives-one-negative rearrangement', () => {
    const r = greedyRearrangement(altHarmonic.term, 1.5 * Math.LN2, 300_000)
    expect(Math.abs(r.sums.at(-1)! - 1.5 * Math.LN2)).toBeLessThan(1e-4)
  })
  it('stalls for an absolutely convergent series and an unreachable target: only finitely many negatives', () => {
    const sq = presets.find((p) => p.id === 'alt-square')!
    const r = greedyRearrangement(sq.term, 1.1, 100_000)
    const r2 = greedyRearrangement(sq.term, 1.1, 200_000)
    expect(r2.negativesUsed).toBe(r.negativesUsed) // no new negative terms: not a rearrangement
    expect(r2.sums.at(-1)!).toBeLessThan(1.1)
  })
})

describe('p-series', () => {
  it('integral bounds bracket the partial sums', () => {
    const Ns = [1, 2, 10, 100, 1000, 10_000]
    for (const p of [0.5, 1, 1.5, 2, 3]) {
      const S = pSeriesPartialSums(p, Ns)
      Ns.forEach((N, k) => {
        const { lower, upper } = integralBounds(p, N)
        expect(S[k]!, `p=${p} N=${N}`).toBeGreaterThanOrEqual(lower - 1e-12)
        expect(S[k]!, `p=${p} N=${N}`).toBeLessThanOrEqual(upper + 1e-12)
      })
    }
  })
})
