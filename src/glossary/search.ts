/** Searching the term index: terms grouped by name, and the paragraphs that mention a word. */
import { MATH, matchesIn, queryPattern, STOPWORDS, termKey } from './text'
import type { IndexedBlock, IndexedTerm, Rich } from './types'

/** All the places a term (up to plural, case and accents) appears as a term. */
export interface TermGroup {
  key: string
  /** Sort key for the A–Z list: the key without a leading "the", "a", … */
  sortKey: string
  /** The form shown as the entry's title. */
  title: IndexedTerm
  entries: IndexedTerm[]
}

/** Order of a term's places: where it is defined first, headings last. */
const KIND_ORDER: Record<string, number> = { definition: 0, module: 1, bold: 3, tag: 4, section: 5 }
const kindOrder = (kind: string) => KIND_ORDER[kind] ?? 2

export function groupTerms(terms: IndexedTerm[]): TermGroup[] {
  const groups = new Map<string, IndexedTerm[]>()
  for (const t of terms) {
    const key = termKey(t.text)
    if (!key) continue
    groups.set(key, [...(groups.get(key) ?? []), t])
  }
  return [...groups]
    .map(([key, entries]) => {
      entries.sort((a, b) => kindOrder(a.kind) - kindOrder(b.kind))
      const words = key.split(' ')
      while (words.length > 1 && STOPWORDS.has(words[0]!)) words.shift()
      return { key, sortKey: words.join(' '), title: entries[0]!, entries }
    })
    .sort((a, b) => a.sortKey.localeCompare(b.sortKey))
}

/** The A–Z list: terms that are more than a heading, by initial letter. */
export function browse(groups: TermGroup[]): [string, TermGroup[]][] {
  const letters = new Map<string, TermGroup[]>()
  for (const g of groups) {
    if (g.entries.every((e) => e.kind === 'section')) continue
    const first = g.sortKey[0] ?? '#'
    const letter = /[a-z]/.test(first) ? first.toUpperCase() : '#'
    letters.set(letter, [...(letters.get(letter) ?? []), g])
  }
  return [...letters].sort(([a], [b]) => (a === '#' ? 1 : b === '#' ? -1 : a.localeCompare(b)))
}

/** Groups whose name matches the query: exact names first, then names that start with it. */
export function searchTerms(groups: TermGroup[], query: string): TermGroup[] {
  const pattern = queryPattern(query)
  if (!pattern) return []
  const q = termKey(query)
  const rank = (g: TermGroup) => (g.key === q ? 0 : g.key.startsWith(q) || g.sortKey.startsWith(q) ? 1 : 2)
  return groups
    .filter((g) => matchesIn(g.title.text, pattern).length > 0)
    .map((g) => ({ g, r: rank(g), k: Math.min(...g.entries.map((e) => kindOrder(e.kind))) }))
    .sort((a, b) => a.r - b.r || a.k - b.k || a.g.sortKey.localeCompare(b.g.sortKey))
    .map(({ g }) => g)
}

export interface BlockHit {
  block: IndexedBlock
  ranges: [number, number][]
}

export interface Mentions {
  module: string
  count: number
  hits: BlockHit[]
}

/** Paragraphs that mention the query, by module, the modules with most mentions first. */
export function searchMentions(blocks: IndexedBlock[], query: string): Mentions[] {
  const pattern = queryPattern(query)
  if (!pattern) return []
  const byModule = new Map<string, Mentions>()
  for (const block of blocks) {
    const ranges = matchesIn(block.text, pattern)
    if (!ranges.length) continue
    let m = byModule.get(block.module)
    if (!m) byModule.set(block.module, (m = { module: block.module, count: 0, hits: [] }))
    m.count += ranges.length
    m.hits.push({ block, ranges })
  }
  return [...byModule.values()].sort((a, b) => b.count - a.count || a.module.localeCompare(b.module))
}

export interface Snippet extends Rich {
  /** Matches, relative to the snippet's text. */
  ranges: [number, number][]
  cutStart: boolean
  cutEnd: boolean
}

/** A window of the text around its first match, cut at word boundaries, keeping the formulas that fall in it. */
export function snippet(rich: Rich, ranges: [number, number][], before = 80, after = 160): Snippet {
  const { text } = rich
  const first = ranges[0] ?? [0, 0]
  let start = Math.max(0, first[0] - before)
  let end = Math.min(text.length, first[1] + after)
  if (start > 0) {
    const space = text.indexOf(' ', start)
    start = space >= 0 && space < first[0] ? space + 1 : start
  }
  if (end < text.length) {
    const space = text.lastIndexOf(' ', end)
    end = space > first[1] ? space : end
  }
  const mathBefore = text.slice(0, start).split(MATH).length - 1
  const mathIn = text.slice(start, end).split(MATH).length - 1
  return {
    text: text.slice(start, end),
    math: rich.math?.slice(mathBefore, mathBefore + mathIn),
    ranges: ranges
      .filter(([a, b]) => a >= start && b <= end)
      .map(([a, b]) => [a - start, b - start] as [number, number]),
    cutStart: start > 0,
    cutEnd: end < text.length,
  }
}
