/**
 * Markdown → LaTeX for the printed book. It reads the same token stream as the site
 * (build/markdown.ts), so numbering, anchors and environments agree with the web page.
 *
 * Anything without a LaTeX translation (an unknown token, HTML tag or character) throws:
 * like invalid TeX on the site, it must not disappear silently.
 */
import type { MarkdownExit, Token } from 'markdown-exit'
import { texMacros } from '@/viz/tex-macros'
import { ENVIRONMENTS, isInternalHref, slugify } from '../../build/markdown'

// ── characters ───────────────────────────────────────────────────────────────

const SPECIAL: Record<string, string> = {
  '\\': '\\textbackslash{}',
  '{': '\\{',
  '}': '\\}',
  $: '\\$',
  '&': '\\&',
  '#': '\\#',
  '%': '\\%',
  _: '\\_',
  '~': '\\textasciitilde{}',
  '^': '\\textasciicircum{}',
  '"': '\\textquotedbl{}',
  '`': '\\`{}', // the text font has no \textasciigrave
  '\u00a0': '~',
  '\u2009': '\\,',
  '\u202f': '\\,',
  '\u2011': '-',
  '…': '\\dots{}',
  '√': '\\ensuremath{\\surd}',
  // The typographer turns the list marks "(c)" and "(r)" into signs; the book restores them.
  '©': '(c)',
  '®': '(r)',
  '™': '(tm)',
}

