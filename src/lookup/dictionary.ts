/**
 * Looks a selected word up in the English Wiktionary and returns its senses, like the
 * dictionary popup of an e-reader. Only the entry with that exact headword is used (with a
 * lowercase retry, since headwords are case-sensitive), never a search, so an unrelated page
 * is never shown as the meaning. An inflected form ("behaved") also gets the entry of its
 * lemma ("behave"). The API drops sense labels such as "(mathematics)", so senses whose text
 * uses the words of the module's subject or domain ("complex", "analysis") come first.
 */

const API = 'https://en.wiktionary.org'
/** Longer selections are passages, not terms. */
export const MAX_TERM_CHARS = 60
export const MAX_TERM_WORDS = 5
const MAX_GROUPS = 3
const MAX_SENSES = 3

export interface SenseGroup {
  partOfSpeech: string
  senses: string[]
}
export interface Entry {
  word: string
  url: string
  groups: SenseGroup[]
}
export type Lookup =
  | { kind: 'entry'; entry: Entry; lemma: Entry | null }
  | { kind: 'missing'; term: string; url: string }

type Fetch = (url: string, init?: { signal?: AbortSignal }) => Promise<Pick<Response, 'ok' | 'status' | 'json'>>

interface RawDefinition {
  definition?: string
}
interface RawGroup {
  partOfSpeech?: string
  language?: string
  definitions?: RawDefinition[]
}

/**
 * The term a selection asks about, or null when the selection is not a term: too long,
 * without letters, or several sentences. Surrounding punctuation and quotes are dropped.
 */
export function lookupTerm(selection: string): string | null {
  const term = selection
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N})]+$/gu, '')
    .replace(/[’']s$/u, '')
  if (!term || term.length > MAX_TERM_CHARS || !/\p{L}/u.test(term)) return null
  if (term.split(' ').length > MAX_TERM_WORDS || /[.;:!?]\s/.test(term)) return null
  return term
}

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', '#39': "'" }

/** Wiktionary definitions are HTML; the card shows them as plain text. */
export function plainText(html: string): string {
  return html
    .replace(/<[^>]*>/g, '')
    .replace(/&(#?\w+);/g, (m, name: string) =>
      ENTITIES[name] ?? (name.startsWith('#') ? String.fromCodePoint(Number(name.replace(/^#x?/, name[1] === 'x' ? '0x' : ''))) : m),
    )
    .replace(/\s+/g, ' ')
    .trim()
}

/** The lemma an inflected form points to ("simple past of behave" → "behave"). */
export function lemmaOf(groups: RawGroup[]): string | null {
  for (const g of groups) {
    for (const d of g.definitions ?? []) {
      const link = /form-of-definition-link[\s\S]*?<a [^>]*title="([^"]+)"/.exec(d.definition ?? '')
      if (link?.[1]) return link[1]
    }
  }
  return null
}

/** The words of the context titles a sense may use: "Complex analysis" → complex, analysis. */
function contextWords(context: string[]): RegExp | null {
  const words = context.flatMap((c) => c.toLowerCase().split(/[^\p{L}]+/u)).filter((w) => w.length >= 4)
  return words.length ? new RegExp(`\\b(${[...new Set(words)].join('|')})`, 'iu') : null
}

/** Senses that use a context word come first, and so does the part of speech that has one. */
function senseGroups(groups: RawGroup[], context: string[]): SenseGroup[] {
  const words = contextWords(context)
  const relevant = (s: string) => words?.test(s) ?? false
  return groups
    .map((g) => {
      const senses = (g.definitions ?? []).map((d) => plainText(d.definition ?? '')).filter(Boolean)
      return { partOfSpeech: g.partOfSpeech ?? '', senses: [...senses.filter(relevant), ...senses.filter((s) => !relevant(s))] }
    })
    .filter((g) => g.senses.length)
    .sort((a, b) => Number(relevant(b.senses[0] ?? '')) - Number(relevant(a.senses[0] ?? '')))
    .slice(0, MAX_GROUPS)
    .map((g) => ({ ...g, senses: g.senses.slice(0, MAX_SENSES) }))
}

export function entryUrl(word: string): string {
  return `${API}/wiki/${encodeURIComponent(word.replace(/ /g, '_'))}#English`
}

export function searchPageUrl(term: string): string {
  return `${API}/w/index.php?search=${encodeURIComponent(term)}`
}

/** The English part of a headword's entry, or null when there is none. */
async function english(fetcher: Fetch, word: string, signal?: AbortSignal): Promise<RawGroup[] | null> {
  const res = await fetcher(`${API}/api/rest_v1/page/definition/${encodeURIComponent(word.replace(/ /g, '_'))}`, { signal })
  if (res.status === 404) return null
  if (!res.ok) throw new Error(`Wiktionary answered ${res.status}`)
  const data = (await res.json()) as Record<string, RawGroup[]>
  const groups = (data.en ?? []).filter((g) => g.language === 'English' || g.language === undefined)
  return groups.length ? groups : null
}

/**
 * Looks `term` up. `context` (the subject's and domain's titles) orders the senses.
 * Throws when Wiktionary cannot be reached; an AbortSignal cancels the lookup.
 */
export async function lookUp(term: string, context: string[], fetcher: Fetch = fetch, signal?: AbortSignal): Promise<Lookup> {
  let word = term
  let raw = await english(fetcher, word, signal)
  if (!raw && term !== term.toLowerCase()) {
    word = term.toLowerCase()
    raw = await english(fetcher, word, signal)
  }
  if (!raw) return { kind: 'missing', term, url: searchPageUrl(term) }

  const entry = { word, url: entryUrl(word), groups: senseGroups(raw, context) }
  const lemmaWord = lemmaOf(raw)
  const lemmaRaw = lemmaWord && lemmaWord !== word ? await english(fetcher, lemmaWord, signal) : null
  const lemma = lemmaWord && lemmaRaw ? { word: lemmaWord, url: entryUrl(lemmaWord), groups: senseGroups(lemmaRaw, context) } : null
  return { kind: 'entry', entry, lemma }
}
