import { describe, expect, it } from 'vitest'
import { needsAnotherPass } from './passes'

const files = (entries: Record<string, number[]>) => new Map(Object.entries(entries).map(([k, v]) => [k, Uint8Array.from(v)]))

describe('needsAnotherPass', () => {
  it('stops when nothing changed', () => {
    expect(needsAnotherPass(files({ aux: [1, 2], toc: [] }), files({ aux: [1, 2], toc: [] }))).toBe(false)
  })
  it('continues after a new, changed or missing file', () => {
    expect(needsAnotherPass(files({}), files({ aux: [1] }))).toBe(true)
    expect(needsAnotherPass(files({ aux: [1, 2] }), files({ aux: [1, 3] }))).toBe(true)
    expect(needsAnotherPass(files({ aux: [1], toc: [1] }), files({ aux: [1] }))).toBe(true)
  })
})
