/**
 * The book with vector figures, for `npm run book`: the same document as the Book page
 * (src/book/document.ts), with figures printed by Chrome and compiled by the LaTeX installation.
 * Loaded through Vite (`ssrLoadModule`), because the registry finds the content with `import.meta.glob`.
 */
import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { type BookFigure, bookTex, defaultTitle, loadSources, logError } from '../src/book/document'
import { readingOrder, withPrerequisites } from '../src/book/order'
import { countNotes, type NotesData } from '../src/notes/model'
import { moduleById, modules } from '../src/registry'
import { printFigures } from './book-figures'
import { findChrome, which } from './chrome'

export interface BookOptions {
  modules: readonly string[]
  /** Add the written modules that the selection depends on. */
  prerequisites?: boolean
  title?: string
  figures?: boolean
  /** The reader's notes, printed in the margins. */
  notes?: NotesData
}

export interface BookResult {
  tex: string
  /** Null when no LaTeX installation was found: the source is written all the same. */
  pdf: string | null
  chapters: number
  warnings: string[]
}

export type Progress = (message: string) => void

function latexmk(command: string, cwd: string, onPass: (pass: number) => void): Promise<void> {
  return new Promise((done, reject) => {
    const child = spawn(command, ['-pdf', '-interaction=nonstopmode', '-halt-on-error', '-file-line-error', '-no-shell-escape', 'book.tex'], { cwd, stdio: ['ignore', 'pipe', 'pipe'] })
    let passes = 0
    let output = ''
    const read = (chunk: Buffer) => {
      output = (output + chunk.toString()).slice(-20_000)
      if (/This is pdfTeX/.test(chunk.toString())) onPass(++passes)
    }
    child.stdout.on('data', read)
    child.stderr.on('data', read)
    child.once('error', reject)
    child.once('close', (code) => {
      if (code === 0) return done()
      const log = join(cwd, 'book.log')
      reject(new Error(`LaTeX failed (see ${log}):\n${logError(existsSync(log) ? readFileSync(log, 'latin1') : output)}`))
    })
  })
}

export async function buildBook(options: BookOptions, env: { origin: string; outDir: string }, progress: Progress): Promise<BookResult> {
  for (const id of options.modules) if (!moduleById.get(id)?.load) throw new Error(`"${id}" is not a written module`)
  if (!options.modules.length) throw new Error('no module selected')
  const selected = options.prerequisites === false ? new Set(options.modules) : withPrerequisites(options.modules, modules)
  const parts = readingOrder(selected, modules)
  const ids = parts.flatMap((p) => p.modules)
  const warnings: string[] = []
  if (options.notes && !countNotes(options.notes, ids)) warnings.push('The notes file has no notes on these modules.')

  // A clean folder: files of an earlier selection must not survive.
  for (const f of ['book.tex', 'book.pdf', 'figures']) rmSync(join(env.outDir, f), { recursive: true, force: true })
  mkdirSync(env.outDir, { recursive: true })

  let figures: Map<string, BookFigure[]> | null = null
  if (options.figures !== false) {
    const chrome = findChrome()
    if (chrome) {
      progress('Drawing the figures')
      figures = await printFigures({ chrome, origin: env.origin, modules: ids, outDir: env.outDir }, (n) => progress(`Printing figures, chapter ${n} of ${ids.length}`))
    } else warnings.push('Chrome was not found, so figures are replaced by links. Set CHROME_PATH to its executable.')
  }

  progress('Writing the LaTeX source')
  const file = join(env.outDir, 'book.tex')
  writeFileSync(file, bookTex(parts, options.title?.trim() || defaultTitle(parts), await loadSources(ids), figures, options.notes ?? null))

  const command = which('latexmk')
  if (!command || !which('pdflatex')) {
    warnings.push('No LaTeX installation was found (latexmk and pdflatex): only the source was written.')
    return { tex: file, pdf: null, chapters: ids.length, warnings }
  }
  await latexmk(command, env.outDir, (pass) => progress(`Typesetting, pass ${pass}`))
  return { tex: file, pdf: join(env.outDir, 'book.pdf'), chapters: ids.length, warnings }
}
