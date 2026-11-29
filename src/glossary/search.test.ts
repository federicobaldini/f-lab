import { describe, expect, it } from 'vitest'
import { browse, groupTerms, searchMentions, searchTerms, snippet } from './search'
import { MATH } from './text'
import type { IndexedBlock, IndexedTerm } from './types'

const term = (text: string, kind: string, module = 'math/a/b'): IndexedTerm => ({
  text,
  kind,
  module,
  anchor: null,
  where: { text: '' },
})
const block = (text: string, module: string, math?: string[]): IndexedBlock => ({
  text,
  math,
  module,
  anchor: null,
  where: { text: '' },
})

describe('terms', () => {
  const groups = groupTerms([
    term('The derivative', 'section'),
    term('derivatives', 'bold', 'math/a/c'),
    term('differentiable at', 'definition'),
    term('Darboux', 'theorem'),
    term('Exercises', 'section'),
    term('logarithmic derivative', 'tag'),
  ])

  it('groups plurals and puts the defining place first', () => {
    const g = groups.find((x) => x.key === 'the derivative')!
    expect(g.entries).toHaveLength(1)
    const plural = groups.find((x) => x.key === 'derivative')!
    expect(plural.title.kind).toBe('bold')
  })

  it('lists terms A–Z without headings and without a leading article', () => {
    const letters = browse(groups)
    expect(letters.map(([l]) => l)).toEqual(['D', 'L'])
    expect(letters[0]![1].map((g) => g.title.text)).toEqual(['Darboux', 'derivatives', 'differentiable at'])
  })

  it('ranks exact names before names that only contain the query', () => {
    const found = searchTerms(groups, 'derivative').map((g) => g.title.text)
    expect(found).toEqual(['derivatives', 'The derivative', 'logarithmic derivative'])
    expect(searchTerms(groups, 'the')).toEqual([])
  })
})

describe('mentions', () => {
  const blocks = [
    block('A derivative and another derivative.', 'math/x/one'),
    block('No match here.', 'math/x/one'),
    block('Derivatives are local.', 'math/x/two'),
    block(`Here ${MATH} is a derivative.`, 'math/x/two'),
  ]

  it('counts mentions per module, most first', () => {
    const found = searchMentions(blocks, 'derivatives')
    expect(found.map((m) => [m.module, m.count])).toEqual([
      ['math/x/one', 2],
      ['math/x/two', 2],
    ])
    expect(searchMentions(blocks, 'the')).toEqual([])
  })

  it('cuts a snippet around the first match and keeps its formulas', () => {
    const long = { text: `${'word '.repeat(40)}x ${MATH} derivative ${MATH} end`, math: ['a', 'b'] }
    const at = long.text.indexOf('derivative')
    const s = snippet(long, [[at, at + 10]], 10, 10)
    expect(s.cutStart).toBe(true)
    expect(s.text.slice(s.ranges[0]![0], s.ranges[0]![1])).toBe('derivative')
    expect(s.math).toEqual(['a', 'b'].slice(0, s.text.split(MATH).length - 1))
  })
})
