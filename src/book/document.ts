/** The LaTeX document of the book: title pages, parts, chapters. Runs in the browser and in the command-line tool. */
import type { NotesData } from '@/notes/model'
import { DOMAINS, moduleById, type ModuleEntry, type Reference, subjectById } from '@/registry'
import { createParser } from '../../build/markdown'
import { type CaptionNode, captionTex, type ChapterOptions, chapterTex, escapeText, href, macroDefinitions, plainText, titleTex } from './latex'
import { annotate, type ChapterNotes } from './notes'
import type { BookPart } from './order'
import preamble from './preamble.tex?raw'

export interface BookFigure {
  /** Image file, relative to the LaTeX document. */
  file: string
  caption: CaptionNode[]
}

/** Links to pages that are not in the book, and to the interactive version of each chapter. */
const SITE = 'https://federicobaldini.github.io/f-lab'
const LICENSE = 'https://creativecommons.org/licenses/by/4.0/'

const sourceFiles = import.meta.glob<string>('/content/*/*/*/index.md', { query: '?raw', import: 'default' })

const label = (id: string) => `mod:${id}`
const tex = String.raw

export function defaultTitle(parts: readonly BookPart[]): string {
  const ids = parts.flatMap((p) => p.modules)
  const subjects = [...new Set(parts.map((p) => p.subject))]
  const domains = [...new Set(subjects.map((s) => subjectById.get(s)!.domain))]
  if (ids.length === 1) return moduleById.get(ids[0]!)!.title
  if (subjects.length === 1) return subjectById.get(subjects[0]!)!.title
  return domains.length === 1 ? DOMAINS[domains[0]!].title : 'f-lab'
}

function reference(r: Reference): string {
  const note = r.note
    ?.split(/(https?:\/\/[^\s,;)]+)/)
    .map((s, i) => (i % 2 ? href(s, tex`\nolinkurl{${s.replace(/[%#&]/g, '\\$&')}}`) : escapeText(s)))
    .join('')
  return `${escapeText(r.authors)}, \\emph{${escapeText(r.title)}}${note ? `, ${note}` : ''}${r.year ? ` (${r.year})` : ''}.`
}

/** Markdown sources of the given modules. */
export async function loadSources(ids: readonly string[]): Promise<Map<string, string>> {
  return new Map(await Promise.all(ids.map(async (id) => [id, await sourceFiles[`/content/${id}/index.md`]!()] as const)))
}

