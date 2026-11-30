import { describe, expect, it } from 'vitest'
import { allRelations, colCount, complement, copyRelation, related, relationFrom, rowCount, sameRelation } from './relation'

describe('finite relations', () => {
  it('relationFrom uses 1-based arguments and 0-based storage', () => {
    const R = relationFrom(2, 3, (x, y) => y === x + 1)
    expect(rowCount(R)).toBe(2)
    expect(colCount(R)).toBe(3)
    expect(related(R, 0, 1)).toBe(true)
    expect(related(R, 1, 2)).toBe(true)
    expect(related(R, 0, 0)).toBe(false)
    expect(related(R, 5, 5)).toBe(false)
  })
  it('complement is an involution', () => {
    for (const R of allRelations(2, 2)) expect(sameRelation(complement(complement(R)), R)).toBe(true)
  })
  it('allRelations lists 2^(mn) distinct relations', () => {
    const all = allRelations(2, 3)
    expect(all).toHaveLength(64)
    expect(new Set(all.map((R) => JSON.stringify(R))).size).toBe(64)
  })
  it('copyRelation does not share rows', () => {
    const R = relationFrom(2, 2, () => false)
    const S = copyRelation(R)
    S[0]![0] = true
    expect(R[0]![0]).toBe(false)
  })
})
