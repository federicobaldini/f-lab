/**
 * Term index: the vocabulary of every module, read from the parsed Markdown so that it
 * follows the authoring conventions instead of counting words.
 *
 * Terms are the bold text of a section (in a definition box: the term being defined),
 * the names of boxes ("::: theorem Fermat") and the headings. Every paragraph is also
 * kept, with the heading or box it sits in, so the index page can show where any word
 * is mentioned. Ids match the ones build/markdown.ts gives to headings and boxes.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
import { createMarkdownExit, type MarkdownExit, type Token } from 'markdown-exit'
import type { Plugin } from 'vite'
import { MATH, queryProblem } from '../src/glossary/text'
import type { IndexedBlock, IndexedTerm, Rich, TermIndex } from '../src/glossary/types'
import { ENVIRONMENTS, setupMarkdown, slugify } from './markdown'

/** Boxes whose bold text is the term being defined. */
const DEFINING = new Set(['definition', 'model', 'assumption'])
/** Boxes whose names are not terms. */
const UNNAMED = new Set(['proof', 'solution', 'derivation'])
/** Longer bold text is an emphasised sentence, not a term. */
const MAX_TERM_WORDS = 4

export function createParser(): MarkdownExit {
  const md = createMarkdownExit({ html: true, typographer: true, linkify: false })
  setupMarkdown(md)
  return md
}

/** Prose of inline tokens, with formulas set aside. */
function rich(children: Token[] | null): Rich {
  let text = ''
  const math: string[] = []
  for (const c of children ?? []) {
    if (c.type === 'text' || c.type === 'code_inline') text += c.content
    else if (c.type === 'softbreak' || c.type === 'hardbreak') text += ' '
    else if (c.type === 'math_inline') {
      text += MATH
      math.push(c.content)
    } else if (c.type === 'math_inline_double') {
      // Shown inline in snippets: no equation number, which only display mode allows.
      text += MATH
      math.push(`\\displaystyle ${c.content.replace(/\\tag\*?\{[^}]*\}/g, '')}`)
    }
  }
  text = text.replace(/\s+/g, ' ').trim()
  return math.length ? { text, math } : { text }
}

/** Children between each strong_open and its strong_close. */
function boldSpans(children: Token[] | null): Token[][] {
  const spans: Token[][] = []
  let depth = 0
  let current: Token[] = []
  for (const c of children ?? []) {
    if (c.type === 'strong_open') {
      if (depth++ === 0) current = []
    } else if (c.type === 'strong_close') {
      if (--depth === 0) spans.push(current)
    } else if (depth > 0) current.push(c)
  }
  return spans
}

const wordCount = (r: Rich) => r.text.split(/\s+/).filter((w) => /\p{L}/u.test(w)).length

/** Terms and blocks of one module's index.md. */
export function indexModule(md: MarkdownExit, module: string, source: string): TermIndex {
  const tokens = md.parse(source, {})
  const terms: IndexedTerm[] = []
  const blocks: IndexedBlock[] = []
  let heading: { anchor: string | null; title: Rich } | null = null
  const boxes: { kind: string; label: Rich; anchor: string | null }[] = []
  let counter = 0

  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i]!
    const box = /^container_(\w+)_(open|close)$/.exec(t.type)
    if (box) {
      const kind = box[1]!
      if (box[2] === 'close') {
        boxes.pop()
        continue
      }
      const spec = ENVIRONMENTS[kind as keyof typeof ENVIRONMENTS]
      const name = t.info.trim().slice(kind.length).trim()
      const base = spec ? spec.label + (spec.numbered ? ` ${++counter}` : '') : kind
      const nameRich = name ? rich(md.parseInline(name, {})[0]?.children ?? null) : null
      const anchor = name ? `${kind}-${slugify(name)}` : null
      const label: Rich = nameRich ? { ...nameRich, text: `${base} (${nameRich.text})` } : { text: base }
      boxes.push({ kind, label, anchor })
      if (nameRich?.text && !UNNAMED.has(kind)) terms.push({ ...nameRich, kind, module, anchor, where: { text: base } })
      continue
    }

    if (t.type === 'heading_open') {
      const title = rich(tokens[i + 1]?.children ?? null)
      const anchor = t.attrGet('id')
      heading = { anchor, title }
      if (anchor && title.text) terms.push({ ...title, kind: 'section', module, anchor, where: { text: '' } })
      i += 2 // inline, heading_close
      continue
    }

    if (t.type !== 'inline') continue
    const text = rich(t.children)
    if (!text.text) continue
    const box_ = boxes.at(-1)
    const anchor = [...boxes].reverse().find((b) => b.anchor)?.anchor ?? heading?.anchor ?? null
    const where = box_?.label ?? heading?.title ?? { text: '' }
    blocks.push({ ...text, module, anchor, where })

    const defining = boxes.some((b) => DEFINING.has(b.kind))
    for (const span of boldSpans(t.children)) {
      const term = rich(span)
      term.text = term.text.replace(/[\s.,:;]+$/, '')
      const n = wordCount(term)
      // "every", "only at $x$": emphasis on a common word, not a term.
      if (n === 0 || n > MAX_TERM_WORDS || queryProblem(term.text)) continue
      terms.push({ ...term, kind: defining ? 'definition' : 'bold', module, anchor, where })
    }
  }
  return { terms, blocks }
}

/** Module ids (domain/subject/topic) that have an index.md, under contentDir. */
export function moduleSources(contentDir: string): { id: string; file: string }[] {
  const out: { id: string; file: string }[] = []
  const dirs = (p: string) => readdirSync(p).filter((n) => !n.startsWith('.') && statSync(join(p, n)).isDirectory())
  for (const domain of dirs(contentDir))
    for (const subject of dirs(join(contentDir, domain)))
      for (const topic of dirs(join(contentDir, domain, subject))) {
        const file = join(contentDir, domain, subject, topic, 'index.md')
        try {
          statSync(file)
        } catch {
          continue
        }
        out.push({ id: relative(contentDir, join(contentDir, domain, subject, topic)).split(sep).join('/'), file })
      }
  return out.sort((a, b) => a.id.localeCompare(b.id))
}

export function buildTermIndex(contentDir: string): { index: TermIndex; files: string[] } {
  const md = createParser()
  const index: TermIndex = { terms: [], blocks: [] }
  const sources = moduleSources(contentDir)
  for (const { id, file } of sources) {
    const part = indexModule(md, id, readFileSync(file, 'utf8'))
    index.terms.push(...part.terms)
    index.blocks.push(...part.blocks)
  }
  return { index, files: sources.map((s) => s.file) }
}

const VIRTUAL_ID = 'virtual:term-index'
const RESOLVED_ID = `\0${VIRTUAL_ID}`

/** Serves the term index as `virtual:term-index`, rebuilt when a module's text changes. */
export function termIndex(contentDir: string): Plugin {
  return {
    name: 'f-lab:term-index',
    resolveId: (id) => (id === VIRTUAL_ID ? RESOLVED_ID : undefined),
    load(id) {
      if (id !== RESOLVED_ID) return
      const { index, files } = buildTermIndex(contentDir)
      for (const f of files) this.addWatchFile(f)
      return `export default JSON.parse(${JSON.stringify(JSON.stringify(index))})`
    },
    handleHotUpdate({ file, server }) {
      if (!file.endsWith('/index.md') || !file.includes('/content/')) return
      const mod = server.moduleGraph.getModuleById(RESOLVED_ID)
      if (mod) server.moduleGraph.invalidateModule(mod)
    },
  }
}
