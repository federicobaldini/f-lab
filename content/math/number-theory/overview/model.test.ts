import { describe, expect, it } from 'vitest'
import { primesUpTo } from '@/numerics/primes'
import { maxGap, staircase, twinPairs } from './model'

const primes = primesUpTo(1_000_000)

describe('the prime staircase', () => {
  it('is exact for small X and ends at π(X)', () => {
    const s = staircase(primes, 30)
    expect(s.at(-1)).toEqual([30, 10])
    expect(s.slice(1, 5)).toEqual([[2, 0], [2, 1], [3, 1], [3, 2]])
  })
  it('is sampled for large X and still ends at π(X)', () => {
    const s = staircase(primes, 1_000_000, 500)
    expect(s.length).toBe(501)
    expect(s.at(-1)).toEqual([1_000_000, 78498])
  })
})

describe('gaps and twins', () => {
  it('largest gaps: 8 after 89, 20 after 887, 114 after 492113', () => {
    expect(maxGap(primes, 100)).toEqual({ gap: 8, p: 89 })
    expect(maxGap(primes, 1000)).toEqual({ gap: 20, p: 887 })
    expect(maxGap(primes, 1_000_000)).toEqual({ gap: 114, p: 492113 })
  })
  it('twin pairs: 8 below 100, 35 below 1000, 8169 below 10⁶', () => {
    expect(twinPairs(primes, 100)).toBe(8)
    expect(twinPairs(primes, 1000)).toBe(35)
    expect(twinPairs(primes, 1_000_000)).toBe(8169)
  })
})
