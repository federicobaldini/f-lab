/**
 * Word matching shared by the index page and find-in-page. Matching is case- and
 * accent-insensitive, works on word prefixes ("deriv" finds "derivatives"), and ignores
 * common words, so that a search for "the" finds nothing instead of everything.
 */

/** Stands for one inline formula in indexed text; the formula itself is stored separately. */
export const MATH = '￼'

/** Common English words that carry no meaning on their own. */
export const STOPWORDS = new Set(
  `a about above after again against all also am an and any are as at be because been before being below between both
  but by can could did do does doing down during each either else even every few for from further had has have having
  he her here hers him his how however i if in into is it its itself just let like may me might more most much must my
  no none nor not now of off on once only or other our ours out over own same she should since so some such than that the
  their theirs them then there these they this those through thus to too under until up upon us very via was we were
  what when where whether which while who whom whose why will with within without would yet you your`.split(/\s+/),
)

/** Shortest word that may be searched on its own. */
export const MIN_WORD = 3

/**
 * Lower case without accents, one output character per input UTF-16 unit, so that
 * positions in the folded string are positions in the original.
 */
export function fold(s: string): string {
  let out = ''
  for (let i = 0; i < s.length; i++) {
    const ch = s[i]!
    const f = ch.normalize('NFKD')[0]!.toLowerCase()[0]!
    out += f
  }
  return out
}

/** A crude singular, used as a prefix: "derivatives" → "derivative", "singularities" → "singularity". */
export function stem(word: string): string {
  if (word.length >= 7 && word.endsWith('ies')) return `${word.slice(0, -3)}y`
  if (word.length > 3 && word.endsWith('s') && !/(ss|us|is)$/.test(word)) return word.slice(0, -1)
  return word
}

/** Folded words of a string, formulas skipped. */
export const words = (s: string) => fold(s).split(/[^a-z0-9]+/).filter(Boolean)

/** Grouping key of a term: "Derivatives" and "derivative" share one. */
export const termKey = (s: string) => words(s).map(stem).join(' ')

/** Why a query has no pattern, or null if it has one. */
export function queryProblem(query: string): 'empty' | 'common' | null {
  const ws = words(query)
  if (!ws.length) return 'empty'
  return ws.some((w) => w.length >= MIN_WORD && !STOPWORDS.has(w)) ? null : 'common'
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/**
 * The query as a global regex over folded text: its words in order, each matched as a
 * word prefix, separated by at most a few non-letters. Null if the query has no
 * meaningful word (see `queryProblem`).
 */
export function queryPattern(query: string): RegExp | null {
  if (queryProblem(query)) return null
  const parts = words(query).map((w) => {
    const s = stem(w)
    // "singularity" also finds "singularities".
    const head = s.length >= 6 && s.endsWith('y') ? `${escape(s.slice(0, -1))}(?:y|ie)` : escape(s)
    return `${head}[a-z0-9]*`
  })
  return new RegExp(`(?<![a-z0-9])${parts.join('[^a-z0-9]{1,3}')}`, 'g')
}

/** Start and end of every match of the pattern in the text (folded internally). */
export function matchesIn(text: string, pattern: RegExp): [number, number][] {
  const folded = fold(text)
  const out: [number, number][] = []
  pattern.lastIndex = 0
  for (let m = pattern.exec(folded); m; m = pattern.exec(folded)) {
    out.push([m.index, m.index + m[0].length])
    if (m[0].length === 0) pattern.lastIndex++
  }
  return out
}
