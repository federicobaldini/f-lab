import { describe, expect, it } from 'vitest'
import { horner, polyAdd, polyDegree, polyDerivative, polyDivMod, polyEval, polyIntegral, polyMul, polyPow, polyScale, polyTrim } from './polynomial'

describe('Horner evaluation', () => {
  it('evaluates coefficient arrays in increasing degree', () => {
    expect(polyEval([1, -3, 0, 2], 2)).toBe(1 - 6 + 16)
    expect(polyEval([], 5)).toBe(0)
  })
  it('evaluates coefficient functions up to degree n', () => {
    expect(horner((k) => k + 1, 2, 10)).toBe(1 + 20 + 300)
    expect(horner(() => 1, 0, 7)).toBe(1)
  })
})

describe('polynomial arithmetic', () => {
  it('trims, adds, scales and multiplies', () => {
    expect(polyTrim([1, 2, 0, 0])).toEqual([1, 2])
    expect(polyDegree([])).toBe(-Infinity)
    expect(polyDegree([0, 0, 3, 0])).toBe(2)
    expect(polyAdd([1, 1], [-1, -1])).toEqual([])
    expect(polyScale([1, -2], 3)).toEqual([3, -6])
    expect(polyMul([1, 1], [-1, 1])).toEqual([-1, 0, 1]) // (1 + x)(x − 1) = x² − 1
    expect(polyPow([1, 1], 3)).toEqual([1, 3, 3, 1])
  })
  it('divides with remainder: p = q·d + r, deg r < deg d', () => {
    const p = [5, -3, 0, 2, 1]
    const d = [1, 0, 2]
    const { q, r } = polyDivMod(p, d)
    expect(polyDegree(r)).toBeLessThan(2)
    const back = polyAdd(polyMul(q, d), r)
    back.forEach((c, k) => expect(c).toBeCloseTo(p[k]!, 14))
    expect(polyDivMod([1, 2], [0, 0, 1])).toEqual({ q: [], r: [1, 2] })
    expect(() => polyDivMod([1], [0])).toThrow()
  })
  it('differentiates and integrates', () => {
    expect(polyDerivative([7, 1, 3])).toEqual([1, 6])
    expect(polyIntegral([1, 6])).toEqual([0, 1, 3])
  })
})
