import { describe, expect, it } from 'vitest'
import { logSpaced } from './grid'

describe('grids', () => {
  it('logSpaced has constant ratio and hits both ends', () => {
    const xs = logSpaced(2, 2000, 4)
    expect(xs[0]).toBe(2)
    expect(xs[3]).toBeCloseTo(2000, 9)
    expect(xs[1]! / xs[0]!).toBeCloseTo(10, 12)
    expect(xs[2]! / xs[1]!).toBeCloseTo(10, 12)
  })
})
