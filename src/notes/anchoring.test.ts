import { describe, expect, it } from 'vitest'
import { contextOf, locateQuote, trimmed } from './anchoring'

describe('locateQuote', () => {
  it('finds the quote and keeps some context around it', () => {
    const text = 'A function is differentiable at a point when its graph becomes a line.'
    const start = text.indexOf('differentiable')
    const anchor = contextOf(text, start, start + 'differentiable at'.length)
    expect(anchor.quote).toBe('differentiable at')
    expect(locateQuote(text, anchor.quote, anchor.prefix, anchor.suffix)).toBe(start)
  })

  it('among repeated passages, picks the one with the same surroundings', () => {
    const text = 'on the left it is continuous; on the right it is continuous; on the left it is rare'
    const second = text.indexOf('it is continuous', text.indexOf('right'))
    const anchor = contextOf(text, second, second + 'it is continuous'.length)
    expect(locateQuote(text, anchor.quote, anchor.prefix, anchor.suffix)).toBe(second)
  })

  it('still finds a passage when the text around it changed, and reports a missing one', () => {
    const original = 'Darboux proved that derivatives cannot jump.'
    const start = original.indexOf('cannot jump')
    const anchor = contextOf(original, start, start + 'cannot jump'.length)
    const edited = 'In 1875 Darboux showed that a derivative cannot jump, even when discontinuous.'
    expect(locateQuote(edited, anchor.quote, anchor.prefix, anchor.suffix)).toBe(edited.indexOf('cannot jump'))
    expect(locateQuote(edited, 'is missing', '', '')).toBe(-1)
  })
})

describe('trimmed', () => {
  it('leaves surrounding white space out', () => {
    const text = 'a  word  b'
    expect(trimmed(text, 1, 8)).toEqual([3, 7])
  })
})
