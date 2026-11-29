/**
 * Content discovery. Every module is found by globbing content/<domain>/<subject>/<topic>/meta.ts;
 * nothing needs to be registered by hand. Metadata is eager (tiny), pages are lazy chunks.
 */
import type { Component } from 'vue'
import { DOMAINS, type DomainId, type ModuleMeta, type SubjectMeta } from './types'

export * from './types'

export interface ModuleEntry extends ModuleMeta {
  id: string
  domain: DomainId
  subject: string
  slug: string
  /** Lazy loader of the compiled index.md (absent for planned modules). */
  load?: () => Promise<{ default: Component }>
}

export interface SubjectEntry extends SubjectMeta {
  id: string
  domain: DomainId
  slug: string
  modules: ModuleEntry[]
}

const metaFiles = import.meta.glob<ModuleMeta>('/content/*/*/*/meta.ts', { eager: true, import: 'default' })
const pageFiles = import.meta.glob<{ default: Component }>('/content/*/*/*/index.md')
const subjectFiles = import.meta.glob<SubjectMeta>('/content/*/*/subject.ts', { eager: true, import: 'default' })

const idFromPath = (path: string) => path.replace(/^\/content\//, '').replace(/\/(meta\.ts|index\.md|subject\.ts)$/, '')

export const modules: ModuleEntry[] = Object.entries(metaFiles)
  .map(([path, meta]) => {
    const id = idFromPath(path)
    const [domain, subject, slug] = id.split('/') as [DomainId, string, string]
    return { ...meta, id, domain, subject: `${domain}/${subject}`, slug, load: pageFiles[`/content/${id}/index.md`] }
  })
  .sort((a, b) => a.subject.localeCompare(b.subject) || a.order - b.order)

export const moduleById = new Map(modules.map((m) => [m.id, m]))

export const subjects: SubjectEntry[] = Object.entries(subjectFiles)
  .map(([path, meta]) => {
    const id = idFromPath(path)
    const [domain, slug] = id.split('/') as [DomainId, string]
    return { ...meta, id, domain, slug, modules: modules.filter((m) => m.subject === id) }
  })
  // Subjects are listed alphabetically by title within each domain.
  .sort((a, b) => DOMAINS[a.domain].order - DOMAINS[b.domain].order || a.title.localeCompare(b.title, 'en'))

export const subjectById = new Map(subjects.map((s) => [s.id, s]))

/** Structural problems specific to files on disk (graph problems: see graph.ts). */
export function fileIssues(): { id: string; message: string }[] {
  const issues: { id: string; message: string }[] = []
  for (const m of modules) {
    if (!(m.domain in DOMAINS)) issues.push({ id: m.id, message: `unknown domain "${m.domain}"` })
    if (!subjectById.has(m.subject)) issues.push({ id: m.id, message: `missing content/${m.subject}/subject.ts` })
    if (m.status !== 'planned' && !m.load) issues.push({ id: m.id, message: `status "${m.status}" but no index.md` })
    if (m.status === 'planned' && m.load) issues.push({ id: m.id, message: 'has index.md but status is "planned"' })
  }
  for (const path of Object.keys(pageFiles)) {
    if (!moduleById.has(idFromPath(path))) issues.push({ id: idFromPath(path), message: 'index.md without meta.ts' })
  }
  return issues
}
