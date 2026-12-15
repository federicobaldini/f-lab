/**
 * Formulas in what the reader types: `$…$` in a line, `$$…$$` on its own. As in most Markdown, a single
 * dollar opens a formula only before a character and closes it only after one, so "from $5 to $6" stays
 * text. `\$` is a dollar sign.
 */
export type NotePart = { text: string } | { tex: string; display: boolean; source: string }

const MATH = /\\\$|\$\$((?:\\[\s\S]|[^$\\])+)\$\$|\$(?![\s$])((?:\\[\s\S]|[^$\\\n])*?)(?<!\s)\$(?!\d)/g

export function splitMath(text: string): NotePart[] {
  const parts: NotePart[] = []
  const addText = (s: string) => {
    const last = parts.at(-1)
    if (!s) return
    if (last && 'text' in last) last.text += s
    else parts.push({ text: s })
  }
  let at = 0
  for (const m of text.matchAll(MATH)) {
    addText(text.slice(at, m.index))
    at = m.index + m[0].length
    const tex = (m[1] ?? m[2])?.trim()
    if (tex) parts.push({ tex, display: m[1] !== undefined, source: m[0] })
    else addText(m[0] === '\\$' ? '$' : m[0])
  }
  addText(text.slice(at))
  return parts
}

export const hasMath = (text: string) => splitMath(text).some((p) => 'tex' in p)
