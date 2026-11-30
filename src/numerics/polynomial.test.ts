import { describe, expect, it } from 'vitest'
import { horner, polyEval } from './polynomial'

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
