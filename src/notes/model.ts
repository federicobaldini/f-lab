/**
 * The reader's notes: highlighted passages with an optional comment, one free note per
 * module, and which modules they have marked as read. They live in the browser
 * (localStorage) and can be exported to a JSON file.
 */

export interface Highlight {
  id: string
  /** Module id ("math/real-analysis/differentiation"). */
  module: string
  /** The passage as plain text, with a little context so it can be found again. */
  quote: string
  prefix: string
  suffix: string
  /** The passage as rendered HTML (formulas included), for the notes page. Sanitised before display. */
  html: string
  comment: string
  created: number
  updated: number
}

export interface ModuleNote {
  text: string
  updated: number
}

/**
 * Whether the reader has marked a module as read. Unmarking keeps the entry with `read: false`,
 * so that merging an older export does not bring the mark back.
 */
export interface ReadMark {
  read: boolean
  updated: number
}

export interface NotesData {
  version: 1
  highlights: Highlight[]
  /** Module id → note. */
  notes: Record<string, ModuleNote>
  /** Module id → read mark. Absent in exports made before the mark existed. */
  read: Record<string, ReadMark>
}

export const emptyNotes = (): NotesData => ({ version: 1, highlights: [], notes: {}, read: {} })

const MAX_TEXT = 20_000
const str = (v: unknown, max = MAX_TEXT) => (typeof v === 'string' ? v.slice(0, max) : '')
const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : 0)
const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null

/** Notes from untrusted JSON (storage or an imported file); anything malformed is dropped. */
export function parseNotes(raw: unknown): NotesData {
  const data = emptyNotes()
  if (!isObject(raw) || raw.version !== 1) return data
  for (const h of Array.isArray(raw.highlights) ? raw.highlights : []) {
    if (!isObject(h) || !str(h.id) || !str(h.module) || !str(h.quote)) continue
    data.highlights.push({
      id: str(h.id, 64),
      module: str(h.module, 200),
      quote: str(h.quote),
      prefix: str(h.prefix, 200),
      suffix: str(h.suffix, 200),
      html: str(h.html, 60_000),
      comment: str(h.comment),
      created: num(h.created),
      updated: num(h.updated),
    })
  }
  if (isObject(raw.notes))
    for (const [module, n] of Object.entries(raw.notes)) {
      if (isObject(n) && str(n.text)) data.notes[module] = { text: str(n.text), updated: num(n.updated) }
    }
  if (isObject(raw.read))
    for (const [module, r] of Object.entries(raw.read)) {
      if (isObject(r) && typeof r.read === 'boolean') data.read[module.slice(0, 200)] = { read: r.read, updated: num(r.updated) }
    }
  return data
}

/** The notes of an exported file. Throws when the file is something else. */
export function readExport(json: string): NotesData {
  let raw: unknown
  try {
    raw = JSON.parse(json)
  } catch {
    raw = null
  }
  if (!isObject(raw) || raw.version !== 1 || !Array.isArray(raw.highlights)) throw new Error('That file is not an f-lab notes export.')
  return parseNotes(raw)
}

/** Both sets of notes; where both have the same highlight, module note or read mark, the more recent wins. */
export function mergeNotes(a: NotesData, b: NotesData): NotesData {
  const byId = new Map(a.highlights.map((h) => [h.id, h]))
  for (const h of b.highlights) {
    const mine = byId.get(h.id)
    if (!mine || h.updated > mine.updated) byId.set(h.id, h)
  }
  const notes = { ...a.notes }
  for (const [module, n] of Object.entries(b.notes)) {
    const mine = notes[module]
    if (!mine || n.updated > mine.updated) notes[module] = n
  }
  const read = { ...a.read }
  for (const [module, r] of Object.entries(b.read)) {
    const mine = read[module]
    if (!mine || r.updated > mine.updated) read[module] = r
  }
  return { version: 1, highlights: [...byId.values()].sort((x, y) => x.created - y.created), notes, read }
}

/** How many notes the given modules have. */
export function countNotes(notes: NotesData, modules: Iterable<string>): number {
  const ids = new Set(modules)
  return notes.highlights.filter((h) => ids.has(h.module)).length + Object.keys(notes.notes).filter((id) => ids.has(id)).length
}

export const newId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`
