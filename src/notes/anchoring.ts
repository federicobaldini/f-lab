/**
 * Finding a passage again by its text, not by its position on screen, so a highlight
 * survives a different layout and small edits to the module around it.
 *
 * The page text is read from the prose without what is not prose: the hidden MathML copy
 * of each formula, figures (their labels change while you drag) and form controls.
 */

export const CONTEXT_CHARS = 32

/** Elements whose text is not part of the readable prose. */
export const NOT_PROSE = '.katex-mathml, figure, button, input, textarea, select, script, style, [data-no-annotate]'
/** Formulas are highlighted whole or not at all. */
export const FORMULA = '.math-inline, .math-display'

function commonSuffix(a: string, b: string): number {
  let n = 0
  while (n < a.length && n < b.length && a[a.length - 1 - n] === b[b.length - 1 - n]) n += 1
  return n
}

function commonPrefix(a: string, b: string): number {
  let n = 0
  while (n < a.length && n < b.length && a[n] === b[n]) n += 1
  return n
}

/** Where the quote starts in the text: among repeated quotes, the one whose surroundings match best; -1 if absent. */
export function locateQuote(text: string, quote: string, prefix: string, suffix: string): number {
  let best = -1
  let bestScore = -1
  for (let at = text.indexOf(quote); at >= 0; at = text.indexOf(quote, at + 1)) {
    const before = text.slice(Math.max(0, at - prefix.length), at)
    const after = text.slice(at + quote.length, at + quote.length + suffix.length)
    const score = commonSuffix(before, prefix) + commonPrefix(after, suffix)
    if (score > bestScore) {
      best = at
      bestScore = score
    }
  }
  return best
}

export function contextOf(text: string, start: number, end: number) {
  return {
    quote: text.slice(start, end),
    prefix: text.slice(Math.max(0, start - CONTEXT_CHARS), start),
    suffix: text.slice(end, end + CONTEXT_CHARS),
  }
}

/** Start and end with the surrounding white space left out. */
export function trimmed(text: string, start: number, end: number): [number, number] {
  const raw = text.slice(start, end)
  return [start + (raw.length - raw.trimStart().length), end - (raw.length - raw.trimEnd().length)]
}

// ─── DOM ───

export interface TextMap {
  text: string
  nodes: { node: Text; start: number }[]
}

/** The prose under root as one string, with each text node's starting offset. */
export function mapText(root: Node): TextMap {
  const nodes: TextMap['nodes'] = []
  let text = ''
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (n.parentElement?.closest(NOT_PROSE) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
  })
  while (walker.nextNode()) {
    const node = walker.currentNode as Text
    nodes.push({ node, start: text.length })
    text += node.data
  }
  return { text, nodes }
}

/** Offset in the map's text of a DOM boundary point. */
export function offsetAt(map: TextMap, container: Node, offset: number): number {
  const point = document.createRange()
  point.setStart(container, offset)
  let end = 0
  for (const { node, start } of map.nodes) {
    if (node === container) return start + offset
    // A text node that starts at or after the point: the point sits just before it.
    if (point.comparePoint(node, 0) >= 0) return start
    end = start + node.data.length
  }
  return end
}

/** A DOM range for map offsets [start, end). */
export function rangeAt(map: TextMap, start: number, end: number): Range | null {
  const locate = (offset: number, atEnd: boolean): [Text, number] | null => {
    for (const { node, start: from } of map.nodes) {
      const to = from + node.data.length
      if (offset < to || (atEnd && offset === to)) return [node, offset - from]
    }
    const last = map.nodes.at(-1)
    return last ? [last.node, last.node.data.length] : null
  }
  const a = locate(start, false)
  const b = locate(end, true)
  if (!a || !b) return null
  const range = document.createRange()
  range.setStart(...a)
  range.setEnd(...b)
  return range
}

const elementOf = (n: Node) => (n.nodeType === Node.ELEMENT_NODE ? (n as Element) : n.parentElement)

/** Map offsets of a selection, widened to whole formulas and trimmed of white space. */
export function selectionOffsets(map: TextMap, range: Range): [number, number] {
  const r = widened(range)
  return trimmed(map.text, offsetAt(map, r.startContainer, r.startOffset), offsetAt(map, r.endContainer, r.endOffset))
}

/** The range with the formulas it starts or ends in taken whole. */
function widened(range: Range): Range {
  const r = range.cloneRange()
  const startFormula = elementOf(r.startContainer)?.closest(FORMULA)
  const endFormula = elementOf(r.endContainer)?.closest(FORMULA)
  if (startFormula) r.setStartBefore(startFormula)
  if (endFormula) r.setEndAfter(endFormula)
  return r
}

/** The formulas under root that a highlight's range covers (selections are widened to whole formulas). */
export function formulasIn(root: Element, range: Range): Element[] {
  return [...root.querySelectorAll(FORMULA)].filter((el) => {
    const r = document.createRange()
    r.selectNodeContents(el)
    return range.compareBoundaryPoints(Range.END_TO_START, r) < 0 && range.compareBoundaryPoints(Range.START_TO_END, r) > 0
  })
}

/** The passage as HTML for the notes page: formulas kept, everything that is not prose removed. */
export function passageHtml(range: Range): string {
  const box = document.createElement('div')
  box.append(widened(range).cloneContents())
  box.querySelectorAll(NOT_PROSE).forEach((el) => el.remove())
  box.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'))
  return box.innerHTML.length <= 50_000 ? box.innerHTML : ''
}
