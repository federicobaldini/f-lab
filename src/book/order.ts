/**
 * Linear reading order of a book made from selected modules. Pure functions, no Vue.
 *
 * A book is a list of parts. A part is a run of modules of one subject, and every module comes
 * after all its prerequisites that are in the book.
 */
import type { GraphNode } from '../registry/graph'
import { ancestorSets } from '../registry/layout'

export interface BookModule extends GraphNode {
  subject: string
  slug: string
  order: number
  status: string
}

export interface BookPart {
  subject: string
  /** True when an earlier part already opened this subject. */
  continued: boolean
  modules: string[]
}

const isOverview = (m: BookModule) => m.slug === 'overview'
const isWritten = (m: BookModule) => m.status !== 'planned'

/**
 * Written modules matched by selectors: a module ("math/real-analysis/series"), a subject
 * ("math/real-analysis") or a domain ("math"). Throws on a selector that matches nothing written.
 */
export function expandSelectors(selectors: readonly string[], library: readonly BookModule[]): string[] {
  const out = new Set<string>()
  for (const raw of selectors) {
    const s = raw.replace(/^\/+|\/+$/g, '')
    const matches = library.filter((m) => s !== '' && (m.id === s || m.id.startsWith(`${s}/`)))
    if (!matches.length) throw new Error(`no module matches "${raw}"`)
    const written = matches.filter(isWritten)
    if (!written.length) throw new Error(`"${raw}" is planned but not written yet`)
    for (const m of written) out.add(m.id)
  }
  return [...out]
}

/** The selection together with every written module it depends on, directly or transitively. */
export function withPrerequisites(selected: Iterable<string>, library: readonly BookModule[]): Set<string> {
  const ancestors = ancestorSets(library)
  const written = new Set(library.filter(isWritten).map((m) => m.id))
  const out = new Set(selected)
  for (const id of [...out]) for (const a of ancestors.get(id) ?? []) if (written.has(a)) out.add(a)
  return out
}

/**
 * Order the selected modules so that each follows its prerequisites, changing subject as rarely as
 * possible. Dependencies that pass through modules outside the selection still count.
 *
 * Greedy: among the subjects that can continue now, prefer one that can be finished without
 * interruption, then one that rests on fewer modules of other subjects in the whole library
 * (so the foundations come first). Inside a subject the `order` field decides. A subject opens
 * with its overview, which is never a reason to open the subject early.
 */
export function readingOrder(selected: Iterable<string>, library: readonly BookModule[]): BookPart[] {
  const byId = new Map(library.map((m) => [m.id, m]))
  const ancestors = ancestorSets(library)
  const remaining = new Set([...selected].filter((id) => byId.has(id)))

  const external = new Map<string, Set<string>>()
  for (const m of library) {
    const set = external.get(m.subject) ?? new Set<string>()
    external.set(m.subject, set)
    for (const a of ancestors.get(m.id)!) if (byId.get(a)!.subject !== m.subject) set.add(a)
  }

  /** Modules of a subject that can be read one after the other, starting now. */
  const run = (subject: string) => {
    const left = [...remaining]
      .map((id) => byId.get(id)!)
      .filter((m) => m.subject === subject)
      .sort((a, b) => Number(isOverview(b)) - Number(isOverview(a)) || a.order - b.order || a.id.localeCompare(b.id))
    const total = left.length
    const modules: BookModule[] = []
    const done = new Set<string>()
    for (;;) {
      const i = left.findIndex((m) => [...ancestors.get(m.id)!].every((a) => !remaining.has(a) || done.has(a)))
      if (i < 0) break
      const [m] = left.splice(i, 1)
      modules.push(m!)
      done.add(m!.id)
    }
    return { subject, modules, complete: modules.length === total }
  }

  const parts: BookPart[] = []
  const opened = new Set<string>()
  while (remaining.size) {
    const subjects = [...new Set([...remaining].map((id) => byId.get(id)!.subject))]
    const [best] = subjects
      .map(run)
      .filter((r) => r.complete || r.modules.some((m) => !isOverview(m)))
      .sort(
        (a, b) =>
          Number(b.complete) - Number(a.complete) ||
          external.get(a.subject)!.size - external.get(b.subject)!.size ||
          a.subject.localeCompare(b.subject),
      )
    if (!best) throw new Error('the prerequisite graph has a cycle')
    parts.push({ subject: best.subject, continued: opened.has(best.subject), modules: best.modules.map((m) => m.id) })
    opened.add(best.subject)
    for (const m of best.modules) remaining.delete(m.id)
  }
  return parts
}
