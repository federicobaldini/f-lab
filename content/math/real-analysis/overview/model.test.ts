import { describe, expect, it } from 'vitest'
import { firstPeak, squareWave, squareWavePartialSum, wilbrahamGibbsLimit } from './model'

describe('square wave partial sums', () => {
  it('converge to the square wave at interior points', () => {
    for (const x of [0.5, Math.PI / 2, 2.5, -1]) expect(squareWavePartialSum(4000, x)).toBeCloseTo(squareWave(x), 3)
  })
  it('vanish at 0 for every N, where the limit jumps', () => {
    for (const N of [1, 10, 100]) expect(squareWavePartialSum(N, 0)).toBe(0)
  })
  it('have their first maximum at π/(2N)', () => {
    for (const N of [5, 20, 80]) {
      const p = firstPeak(N)
      const h = p / 50
      expect(squareWavePartialSum(N, p)).toBeGreaterThan(squareWavePartialSum(N, p - h))
      expect(squareWavePartialSum(N, p)).toBeGreaterThan(squareWavePartialSum(N, p + h))
    }
  })
  it('overshoot by a fixed amount: the peak tends to (2/π) Si(π) ≈ 1.17898', () => {
    expect(wilbrahamGibbsLimit).toBeCloseTo(1.178979744, 8)
    expect(Math.abs(squareWavePartialSum(400, firstPeak(400)) - wilbrahamGibbsLimit)).toBeLessThan(1e-4)
    for (const N of [10, 50, 200]) expect(squareWavePartialSum(N, firstPeak(N))).toBeGreaterThan(1.178)
  })
})