/** Characters set in math mode: character → [TeX, plain text for PDF bookmarks]. */
export const MATH_CHARS: Record<string, [string, string]> = {
  'ℂ': ['\\mathbb{C}', 'C'], 'ℝ': ['\\mathbb{R}', 'R'], 'ℤ': ['\\mathbb{Z}', 'Z'], 'ℚ': ['\\mathbb{Q}', 'Q'],
  'ℕ': ['\\mathbb{N}', 'N'], '𝔽': ['\\mathbb{F}', 'F'], '𝔻': ['\\mathbb{D}', 'D'], '𝕋': ['\\mathbb{T}', 'T'],
  'Γ': ['\\Gamma', 'Gamma'], 'Δ': ['\\Delta', 'Delta'], 'Θ': ['\\Theta', 'Theta'], 'Λ': ['\\Lambda', 'Lambda'],
  'Ξ': ['\\Xi', 'Xi'], 'Π': ['\\Pi', 'Pi'], 'Σ': ['\\Sigma', 'Sigma'], 'Φ': ['\\Phi', 'Phi'], 'Ψ': ['\\Psi', 'Psi'],
  'Ω': ['\\Omega', 'Omega'], 'α': ['\\alpha', 'alpha'], 'β': ['\\beta', 'beta'], 'γ': ['\\gamma', 'gamma'],
  'δ': ['\\delta', 'delta'], 'ε': ['\\varepsilon', 'epsilon'], 'ζ': ['\\zeta', 'zeta'], 'η': ['\\eta', 'eta'],
  'θ': ['\\theta', 'theta'], 'ι': ['\\iota', 'iota'], 'κ': ['\\kappa', 'kappa'], 'λ': ['\\lambda', 'lambda'],
  'μ': ['\\mu', 'mu'], 'ν': ['\\nu', 'nu'], 'ξ': ['\\xi', 'xi'], 'π': ['\\pi', 'pi'], 'ρ': ['\\rho', 'rho'],
  'σ': ['\\sigma', 'sigma'], 'τ': ['\\tau', 'tau'], 'φ': ['\\varphi', 'phi'], 'χ': ['\\chi', 'chi'],
  'ψ': ['\\psi', 'psi'], 'ω': ['\\omega', 'omega'],
  '−': ['-', '-'], '×': ['\\times', 'x'], '·': ['\\cdot', '.'], '±': ['\\pm', '+-'], '∘': ['\\circ', 'o'],
  '→': ['\\to', '->'], '←': ['\\leftarrow', '<-'], '↔': ['\\leftrightarrow', '<->'], '↦': ['\\mapsto', '->'],
  '⇒': ['\\Rightarrow', '=>'], '⇐': ['\\Leftarrow', '<='], '⇔': ['\\Leftrightarrow', '<=>'],
  '↑': ['\\uparrow', 'up'], '↓': ['\\downarrow', 'down'],
  '∀': ['\\forall', 'for all '], '∃': ['\\exists', 'exists '], '¬': ['\\lnot', 'not '], '∧': ['\\land', ' and '], '∨': ['\\lor', ' or '],
  '≤': ['\\le', '<='], '≥': ['\\ge', '>='], '≠': ['\\ne', '!='], '≡': ['\\equiv', '='], '≈': ['\\approx', '~'],
  '≅': ['\\cong', '='], '∼': ['\\sim', '~'], '∈': ['\\in', ' in '], '∉': ['\\notin', ' not in '], '⊂': ['\\subset', ' in '],
  '⊆': ['\\subseteq', ' in '], '∪': ['\\cup', ' u '], '∩': ['\\cap', ' n '], '∖': ['\\setminus', '\\'], '∅': ['\\varnothing', '0'],
  '∞': ['\\infty', 'infinity'], '∑': ['\\sum', 'sum'], '∏': ['\\prod', 'product'], '∫': ['\\int', 'integral'],
  '∮': ['\\oint', 'integral'], '∂': ['\\partial', 'd'], '∇': ['\\nabla', 'grad'], '∣': ['\\mid', '|'], '∤': ['\\nmid', 'does not divide'],
  '⌊': ['\\lfloor', '['], '⌋': ['\\rfloor', ']'], '′': ["'", "'"], '″': ["''", "''"], '⟨': ['\\langle', '<'], '⟩': ['\\rangle', '>'],
  '½': ['\\tfrac12', '1/2'], '¼': ['\\tfrac14', '1/4'], '¾': ['\\tfrac34', '3/4'], '⅓': ['\\tfrac13', '1/3'], '⅔': ['\\tfrac23', '2/3'],
  '⁽': ['^{(}', '('], '⁾': ['^{)}', ')'], '≲': ['\\lesssim', '<~'], '≳': ['\\gtrsim', '>~'], '⋯': ['\\cdots', '...'], '≢': ['\\not\\equiv', '!='], '∗': ['*', '*'],
  '‖': ['\\|', '||'], '⁄': ['/', '/'], '∎': ['\\square', ''],
  '°': ['^{\\circ}', ' degrees'], '✓': ['\\checkmark', 'yes'],
  '⁻': ['^{-}', '-'], '⁺': ['^{+}', '+'], 'ⁿ': ['^{n}', 'n'], 'ˣ': ['^{x}', 'x'], 'ᵏ': ['^{k}', 'k'], 'ⁱ': ['^{i}', 'i'], 'ᵐ': ['^{m}', 'm'],
  'ₙ': ['_{n}', 'n'], 'ₖ': ['_{k}', 'k'], 'ₘ': ['_{m}', 'm'], 'ᵢ': ['_{i}', 'i'], 'ⱼ': ['_{j}', 'j'], 'ₚ': ['_{p}', 'p'],
  '₊': ['_{+}', '+'], '₋': ['_{-}', '-'],
}
for (const [i, c] of [...'⁰¹²³⁴⁵⁶⁷⁸⁹'].entries()) MATH_CHARS[c] = [`^{${i}}`, String(i)]
for (const [i, c] of [...'₀₁₂₃₄₅₆₇₈₉'].entries()) MATH_CHARS[c] = [`_{${i}}`, String(i)]

/** Printable without a translation in T1 fonts: ASCII, Latin letters with accents, and a few signs. */
const DIRECT = /[\x20-\x7e\n§¡¿«»–—‘’“”À-ÖØ-öø-ÿĀ-ſ]/u

/** Letters in the range above that T1 fonts do not have. */
const UNSET = /[ĦħĸĿŀŉŦŧſ]/
const MISSING = 'missing'

