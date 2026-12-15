/** The reader's notes as shared reactive state, saved to localStorage and kept in sync across tabs. */
import { computed, ref } from 'vue'
import { emptyNotes, type Highlight, mergeNotes, newId, type NotesData, parseNotes, readExport } from './model'

const KEY = 'f-lab:notes'

function read(): NotesData {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? parseNotes(JSON.parse(raw)) : emptyNotes()
  } catch {
    return emptyNotes()
  }
}

const data = ref<NotesData>(read())
/** False when the browser refuses storage (private mode, full quota): notes then last only for this visit. */
export const saved = ref(true)

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(data.value))
    saved.value = true
  } catch {
    saved.value = false
  }
}

if (typeof window !== 'undefined')
  window.addEventListener('storage', (e) => {
    if (e.key === KEY) data.value = read()
  })

export const allNotes = computed(() => data.value)
export const highlights = computed(() => data.value.highlights)
export const moduleNotes = computed(() => data.value.notes)
/** Ids of the modules the reader has marked as read. */
export const readModules = computed(() => new Set(Object.entries(data.value.read).flatMap(([id, r]) => (r.read ? [id] : []))))
export const highlightsOf = (module: string) => data.value.highlights.filter((h) => h.module === module)

export function addHighlight(h: Pick<Highlight, 'module' | 'quote' | 'prefix' | 'suffix' | 'html'>): Highlight {
  const now = Date.now()
  const created: Highlight = { ...h, id: newId(), comment: '', created: now, updated: now }
  data.value.highlights.push(created)
  save()
  return created
}

export function setComment(id: string, comment: string) {
  const h = data.value.highlights.find((x) => x.id === id)
  if (!h || h.comment === comment) return
  h.comment = comment
  h.updated = Date.now()
  save()
}

export function removeHighlight(id: string) {
  data.value.highlights = data.value.highlights.filter((h) => h.id !== id)
  save()
}

export function setModuleNote(module: string, text: string) {
  if ((data.value.notes[module]?.text ?? '') === text) return
  if (text) data.value.notes[module] = { text, updated: Date.now() }
  else delete data.value.notes[module]
  save()
}

export function setRead(module: string, read: boolean) {
  if ((data.value.read[module]?.read ?? false) === read) return
  data.value.read[module] = { read, updated: Date.now() }
  save()
}

export function exportNotes(): string {
  return JSON.stringify(data.value, null, 2)
}

/** Adds the notes of an exported file to the current ones; returns what the file held. */
export function importNotes(json: string): NotesData {
  const incoming = readExport(json)
  data.value = mergeNotes(data.value, incoming)
  save()
  return incoming
}
