import { describe, expect, it } from 'vitest'
import { lemmaOf, lookUp, lookupTerm, plainText } from './dictionary'

describe('lookupTerm', () => {
  it('trims punctuation, quotes and possessives', () => {
    expect(lookupTerm('  holomorphic, ')).toBe('holomorphic')
    expect(lookupTerm('“residue”.')).toBe('residue')
    expect(lookupTerm("Cauchy's")).toBe('Cauchy')
    expect(lookupTerm('Laurent\n  series')).toBe('Laurent series')
  })

  it('keeps closing brackets that belong to the term', () => {
    expect(lookupTerm('SU(2)')).toBe('SU(2)')
  })

  it('rejects passages, sentences and text without letters', () => {
    expect(lookupTerm('a function is holomorphic when it is complex differentiable')).toBeNull()
    expect(lookupTerm('It holds. Then')).toBeNull()
    expect(lookupTerm(' 3.14 ')).toBeNull()
    expect(lookupTerm('')).toBeNull()
  })
})

const FORM_OF =
  '<span class="form-of-definition"><span>simple past</span> of <span class="form-of-definition-link"><i><a rel="mw:WikiLink" href="/wiki/behave#English" title="behave">behave</a></i></span></span>'

describe('plainText and lemmaOf', () => {
  it('drops tags and decodes entities', () => {
    expect(plainText('<span>(<i>mathematics</i>)</span> A &quot;sum&quot; &amp; more&#160;so')).toBe('(mathematics) A "sum" & more so')
  })

  it('finds the lemma of an inflected form', () => {
    expect(lemmaOf([{ definitions: [{ definition: FORM_OF }] }])).toBe('behave')
    expect(lemmaOf([{ definitions: [{ definition: 'To act.' }] }])).toBeNull()
  })
})

/** A fake Wiktionary: the English groups of each headword. */
function wiktionary(entries: Record<string, object[]>) {
  const calls: string[] = []
  const fetcher = async (url: string) => {
    calls.push(url)
    const word = decodeURIComponent(new URL(url).pathname.split('/').pop()!).replace(/_/g, ' ')
    const body = entries[word] ? { en: entries[word] } : undefined
    return { ok: body !== undefined, status: body ? 200 : 404, json: async () => body }
  }
  return { fetcher, calls }
}

const group = (partOfSpeech: string, ...senses: string[]) => ({
  partOfSpeech,
  language: 'English',
  definitions: senses.map((definition) => ({ definition })),
})

describe('lookUp', () => {
  it('puts the senses of the subject first', async () => {
    const { fetcher } = wiktionary({
      residue: [group('Noun', 'Whatever remains after a process.', 'A form of complex number attached to a pole.')],
    })
    const result = await lookUp('residue', ['Complex analysis', 'Mathematics'], fetcher)
    expect(result).toMatchObject({ kind: 'entry', entry: { word: 'residue', groups: [{ partOfSpeech: 'Noun' }] } })
    if (result.kind === 'entry') expect(result.entry.groups[0]?.senses[0]).toMatch(/^A form of complex/)
  })

  it('adds the entry of the lemma of an inflected form', async () => {
    const { fetcher } = wiktionary({
      behaved: [group('Verb', FORM_OF), group('Adjective', 'Exhibiting the specified kind of behaviour.')],
      behave: [group('Verb', 'To act, conduct oneself in a specific manner.')],
    })
    const result = await lookUp('behaved', [], fetcher)
    expect(result).toMatchObject({
      kind: 'entry',
      entry: { groups: [{ senses: ['simple past of behave'] }, { partOfSpeech: 'Adjective' }] },
      lemma: { word: 'behave', groups: [{ senses: ['To act, conduct oneself in a specific manner.'] }] },
    })
  })

  it('retries a capitalised word in lowercase, and never searches', async () => {
    const { fetcher, calls } = wiktionary({ holomorphic: [group('Adjective', '(complex analysis) Complex-differentiable.')] })
    expect(await lookUp('Holomorphic', [], fetcher)).toMatchObject({ entry: { word: 'holomorphic' } })
    const missing = wiktionary({})
    expect(await lookUp('Austin Powers', [], missing.fetcher)).toMatchObject({ kind: 'missing' })
    expect([...calls, ...missing.calls].every((u) => u.includes('/page/definition/'))).toBe(true)
  })

  it('reports an unreachable Wiktionary as an error', async () => {
    const fetcher = async () => ({ ok: false, status: 503, json: async () => ({}) })
    await expect(lookUp('pole', [], fetcher)).rejects.toThrow('503')
  })
})
