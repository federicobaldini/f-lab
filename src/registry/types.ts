/**
 * Content model. A module lives at content/<domain>/<subject>/<topic>/ and its id is
 * that path ("math/complex-analysis/holomorphy"). Ids are never written by hand in
 * meta.ts — they are derived from the folder — except inside `prerequisites`.
 */

export const DOMAINS = {
  math: { title: 'Mathematics', order: 1 },
  physics: { title: 'Physics', order: 2 },
  chemistry: { title: 'Chemistry', order: 3 },
  biology: { title: 'Biology', order: 4 },
  engineering: { title: 'Engineering', order: 5 },
} as const

export type DomainId = keyof typeof DOMAINS

/** Expected background of the reader, not difficulty of the visuals. */
export type Level = 'introductory' | 'undergraduate' | 'graduate' | 'research'

/**
 * - `planned`: only meta.ts exists; shown dimmed in the library and graph (a roadmap entry).
 * - `draft`: index.md exists but the module is incomplete; visible, flagged as draft.
 * - `published`: complete and reviewed.
 */
export type Status = 'planned' | 'draft' | 'published'

export interface Reference {
  authors: string
  title: string
  year?: number
  /** Publisher, journal, chapter, or a URL. */
  note?: string
}

export interface ModuleMeta {
  title: string
  /** One or two sentences: what the reader will understand after the module. */
  summary: string
  level: Level
  status: Status
  /** Position within the subject's reading order. */
  order: number
  /** Ids of modules that should be understood first (any domain). */
  prerequisites: string[]
  tags: string[]
  /** Planned modules: an outline of intended content, used when the module is implemented. */
  outline?: string[]
  references?: Reference[]
}

/** Subjects are listed alphabetically by title within their domain, so there is no order field. */
export interface SubjectMeta {
  title: string
  summary: string
}

/** Identity helpers that give meta.ts files type checking and editor completion. */
export const defineModule = (meta: ModuleMeta): ModuleMeta => meta
export const defineSubject = (meta: SubjectMeta): SubjectMeta => meta
