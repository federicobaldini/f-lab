import { describe, expect, it } from 'vitest'
import { arcPoints, like, pathData, px, py, vec2 } from './plane'

const ctx = { X: (x: number) => 10 * x, Y: (y: number) => -10 * y }

describe('plane points', () => {
  it('reads real vectors and complex numbers alike', () => {
    expect([px(vec2(1, 2)), py(vec2(1, 2))]).toEqual([1, 2])
    expect([px({ re: 3, im: 4 }), py({ re: 3, im: 4 })]).toEqual([3, 4])
  })
  it('writes back in the shape of the template', () => {
    expect(like(vec2(), 5, 6)).toEqual({ x: 5, y: 6 })
    expect(like({ re: 0, im: 0 }, 5, 6)).toEqual({ re: 5, im: 6 })
  })
  it('path data is the same for both shapes and lifts the pen at non-finite points', () => {
    const a = pathData(ctx, [vec2(0, 0), vec2(1, 1), vec2(NaN, 0), vec2(2, 0)])
    const b = pathData(ctx, [{ re: 0, im: 0 }, { re: 1, im: 1 }, { re: Infinity, im: 0 }, { re: 2, im: 0 }])
    expect(a).toBe('M0.00,0.00L10.00,-10.00M20.00,0.00')
    expect(b).toBe(a)
    expect(pathData(ctx, [vec2(0, 0), vec2(1, 0)], true)).toBe('M0.00,0.00L10.00,0.00Z')
  })
  it('arcs keep the shape of their centre', () => {
    const arc = arcPoints(vec2(1, 0), 2, 0, Math.PI, 2)
    expect(arc[0]!).toEqual({ x: 3, y: 0 })
    expect(arc[2]!.x).toBeCloseTo(-1, 12)
    expect('re' in arcPoints({ re: 0, im: 0 }, 1, 0, 1, 1)[0]!).toBe(true)
  })
})
