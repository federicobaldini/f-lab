#!/usr/bin/env node
/**
 * Print modules as one LaTeX book (PDF), in an order where each chapter follows its prerequisites.
 *
 *   npm run book -- math/real-analysis                       # a subject
 *   npm run book -- math/number-theory/congruences           # a module (with what it depends on)
 *   npm run book -- math --title "Mathematics"               # a domain
 *   npm run book -- --all
 *
 * Options:
 *   --only         only the modules given, without their prerequisites
 *   --list         print the reading order and stop
 *   --no-figures   links instead of figures (faster, needs no Chrome)
 *   --notes FILE   add your notes to the chapters (a file exported from the Notes page)
 *   --title TEXT   title of the book
 *   --out DIR      output folder (default: dist-book)
 *
 * Needs LaTeX (latexmk, pdflatex) and Chrome or Chromium (CHROME_PATH if it is not found).
 */
import { readFileSync } from 'node:fs'
import { relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import { createServer } from 'vite'

const usage = () => readFileSync(fileURLToPath(import.meta.url), 'utf8').match(/\/\*\*\n([\s\S]*?)\n \*\//)[1].replace(/^ \* ?/gm, '')

let args
try {
  args = parseArgs({
    allowPositionals: true,
    options: {
      all: { type: 'boolean' },
      only: { type: 'boolean' },
      list: { type: 'boolean' },
      'no-figures': { type: 'boolean' },
      notes: { type: 'string' },
      title: { type: 'string' },
      out: { type: 'string', default: 'dist-book' },
      help: { type: 'boolean', short: 'h' },
    },
  })
} catch (e) {
  console.error(e.message)
  process.exit(1)
}
const { values, positionals } = args
if (values.help || (!values.all && !positionals.length)) {
  console.log(usage())
  process.exit(values.help ? 0 : 1)
}

const outDir = resolve(values.out)
const notesFile = values.notes && resolve(values.notes)
process.chdir(fileURLToPath(new URL('..', import.meta.url)))
const server = await createServer({ logLevel: 'error', server: { port: 5290, host: '127.0.0.1', open: false } })
try {
  const { modules } = await server.ssrLoadModule('/src/registry/index.ts')
  const { expandSelectors, readingOrder, withPrerequisites } = await server.ssrLoadModule('/src/book/order.ts')
  const selected = values.all ? modules.filter((m) => m.status !== 'planned').map((m) => m.id) : expandSelectors(positionals, modules)

  if (values.list) {
    const titles = new Map(modules.map((m) => [m.id, m.title]))
    let n = 0
    for (const part of readingOrder(values.only ? selected : withPrerequisites(selected, modules), modules)) {
      console.log(`\n${part.subject}${part.continued ? ' (continued)' : ''}`)
      for (const id of part.modules) console.log(`${String(++n).padStart(4)}. ${titles.get(id)}`)
    }
  } else {
    const { readExport } = await server.ssrLoadModule('/src/notes/model.ts')
    const notes = notesFile && readExport(readFileSync(notesFile, 'utf8'))
    await server.listen()
    const { buildBook } = await server.ssrLoadModule('/build/book.ts')
    const tty = process.stdout.isTTY
    let last = ''
    const result = await buildBook(
      { modules: selected, prerequisites: !values.only, title: values.title, figures: !values['no-figures'], notes },
      { origin: server.resolvedUrls.local[0], outDir },
      (message) => {
        const step = message.replace(/\d+ of /, '')
        if (tty) process.stdout.write(`\r\x1b[K${message}`)
        else if (step !== last) console.log(message)
        last = step
      },
    )
    if (tty) process.stdout.write('\r\x1b[K')
    for (const w of result.warnings) console.warn(w)
    console.log(`${result.chapters} ${result.chapters === 1 ? 'chapter' : 'chapters'}: ${relative(process.cwd(), result.pdf ?? result.tex)}`)
  }
} catch (e) {
  console.error(`\n${e.message}`)
  process.exitCode = 1
} finally {
  await server.close()
}