export function escapeText(text: string): string {
  let out = ''
  for (const c of text.normalize('NFC')) {
    if (SPECIAL[c]) out += SPECIAL[c]
    else if (MATH_CHARS[c]) out += `\\ensuremath{${MATH_CHARS[c]![0]}}`
    else if (DIRECT.test(c)) out += c
    else throw new Error(`no LaTeX for the character "${c}" (U+${c.codePointAt(0)!.toString(16).toUpperCase()}): add it to src/book/latex.ts`)
  }
  return out
}

/**
 * Text typed by a reader, which may hold anything: what cannot be printed becomes a square instead of an error.
 * Doubled signs such as ">>" and "--" stay as typed.
 */
export function escapeLoose(text: string): string {
  let out = ''
  let last = ''
  for (const c of text.normalize('NFC').replace(/\t/g, ' ')) {
    if (c === last && /[-<>,'`]/.test(c)) out += '{}'
    if (SPECIAL[c] || MATH_CHARS[c] || (DIRECT.test(c) && !UNSET.test(c))) out += escapeText(c)
    else if (/[\p{C}\p{M}]/u.test(c)) continue
    else if (last !== MISSING) {
      out += '\\ensuremath{\\square}'
      last = MISSING
      continue
    } else continue
    last = c
  }
  return out
}

/** Text for PDF bookmarks, where no math and no unusual character can be set. */
export function plainText(text: string): string {
  const plain = [...text.normalize('NFC')].map((c) => MATH_CHARS[c]?.[1] ?? (c === '√' ? 'sqrt ' : c)).join('')
  return plain.replace(/[\\{}$&#%_~^]/g, ' ').replace(/\s+/g, ' ').trim()
}

/** A title usable in headings, the table of contents and bookmarks. */
export const titleTex = (text: string) => bookmarked(escapeText(text), plainText(text))
const bookmarked = (tex: string, plain: string) => (tex === plain ? tex : `\\texorpdfstring{${tex}}{${plain}}`)

const escapeUrl = (url: string) => url.replace(/[%#&_{}\\^~$]/g, (c) => (/[%#&_]/.test(c) ? `\\${c}` : encodeURIComponent(c).replace('%', '\\%')))
export const href = (url: string, text: string) => `\\href{${escapeUrl(url)}}{${text}}`

/** The shared KaTeX macros as LaTeX definitions. `\d` keeps its text meaning (dot below). */
export function macroDefinitions(): string {
  const lines = Object.entries(texMacros).map(([name, body]) => {
    const args = Math.max(0, ...[...body.matchAll(/#(\d)/g)].map((m) => Number(m[1])))
    if (name === '\\d') return `\\let\\textdotbelow\\d\n\\DeclareRobustCommand{\\d}{\\ifmmode${body}\\else\\expandafter\\textdotbelow\\fi}`
    return `\\DeclareRobustCommand{${name}}${args ? `[${args}]` : ''}{${body}}`
  })
  return lines.join('\n')
}

// ── math ─────────────────────────────────────────────────────────────────────

/** LaTeX, unlike KaTeX, does not accept a blank line inside a formula. */
export const formula = (tex: string) => tex.trim().replace(/\n\s*\n/g, '\n')

export function display(tex: string, eqno?: string): string {
  let tag = eqno
  const body = formula(tex).replace(/\\tag\*?\{([^{}]*)\}/, (_, t: string) => {
    tag = t
    return ''
  })
  return `\\flabdisplay${tag ? `[${tag}]` : ''}{${body.trim()}}`
}

// ── captions ─────────────────────────────────────────────────────────────────

/** Inline content read from a rendered figure caption (src/app/pages/BookFiguresPage.vue). */
export type CaptionNode = string | { tag: string; children: CaptionNode[] } | { math: string }

const INLINE_TAGS: Record<string, string> = {
  em: '\\emph', i: '\\emph', cite: '\\emph', strong: '\\textbf', b: '\\textbf',
  code: '\\texttt', sub: '\\textsubscript', sup: '\\textsuperscript', span: '',
}

export function captionTex(nodes: readonly CaptionNode[]): string {
  return nodes
    .map((n) => {
      if (typeof n === 'string') return escapeText(n.replace(/\s+/g, ' '))
      if ('math' in n) return `$${formula(n.math)}$`
      if (n.tag === 'br') return ' '
      const command = INLINE_TAGS[n.tag]
      if (command === undefined) throw new Error(`no LaTeX for <${n.tag}> in a figure caption`)
      const inner = captionTex(n.children)
      return command ? `${command}{${inner}}` : inner
    })
    .join('')
}

// ── blocks ───────────────────────────────────────────────────────────────────

export interface ChapterOptions {
  /** Module id, used as the prefix of labels. */
  id: string
  /** LaTeX of the k-th figure component of the page (0-based). */
  figure: (k: number, component: string) => string
  /** LaTeX of a link to another page of the site, for example "/math/real-analysis/series#exercises". */
  link: (href: string, text: string) => string
  /** For books with highlights: the visible text of a formula on the site. */
  formulaText?: (token: Token) => string
  /** Passages to mark, as offsets in the `text` of an earlier run. */
  passages?: readonly Passage[]
}

export interface Passage {
  id: number
  start: number
  end: number
}

export interface ChapterTex {
  body: string
  /** Solutions, moved out of the text: on the site they are collapsed. */
  solutions: string
  figures: number
  /** The text of the page as the site shows it, without white space (only with `formulaText`). */
  text: string
  /** Passages with at least one mark in the text. */
  marked: Set<number>
}

export const squeeze = (text: string) => text.replace(/[\s\u200b]+/g, '')

type Block = { kind: 'text' | 'display' | 'other'; tex: string }

/** Displays belong to the paragraph around them: a blank line there would add space. */
function joinBlocks(blocks: readonly Block[]): string {
  let out = ''
  blocks.forEach((b, i) => {
    const prev = blocks[i - 1]
    if (prev) out += (b.kind === 'display' && prev.kind !== 'other') || (prev.kind === 'display' && b.kind === 'text') ? '\n' : '\n\n'
    out += b.tex
  })
  return out
}

/** Colour of each kind of box; `proof`-like environments have none. */
const BOX_COLOUR: Partial<Record<keyof typeof ENVIRONMENTS, string>> = {
  definition: 'flabdefinition', model: 'flabdefinition', assumption: 'flabdefinition',
  theorem: 'flabtheorem', lemma: 'flabtheorem', proposition: 'flabtheorem', corollary: 'flabtheorem',
  law: 'flabtheorem', principle: 'flabtheorem',
  experiment: 'flabevidence',
  example: 'flabexample', exercise: 'flabexample',
  remark: 'flabremark', intuition: 'flabremark', check: 'flabremark', estimate: 'flabremark',
}
const ITALIC = new Set(['theorem', 'lemma', 'proposition', 'corollary'])

export function chapterTex(md: MarkdownExit, source: string, options: ChapterOptions): ChapterTex {
  const tokens = md.parse(source, {})
  const labels = new Set<string>()
  const solutions: string[] = []
  let figures = 0
  let exercises = 0
  let boxes = 0
  let pos = 0

  // Marks of highlighted passages. A passage is marked piece by piece, one for each run of text in a block.
  const { passages = [], formulaText } = options
  /** Empty while reading what cannot carry marks. */
  let active = passages
  let text = ''
  const pieces = new Map<number, number>()
  const open = new Set<Passage>()
  const piece = (p: Passage) => {
    pieces.set(p.id, (pieces.get(p.id) ?? 0) + 1)
    return `{${p.id}}{${pieces.get(p.id)}}`
  }
  const closeMark = (p: Passage) => {
    open.delete(p)
    return `\\flabto{${p.id}}{${pieces.get(p.id)}}`
  }
  const closeAll = () => [...open].map(closeMark).join('')
  /** Between words: the book needs to know on which lines a passage stands when a page ends inside it. */
  const here = () => [...open].map((p) => `\\flabat{${p.id}}{${pieces.get(p.id)}}`).join('')
  const isIn = (p: Passage, length: number) => p.start < text.length + length && p.end > text.length
  /** One indivisible thing of the page, with the marks that start or end at it. */
  function atom(site: string, tex: string, isText = false): string {
    const length = squeeze(site).length
    if (!length) return tex + (tex && isText ? here() : '')
    let before = ''
    for (const p of active)
      if (!open.has(p) && isIn(p, length)) {
        before += `\\flabfrom${piece(p)}`
        open.add(p)
      }
    text += squeeze(site)
    const at = here()
    return before + (at && isText ? tex.replace(/[ \n]+/g, (space) => space + at) : tex) + [...open].filter((p) => p.end <= text.length).map(closeMark).join('')
  }
  function words(content: string): string {
    const from = text.length
    const to = from + squeeze(content).length
    // Without a boundary inside, the text stays in one piece.
    if (!active.some((p) => p.start < to && p.end > from)) {
      text += squeeze(content)
      return escapeText(content)
    }
    let out = ''
    let run = ''
    const flush = () => {
      out += atom(run, escapeText(run), true)
      run = ''
    }
    for (const c of content) {
      const at = text.length + squeeze(run).length
      if (active.some((p) => p.end === at || (p.start === at && squeeze(c)))) flush()
      run += c
    }
    // White space before a mark stays outside it, so that a line can break there.
    flush()
    return out
  }
  function displayed(t: Token, eqno?: string): string {
    const site = squeeze(formulaText?.(t) ?? '')
    const marks = active.filter((p) => isIn(p, site.length)).map((p) => `\\flabmarkdisplay${piece(p)}`)
    text += site + (eqno ? `(${squeeze(eqno)})` : '')
    return marks.join('') + display(t.content, eqno)
  }

  const label = (anchor: string | null | undefined) => {
    if (!anchor || labels.has(anchor)) return ''
    labels.add(anchor)
    return `\\label{${options.id}:${anchor}}`
  }

  function inline(children: readonly Token[] | null): string {
    let out = ''
    const links: string[] = []
    const outer: string[] = []
    for (const t of children ?? []) {
      switch (t.type) {
        case 'text':
        case 'text_special':
          out += words(t.content)
          break
        case 'softbreak':
          out += `\n${here()}`
          break
        case 'hardbreak':
          out += '\\newline\n'
          break
        case 'code_inline':
          out += atom(t.content, `\\texttt{${escapeText(t.content).replace(/-(?=-)/g, '-{}')}}`)
          break
        case 'math_inline':
          out += atom(formulaText?.(t) ?? '', `$${formula(t.content)}$`)
          break
        case 'math_inline_double':
          out += `${closeAll()}\n${displayed(t)}\n`
          break
        case 'strong_open':
          out += '\\textbf{'
          break
        case 'em_open':
          out += '\\emph{'
          break
        case 's_open':
        case 's_close':
          throw new Error('strikethrough has no LaTeX translation')
        case 'strong_close':
        case 'em_close':
          out += '}'
          break
        case 'link_open':
          links.push(t.attrGet('href') ?? '')
          outer.push(out)
          out = ''
          break
        case 'link_close': {
          const target = links.pop()!
          const text = out
          out = outer.pop()!
          if (target.startsWith('#')) out += `\\hyperref[${options.id}:${target.slice(1)}]{${text}}`
          else out += isInternalHref(target) ? options.link(target, text) : href(target, text)
          break
        }
        case 'html_inline': {
          const tag = /^<(\/?)([a-z]+)\s*\/?>$/.exec(t.content)
          if (tag?.[2] === 'br') out += '\\newline\n'
          else if (tag && INLINE_TAGS[tag[2]!] !== undefined) out += tag[1] ? '}' : `${INLINE_TAGS[tag[2]!]}{`
          else throw new Error(`no LaTeX for inline HTML ${t.content}`)
          break
        }
        default:
          throw new Error(`no LaTeX for the inline token "${t.type}"`)
      }
    }
    return (out + closeAll()).replace(/\n{2,}/g, '\n')
  }

  const plainInline = (children: readonly Token[] | null) =>
    plainText((children ?? []).map((t) => (t.type === 'math_inline' ? t.content.replace(/\\[,;:! ]/g, ' ') : t.content)).join(''))

  /** The argument of a heading command. Marks stay out of the table of contents and the page heads. */
  function headingTex(children: readonly Token[] | null): string {
    const tex = inline(children)
    const plain = bookmarked(tex.replace(/\\flab(?:from|to|at)\{\d+\}\{\d+\}/g, ''), plainInline(children))
    return tex.includes('\\flabfrom') ? `[{${plain}}]{${tex}}` : `{${plain}}`
  }

  /** Blocks up to the token `close` at the current nesting, which is consumed. */
  function blocks(close?: string): Block[] {
    const out: Block[] = []
    while (pos < tokens.length) {
      const t = tokens[pos++]!
      if (t.type === close) return out
      const b = block(t)
      if (b) out.push(b)
    }
    if (close) throw new Error(`"${close}" is missing`)
    return out
  }

  function block(t: Token): Block | null {
    switch (t.type) {
      case 'paragraph_open': {
        const tex = inline(tokens[pos]!.children).trim()
        pos += 2
        return { kind: 'text', tex }
      }
      case 'heading_open': {
        const children = tokens[pos]!.children
        pos += 2
        const command = { h1: '\\section', h2: '\\section', h3: '\\subsection' }[t.tag] ?? '\\paragraph'
        return { kind: 'other', tex: `${command}${headingTex(children)}${label(t.attrGet('id'))}` }
      }
      case 'math_block':
        return { kind: 'display', tex: displayed(t) }
      case 'math_block_eqno':
        return { kind: 'display', tex: displayed(t, t.info) }
      case 'bullet_list_open':
        return { kind: 'other', tex: list('itemize', '', 'bullet_list_close') }
      case 'ordered_list_open': {
        const start = Number(t.attrGet('start') ?? 1)
        return { kind: 'other', tex: list('enumerate', start === 1 ? '' : `[start=${start}]`, 'ordered_list_close') }
      }
      case 'blockquote_open':
        return { kind: 'other', tex: `\\begin{quote}\n${joinBlocks(blocks('blockquote_close'))}\n\\end{quote}` }
      case 'table_open':
        return { kind: 'other', tex: table() }
      case 'fence':
      case 'code_block':
        text += squeeze(t.content)
        return {
          kind: 'other',
          tex: `\\begin{flushleft}\\ttfamily\\small\n${t.content.trimEnd().split('\n').map((l) => escapeText(l).replace(/ /g, '~').replace(/-(?=-)/g, '-{}') || '~').join('\\\\{}\n')}\n\\end{flushleft}`,
        }
      case 'hr':
        return { kind: 'other', tex: '\\begin{center}\\rule{0.3\\linewidth}{0.4pt}\\end{center}' }
      case 'html_block':
        return html(t.content)
    }
    const box = /^container_(\w+)_open$/.exec(t.type)
    if (box && box[1]! in ENVIRONMENTS) return environment(box[1] as keyof typeof ENVIRONMENTS, t)
    throw new Error(`no LaTeX for the block token "${t.type}"`)
  }

  function list(env: string, args: string, close: string): string {
    const items: string[] = []
    while (tokens[pos]!.type !== close) {
      pos++ // list_item_open
      // The empty group keeps a leading "[" from being read as the label of the item.
      items.push(`\\item{} ${joinBlocks(blocks('list_item_close'))}`)
    }
    pos++
    return `\\begin{${env}}${args}\n${items.join('\n')}\n\\end{${env}}`
  }

  function table(): string {
    const rows: string[][] = []
    const align: string[] = []
    const widths: number[] = []
    let header = 0
    for (; tokens[pos]!.type !== 'table_close'; pos++) {
      const t = tokens[pos]!
      if (t.type === 'tr_open') rows.push([])
      else if (t.type === 'thead_close') header = rows.length
      else if (t.type === 'th_open' || t.type === 'td_open') {
        const cell = tokens[pos + 1]!
        const column = rows.at(-1)!.length
        if (t.type === 'th_open') align[column] = /text-align:\s*(center|right)/.exec(String(t.attrGet('style') ?? ''))?.[1]?.[0] ?? 'l'
        widths[column] = Math.max(widths[column] ?? 0, plainInline(cell.children).length)
        rows.at(-1)!.push(inline(cell.children))
      }
    }
    pos++
    const lines = rows.map((r) => `${r.map((c) => c || '{}').join(' & ')} \\\\`)
    lines.splice(header, 0, '\\midrule')
    const content = `\\toprule\n${lines.join('\n')}\n\\bottomrule`
    // Long cells wrap in flexible columns; a table of symbols keeps its natural width.
    const wide = widths.reduce((s, w) => s + w, 0) > 80
    const spec = align.map((a, i) => (wide && widths[i]! > 20 ? 'L' : a)).join('')
    return spec.includes('L')
      ? `\\begin{center}\\small\n\\begin{tabularx}{\\linewidth}{${spec}}\n${content}\n\\end{tabularx}\n\\end{center}`
      : `\\begin{center}\n\\begin{adjustbox}{max width=\\linewidth}\n\\begin{tabular}{${spec}}\n${content}\n\\end{tabular}\n\\end{adjustbox}\n\\end{center}`
  }

  function html(content: string): Block | null {
    const rest = content.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style)[\s>][\s\S]*?<\/\1>/g, '').trim()
    const tags = [...rest.matchAll(/<([A-Z]\w*)[^>]*\/>/g)]
    if (rest.replace(/<[A-Z]\w*[^>]*\/>/g, '').trim()) throw new Error(`no LaTeX for HTML block ${rest.slice(0, 80)}`)
    if (!tags.length) return null
    return { kind: 'other', tex: tags.map((m) => options.figure(figures++, m[1]!)).join('\n\n') }
  }

  function environment(kind: keyof typeof ENVIRONMENTS, t: Token): Block | null {
    const { label: title, numbered } = ENVIRONMENTS[kind]
    const name = t.info.trim().slice(kind.length).trim()
    // The site shows "Theorem 5 (Fermat)." here. A passage that touches this heading marks all of it.
    if (numbered) boxes++
    const before = text.length
    text += squeeze(`${title}${numbered ? boxes : ''}${name ? '(' : ''}`)
    active = []
    const nameTex = name ? inline(md.parseInline(name, {})[0]?.children ?? null) : ''
    active = passages
    text += `${name ? ')' : ''}${kind === 'solution' ? '' : '.'}`
    const marks = active.filter((p) => p.start < text.length && p.end > before).map(piece)
    const headed = (tex: string) => marks.map((m) => `\\flabfrom${m}`).join('') + tex + marks.map((m) => `\\flabto${m}`).join('')
    const anchor = name ? label(`${kind}-${slugify(name)}`) : ''
    // Labels are numbered in source order, so a solution finds the exercise before it.
    if (kind === 'exercise') exercises++
    const own = exercises
    const body = blocks(`container_${kind}_close`)
    const content = joinBlocks(body)

    if (kind === 'solution') {
      const head = own ? `Exercise~\\ref{${options.id}:solved-${own}}` : 'Solution'
      solutions.push(`\\flabsolution{${headed(`${head}${nameTex ? ` (${nameTex})` : ''}`)}}${anchor} ${content}`)
      return null
    }
    const colour = BOX_COLOUR[kind]
    if (!colour) {
      // A proof that opens with a list or a formula needs its heading on a line of its own.
      const lead = body[0]?.kind === 'text' ? '' : '\\leavevmode\n'
      const env = kind === 'proof' ? 'proof' : 'flabderivation'
      return { kind: 'other', tex: `\\begin{${env}}[{${headed(`${title}${nameTex ? ` (${nameTex})` : ''}`)}}]${anchor}${lead}\n${content}\n\\end{${env}}` }
    }
    const mark = kind === 'exercise' ? label(`solved-${own}`) : ''
    const style = ITALIC.has(kind) ? '\\itshape' : ''
    return {
      kind: 'other',
      tex: `\\begin{flabbox}{${colour}}\n${headed(`${numbered ? '\\flabnumbered' : '\\flabplain'}{${colour}}{${title}}{${nameTex}}`)}${anchor}${mark}${style}%\n${content}\n\\end{flabbox}`,
    }
  }

  const body = joinBlocks(blocks())
  return { body, solutions: solutions.join('\n\n'), figures, text, marked: new Set(pieces.keys()) }
}
