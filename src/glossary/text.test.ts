import { describe, expect, it } from 'vitest'
import { fold, matchesIn, queryPattern, queryProblem, stem, termKey } from './text'

describe('fold', () => {
  it('drops case and accents and keeps positions', () => {
    const s = 'Carathéodory’s Form'
    expect(fold(s)).toHaveLength(s.length)
    expect(fold(s).startsWith('caratheodory')).toBe(true)
  })
})

describe('stem and termKey', () => {
  it('makes plurals share a key', () => {
    expect(termKey('Derivatives')).toBe(termKey('derivative'))
    expect(termKey('Singularities')).toBe(termKey('singularity'))
    expect(stem('series')).toBe('serie')
    expect(stem('analysis')).toBe('analysis')
    expect(stem('class')).toBe('class')
  })
})

describe('queryPattern', () => {
  it('ignores common and short words', () => {
    expect(queryProblem('')).toBe('empty')
    expect(queryProblem('the')).toBe('common')
    expect(queryProblem('il')).toBe('common')
    expect(queryPattern('of the')).toBeNull()
    expect(queryPattern('derivative')).not.toBeNull()
  })

  it('matches word prefixes, plurals and accents, not word middles', () => {
    const p = queryPattern('derivative')!
    const text = 'The derivatives of f; a derivative; antiderivative.'
    expect(matchesIn(text, p).map(([a, b]) => text.slice(a, b))).toEqual(['derivatives', 'derivative'])
    expect(matchesIn('Carathéodory’s form', queryPattern('caratheodory')!)).toHaveLength(1)
    expect(matchesIn('nothing here', queryPattern('deriv')!)).toHaveLength(0)
    expect(matchesIn('isolated singularities', queryPattern('singularity')!)).toHaveLength(1)
    expect(matchesIn('a theorem', queryPattern('theory')!)).toHaveLength(0)
  })

  it('matches phrases with their words in order', () => {
    const p = queryPattern('uniform convergence')!
    expect(matchesIn('Uniform convergence of series', p)).toEqual([[0, 19]])
    expect(matchesIn('convergence is uniform', p)).toEqual([])
  })
})
