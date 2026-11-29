/** Scroll-spy logic for the module table of contents (pure, unit-tested). */

export interface TocHeading {
  id: string
  level: number
  /** Distance of the heading from the top of the viewport, in px. */
  top: number
}

export interface ActiveSection {
  /** The heading the reader is currently in (null above the first one). */
  active: string | null
  /** The enclosing level-2 heading when `active` is a level-3 heading, else `active`. */
  section: string | null
}

/**
 * The active heading is the last one whose top has crossed `offset` (just below the sticky header).
 * At the very bottom of the page the last heading wins, so short final sections can still be reached.
 */
export function activeSection(headings: readonly TocHeading[], offset: number, atBottom: boolean): ActiveSection {
  let index = -1
  for (let k = 0; k < headings.length; k++) if (headings[k]!.top <= offset) index = k
  if (atBottom && headings.length) index = headings.length - 1
  if (index < 0) return { active: null, section: null }
  const active = headings[index]!
  let section = active.id
  if (active.level > 2) {
    for (let k = index - 1; k >= 0; k--) {
      if (headings[k]!.level === 2) {
        section = headings[k]!.id
        break
      }
    }
  }
  return { active: active.id, section }
}
