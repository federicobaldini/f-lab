/** Builds the PDF of a book in the browser: figures, LaTeX source, typesetting. */
import * as Comlink from 'comlink'
import type { NotesData } from '@/notes/model'
import { moduleById } from '@/registry'
import { bookTex, defaultTitle, loadSources, logError } from './document'
import { captureFigures } from './figures'
import type { BookPart } from './order'
import type { TexApi } from './tex.worker'

export { defaultTitle }

export interface BuildOptions {
  parts: readonly BookPart[]
  /** Empty: chosen from the contents. */
  title: string
  figures: boolean
  /** The reader's notes, printed in the margins; null to leave them out. */
  notes: NotesData | null
  signal: AbortSignal
  progress: (message: string) => void
}

export async function buildPdf({ parts, title, figures, notes, signal, progress }: BuildOptions): Promise<Blob> {
  const ids = parts.flatMap((p) => p.modules)
  const worker = new Worker(new URL('./tex.worker.ts', import.meta.url), { type: 'module', name: 'tex' })
  const stopped = new Promise<never>((_, reject) => {
    worker.onerror = (e) => reject(new Error(`The LaTeX engine stopped: ${e.message || 'it could not be loaded'}.`))
    signal.addEventListener('abort', () => reject(signal.reason), { once: true })
  })
  stopped.catch(() => {}) // also when it rejects while nothing is waiting for it
  try {
    const tex = Comlink.wrap<TexApi>(worker)
    // Downloaded while the figures are drawn.
    const engine = tex.load()
    engine.catch(() => {})
    // Before the figures, which take the longest: a network error shows at once.
    const sources = await Promise.race([loadSources(ids), stopped])

    const captured = figures
      ? await captureFigures(ids, signal, (n) => progress(`Drawing the figures: chapter ${n} of ${ids.length}, ${moduleById.get(ids[n - 1]!)!.title}`))
      : null
    progress('Writing the LaTeX source')
    const source = bookTex(parts, title.trim() || defaultTitle(parts), sources, captured?.figures ?? null, notes)

    progress('Loading LaTeX')
    await Promise.race([engine, stopped])
    const files = new Map<string, Uint8Array>([['book.tex', new TextEncoder().encode(source)], ...(captured?.files ?? [])])
    const result = await Promise.race([
      tex.compile(files, Comlink.proxy((pass: number) => progress(`Typesetting, pass ${pass} of ${Math.max(3, pass)}`))),
      stopped,
    ])
    if ('log' in result) throw new Error(`LaTeX failed:\n${logError(result.log)}`)
    return new Blob([result.pdf], { type: 'application/pdf' })
  } finally {
    worker.terminate()
  }
}
