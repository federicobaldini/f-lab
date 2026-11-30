import { describe, expect, it } from 'vitest'
import { EULER_GAMMA, partialSums, sumTerms } from './series'

describe('compensated partial sums', () => {
  it('Basel sum: S_N = π²/6 − 1/N + O(1/N²)', () => {
    const N = 100_000
    const S = sumTerms((k) => 1 / (k * k), N)
    const tail = 1 / N - 1 / (2 * N * N) // Euler–Maclaurin: Σ_{k>N} 1/k² = 1/N − 1/(2N²) + O(N⁻³)
    expect(Math.abs(S + tail - Math.PI ** 2 / 6)).toBeLessThan(1e-13)
  })
  it('recovers small terms next to large ones', () => {
    const s = partialSums((k) => (k === 1 ? 1e16 : k === 3 ? -1e16 : 1), 3)
    expect(s[2]).toBe(1)
  })
  it('returns every partial sum', () => {
    expect([...partialSums((k) => k, 4)]).toEqual([1, 3, 6, 10])
  })
})

describe('Euler–Mascheroni constant', () => {
  it('H_N − log N − 1/(2N) → γ', () => {
    const N = 1_000_000
    expect(sumTerms((k) => 1 / k, N) - Math.log(N) - 1 / (2 * N)).toBeCloseTo(EULER_GAMMA, 11)
  })
})
