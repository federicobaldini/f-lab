/** Prints every figure of the chosen modules to a PDF file, from the app's /book/figures page. */
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { ChromeClosedError, withPage } from './chrome'
import type { BookFigure } from '../src/book/document'
import type { CaptionNode } from '../src/book/latex'

export interface PrintOptions {
  chrome: string
  origin: string
  modules: readonly string[]
  outDir: string
}

const CSS_DPI = 96
const MODULE_TIMEOUT = 60_000

function withTimeout<T>(work: Promise<T>, message: string): Promise<T> {
  let timer: ReturnType<typeof setTimeout>
  const timeout = new Promise<never>((_, reject) => (timer = setTimeout(() => reject(new Error(message)), MODULE_TIMEOUT)))
  return Promise.race([work, timeout]).finally(() => clearTimeout(timer))
}

export async function printFigures(
  options: PrintOptions,
  progress: (module: number) => void,
): Promise<Map<string, BookFigure[]>> {
  mkdirSync(join(options.outDir, 'figures'), { recursive: true })
  const out = new Map<string, BookFigure[]>()
  // Headless Chrome occasionally quits on its own; a new one continues from the interrupted module.
  for (let retries = 2; ; retries--) {
    try {
      await printInto(out, options, progress)
      return out
    } catch (e) {
      if (!(e instanceof ChromeClosedError) || retries === 0) throw e
    }
  }
}

async function printInto(out: Map<string, BookFigure[]>, options: PrintOptions, progress: (module: number) => void): Promise<void> {
  await withPage(options.chrome, new URL('book/figures', options.origin).href, async ({ send, evaluate }) => {
    const deadline = Date.now() + MODULE_TIMEOUT
    // Evaluation fails while the page loads, and when Vite reloads it after bundling a dependency.
    while (!(await evaluate<boolean>('!!window.bookFigures').catch(() => false))) {
      if (Date.now() > deadline) throw new Error('the figure page did not load')
      await new Promise((r) => setTimeout(r, 100))
    }

    for (const [m, id] of options.modules.entries()) {
      if (out.has(id)) continue
      progress(m + 1)
      const print = async () => {
        const captions = await evaluate<CaptionNode[][]>(`window.bookFigures.open(${JSON.stringify(id)})`)
        const list: BookFigure[] = []
        for (const [i, caption] of captions.entries()) {
          const { width, height } = await evaluate<{ width: number; height: number }>(`window.bookFigures.show(${i})`)
          const { data } = await send<{ data: string }>('Page.printToPDF', {
            printBackground: true,
            paperWidth: width / CSS_DPI,
            paperHeight: height / CSS_DPI,
            marginTop: 0,
            marginBottom: 0,
            marginLeft: 0,
            marginRight: 0,
            pageRanges: '1',
          })
          const file = `figures/${id.replaceAll('/', '-')}-${i + 1}.pdf`
          writeFileSync(join(options.outDir, file), Buffer.from(data, 'base64'))
          list.push({ file, caption })
        }
        return list
      }
      out.set(id, await withTimeout(print(), `${id}: the figures did not finish drawing`))
    }
  })
}
