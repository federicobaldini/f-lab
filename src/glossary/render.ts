/** HTML for indexed text: formulas through KaTeX, matches in <mark>. */
import katex from 'katex'
import { texMacros } from '@/viz/tex-macros'
import { MATH } from './text'
import type { Rich } from './types'

const ESCAPES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }
const escapeChar = (c: string) => ESCAPES[c] ?? c

const formula = (tex: string) => katex.renderToString(tex, { throwOnError: false, macros: { ...texMacros } })

export function richHtml(rich: Rich, marks: [number, number][] = []): string {
  let html = ''
  let math = 0
  let mark = 0
  let open = false
  for (let i = 0; i < rich.text.length; i++) {
    if (!open && marks[mark] && i === marks[mark]![0]) {
      html += '<mark>'
      open = true
    }
    const c = rich.text[i]!
    html += c === MATH ? formula(rich.math?.[math++] ?? '') : escapeChar(c)
    if (open && i + 1 === marks[mark]![1]) {
      html += '</mark>'
      open = false
      mark++
    }
  }
  return open ? `${html}</mark>` : html
}
