import { describe, expect, it } from 'vitest'
import { axisTicks, formatTick, makeScale, multiplesIn, niceStep } from './axis'

describe('axis logic', () => {
  it('nice steps are 1, 2 or 5 times a power of ten', () => {
    expect(niceStep(10, 5)).toBe(2)
    expect(niceStep(1, 5)).toBe(0.2)
    expect(niceStep(7, 2)).toBe(2)
    expect(niceStep(0.03, 6)).toBeCloseTo(0.005, 15)
    expect(niceStep(0)).toBe(1)
  })
  it('multiples snap to zero and include both ends', () => {
    expect(multiplesIn(-1, 1, 0.5)).toEqual([-1, -0.5, 0, 0.5, 1])
    expect(multiplesIn(0.1, 0.35, 0.1).map((v) => +v.toFixed(10))).toEqual([0.1, 0.2, 0.3])
  })
  it('linear, integer and log ticks', () => {
    expect(axisTicks({ min: 0, max: 10 })).toEqual([0, 2, 4, 6, 8, 10])
    expect(axisTicks({ min: 1, max: 4, integer: true, ticks: 10 })).toEqual([1, 2, 3, 4])
    expect(axisTicks({ min: 1, max: 1e4, scale: 'log' })).toEqual([1, 10, 100, 1000, 10000])
    expect(axisTicks({ min: 1, max: 50, scale: 'log' })).toEqual([1, 2, 5, 10, 20, 50])
    expect(axisTicks({ min: 1e-16, max: 1e8, scale: 'log' }).map(Math.log10).map(Math.round)).toEqual([-16, -13, -10, -7, -4, -1, 2, 5, 8])
    expect(axisTicks({ min: 1e-16, max: 1e8, scale: 'log', ticks: 4 }).map(Math.log10).map(Math.round)).toEqual([-16, -10, -4, 2, 8])
  })
  it('scales map the domain onto the range', () => {
    const lin = makeScale({ min: 0, max: 10 }, 0, 100)
    expect(lin(2.5)).toBe(25)
    const log = makeScale({ min: 1, max: 100, scale: 'log' }, 0, 200)
    expect(log(10)).toBeCloseTo(100, 12)
    expect(log(0)).toBeNaN()
    const flipped = makeScale({ min: -1, max: 1 }, 300, 0) // y axes grow upward
    expect(flipped(1)).toBe(0)
  })
  it('formats ticks', () => {
    expect(formatTick(-2)).toBe('−2')
    expect(formatTick(0.30000000000000004)).toBe('0.3')
    expect(formatTick(1e-4)).toBe('1e−4')
  })
})
