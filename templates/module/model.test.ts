import { describe, expect, it } from 'vitest'
import { example } from './model'

describe('model', () => {
  it('works', () => {
    expect(example(3)).toBe(9)
  })
})