/** The complete LaTeX source. `figures` is null for a book without printed figures, `notes` for one without the reader's notes. */
export function bookTex(
  parts: readonly BookPart[],
  title: string,
  sources: ReadonlyMap<string, string>,
  figures: ReadonlyMap<string, readonly BookFigure[]> | null,
  notes: NotesData | null = null,
): string {
  const md = createParser()
  const included = new Set(parts.flatMap((p) => p.modules))
  const site = (path: string) => `${SITE}${path}`

  const link = (target: string, text: string) => {
    const [path, anchor] = target.slice(1).split('#') as [string, string?]
    const id = path.replace(/\/$/, '')
    if (!included.has(id)) return href(site(target), text)
    return tex`\hyperref[${anchor ? `${id}:${anchor}` : label(id)}]{${text}} (Ch.~\ref{${label(id)}})`
  }

  let noteNumber = 0
  const chapter = (m: ModuleEntry) => {
    const printed = figures?.get(m.id)
    const source = sources.get(m.id)
    if (source === undefined) throw new Error(`${m.id}: the text is missing`)
    let annotated: ChapterNotes
    const convert = (marks?: Pick<ChapterOptions, 'formulaText' | 'passages'>) =>
      chapterTex(md, source, {
        ...marks,
        id: m.id,
        link,
        figure: (k, component) => {
          if (!printed) return tex`\flabnofigure{Interactive figure, on the page ${href(site(`/${m.id}`), titleTex(m.title))}.}`
          if (!printed[k]) throw new Error(`figure ${k + 1} (${component}) was not printed`)
          return tex`\flabfigure{${printed[k].file}}{${captionTex(printed[k].caption).trim()}}`
        },
      })
    try {
      annotated = notes ? annotate(md, m.id, source, notes, () => ++noteNumber, convert) : { chapter: convert(), margin: '', end: '' }
    } catch (e) {
      throw new Error(`${m.id}: ${e instanceof Error ? e.message : e}`, { cause: e })
    }
    const { chapter: result, margin, end } = annotated
    if (printed && printed.length !== result.figures) throw new Error(`${m.id}: ${result.figures} figures in the text, ${printed.length} printed`)

    const builds = m.prerequisites.map((p) => {
      const name = titleTex(moduleById.get(p)!.title)
      return included.has(p) ? tex`Chapter~\ref{${label(p)}} (${name})` : `${name} (not in this book)`
    })
    return [
      tex`\chapter{${titleTex(m.title)}}\label{${label(m.id)}}`,
      margin,
      tex`{\small\itshape ${escapeText(m.summary)}\par}`,
      tex`{\small\raggedright ${builds.length ? `\\textbf{Builds on:} ${builds.join('; ')}.\\\\` : ''}\textbf{Interactive version:} ${href(site(`/${m.id}`), tex`\nolinkurl{${site(`/${m.id}`)}}`)}\par}`,
      result.body,
      result.solutions && tex`\addsec*{Solutions}

${result.solutions}`,
      m.references?.length && tex`\addsec*{References}
\begin{enumerate}
${m.references.map((r) => `\\item{} ${reference(r)}`).join('\n')}
\end{enumerate}`,
      end,
    ]
      .filter(Boolean)
      .join('\n\n')
  }

  const body = parts.map((p) => {
    const s = subjectById.get(p.subject)!
    const name = `${s.title}${p.continued ? ' (continued)' : ''}`
    const part = p.continued
      ? tex`\part{${titleTex(name)}}`
      : tex`\setpartpreamble[u][0.8\textwidth]{\bigskip\normalsize ${escapeText(s.summary)}}
\part{${titleTex(name)}}`
    return [parts.length > 1 ? part : '', ...p.modules.map((id) => chapter(moduleById.get(id)!))].filter(Boolean).join('\n\n')
  })

  const document = `${preamble}
${macroDefinitions()}
\\hypersetup{pdftitle={${plainText(title)}}}
\\title{${titleTex(title)}}
\\subtitle{From the f-lab library, in order of prerequisites}
\\author{}
\\date{\\today}
\\lowertitleback{\\small Text: f-lab, ${href(SITE, tex`\nolinkurl{${SITE}}`)}, licensed under ${href(LICENSE, 'Creative Commons Attribution 4.0 International')} (CC BY 4.0).
Figures are printed in their initial state; the captions describe the interactive versions on the site.${notes ? ' The marked passages, the notes in the margins and the sections \\emph{My notes} are by the reader, not part of f-lab.' : ''}}

\\begin{document}
\\frontmatter
\\maketitle
\\tableofcontents
\\mainmatter

${body.join('\n\n')}

\\end{document}
`
  // A link to a section or box that has no label (for example an unnamed one) goes to its chapter.
  const labels = new Set([...document.matchAll(/\\label\{([^}]*)\}/g)].map((m) => m[1]))
  return document.replace(/\\hyperref\[([^\]]*)\]/g, (all, target: string) => (labels.has(target) ? all : tex`\hyperref[${label(target.split(':')[0]!)}]`))
}

/** The first error of a LaTeX log, with a few lines of context. */
export function logError(log: string): string {
  const lines = log.split('\n')
  const at = lines.findIndex((l) => /^(!|\S+\.tex:\d+:)/.test(l))
  return (at < 0 ? lines.slice(-15) : lines.slice(at, at + 8)).join('\n').trim()
}
