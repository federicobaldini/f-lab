/** Pictures of the figures of the chosen modules, drawn by the /book/figures page in a hidden frame. */
import type { BookFigure } from './document'
import type { CaptionNode } from './latex'

/** What the page exposes as `window.bookFigures`. Also used by build/book-figures.ts. */
export interface BookFiguresPage {
  /** Draw the figures of a module and return their captions, in the order of the text. */
  open: (module: string) => Promise<CaptionNode[][]>
  /** Put one figure of the open module alone on the page and return its size in CSS pixels. */
  show: (index: number) => Promise<{ width: number; height: number }>
  /** The same, as a PNG file. */
  capture: (index: number) => Promise<Uint8Array<ArrayBuffer>>
}

declare global {
  interface Window {
    bookFigures?: BookFiguresPage
  }
}

/** Time without progress before giving up. Hidden tabs do not draw, so only visible time counts. */
const TIMEOUT = 60_000

function whileVisible<T>(work: Promise<T>, signal: AbortSignal, message: string): Promise<T> {
  return new Promise((resolve, reject) => {
    let left = TIMEOUT
    const timer = setInterval(() => {
      if (!document.hidden && (left -= 500) <= 0) stop(() => reject(new Error(message)))
    }, 500)
    const abort = () => stop(() => reject(signal.reason))
    const stop = (then: () => void) => {
      clearInterval(timer)
      signal.removeEventListener('abort', abort)
      then()
    }
    signal.addEventListener('abort', abort)
    work.then(
      (value) => stop(() => resolve(value)),
      (error) => stop(() => reject(error)),
    )
  })
}

export interface CapturedFigures {
  figures: Map<string, BookFigure[]>
  files: Map<string, Uint8Array<ArrayBuffer>>
}

export async function captureFigures(modules: readonly string[], signal: AbortSignal, progress: (module: number) => void): Promise<CapturedFigures> {
  const frame = document.createElement('iframe')
  frame.src = `${import.meta.env.BASE_URL}book/figures`
  frame.tabIndex = -1
  frame.setAttribute('aria-hidden', 'true')
  // Outside the window but laid out: a frame with `display: none` does not draw.
  frame.style.cssText = 'position:fixed;left:-5000px;top:0;width:1000px;height:1200px;border:0'
  document.body.append(frame)
  try {
    const ready = (async () => {
      while (!frame.contentWindow?.bookFigures) {
        signal.throwIfAborted()
        await new Promise((r) => setTimeout(r, 50))
      }
      return frame.contentWindow.bookFigures
    })()
    const page = await whileVisible(ready, signal, 'The figures could not be loaded.')
    const figures: CapturedFigures['figures'] = new Map()
    const files: CapturedFigures['files'] = new Map()
    for (const [m, id] of modules.entries()) {
      progress(m + 1)
      const failed = `${id}: the figures did not finish drawing.`
      const captions = await whileVisible(page.open(id), signal, failed)
      const list: BookFigure[] = []
      for (const [i, caption] of captions.entries()) {
        const file = `figures/${id.replaceAll('/', '-')}-${i + 1}.png`
        files.set(file, await whileVisible(page.capture(i), signal, failed))
        list.push({ file, caption })
      }
      figures.set(id, list)
    }
    return { figures, files }
  } finally {
    frame.remove()
  }
}
