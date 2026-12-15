import { describe, expect, it } from 'vitest'
import { emptyNotes, type Highlight, mergeNotes, parseNotes, readExport } from './model'

const h = (id: string, updated: number, comment = ''): Highlight => ({
  id,
  module: 'math/x/y',
  quote: 'a passage',
  prefix: '',
  suffix: '',
  html: '',
  comment,
  created: 1,
  updated,
})

describe('parseNotes', () => {
  it('keeps valid notes and drops malformed ones', () => {
    const parsed = parseNotes({
      version: 1,
      highlights: [h('a', 1), { id: 'b' }, null, { ...h('c', 2), comment: 42 }],
      notes: { 'math/x/y': { text: 'mine', updated: 3 }, bad: { text: 7 } },
    })
    expect(parsed.highlights.map((x) => [x.id, x.comment])).toEqual([
      ['a', ''],
      ['c', ''],
    ])
    expect(Object.keys(parsed.notes)).toEqual(['math/x/y'])
  })

  it('keeps read marks and accepts exports without them', () => {
    const parsed = parseNotes({
      version: 1,
      highlights: [],
      read: { 'math/x/y': { read: true, updated: 4 }, 'math/x/z': { read: false, updated: 5 }, bad: { read: 'yes' } },
    })
    expect(parsed.read).toEqual({ 'math/x/y': { read: true, updated: 4 }, 'math/x/z': { read: false, updated: 5 } })
    expect(parseNotes({ version: 1, highlights: [] }).read).toEqual({})
  })

  it('returns empty notes for anything else', () => {
    expect(parseNotes('nope')).toEqual(emptyNotes())
    expect(parseNotes({ version: 2, highlights: [h('a', 1)] })).toEqual(emptyNotes())
  })
})

describe('mergeNotes', () => {
  it('keeps both sides and prefers the more recent version', () => {
    const a = { ...emptyNotes(), highlights: [h('1', 5, 'old'), h('2', 1)], notes: { m: { text: 'A', updated: 9 } } }
    const b = { ...emptyNotes(), highlights: [h('1', 7, 'new'), h('3', 1)], notes: { m: { text: 'B', updated: 2 } } }
    const merged = mergeNotes(a, b)
    expect(merged.highlights.map((x) => [x.id, x.comment])).toEqual([
      ['1', 'new'],
      ['2', ''],
      ['3', ''],
    ])
    expect(merged.notes.m!.text).toBe('A')
  })

  it('keeps the more recent read mark, so an unmark survives an older import', () => {
    const a = { ...emptyNotes(), read: { m: { read: false, updated: 9 }, n: { read: true, updated: 1 } } }
    const b = { ...emptyNotes(), read: { m: { read: true, updated: 2 }, o: { read: true, updated: 3 } } }
    expect(mergeNotes(a, b).read).toEqual({
      m: { read: false, updated: 9 },
      n: { read: true, updated: 1 },
      o: { read: true, updated: 3 },
    })
  })
})

describe('readExport', () => {
  it('reads what was exported and refuses other files', () => {
    const data = { ...emptyNotes(), highlights: [h('a', 1, 'c')] }
    expect(readExport(JSON.stringify(data))).toEqual(data)
    for (const other of ['', 'null', '{}', '{"version":2,"highlights":[]}']) expect(() => readExport(other)).toThrow('not an f-lab notes export')
  })
})
