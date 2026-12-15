/**
 * The reader's notes as LaTeX, for the end of each chapter.
 *
 * Unlike the content of the library, notes are arbitrary text, possibly from an imported file:
 * they must never stop the build, and they never reach LaTeX unescaped.
 */
import katex from 'katex'
import type { MarkdownExit, Token } from 'markdown-exit'
import { locateQuote } from '@/notes/anchoring'
import { splitMath } from '@/notes/math'
import type { Highlight, NotesData } from '@/notes/model'
import { texMacros } from '@/viz/tex-macros'
import { type ChapterTex, display, escapeLoose, formula, MATH_CHARS, type Passage, squeeze } from './latex'

// ── HTML ─────────────────────────────────────────────────────────────────────

interface Element {
  tag: string
  classes: string[]
  children: Node[]
}
type Node = string | Element

const VOID = new Set(['br', 'hr', 'img', 'input', 'wbr'])
const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0' }

const decode = (text: string) =>
  text.replace(/&(?:#x([0-9a-f]{1,6})|#(\d{1,7})|([a-z]+));/gi, (all, hex?: string, dec?: string, name?: string) => {
    if (name) return ENTITIES[name] ?? all
    const code = hex ? parseInt(hex, 16) : Number(dec)
    return code <= 0x10ffff ? String.fromCodePoint(code) : ''
  })

/** A tree of serialised HTML. The command-line tool has no DOM, and the input is always generated markup. */
function parseHtml(html: string): Element {
  const root: Element = { tag: '', classes: [], children: [] }
  const open = [root]
  const source = html.replace(/<!--[\s\S]*?-->|<(script|style)\b[\s\S]*?<\/\1>/gi, '')
  for (const [text, close, name, attributes] of source.matchAll(/<(\/?)([a-z][\w-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>|[^<]+|</gi)) {
    if (!name) {
      open.at(-1)!.children.push(decode(text))
      continue
    }
    const tag = name.toLowerCase()
    if (close) {
      const at = open.map((e) => e.tag).lastIndexOf(tag)
      if (at > 0) open.length = at
      continue
    }
    const classes = /\sclass="([^"]*)"/.exec(attributes!)?.[1]?.split(/\s+/).filter(Boolean) ?? []
    const element: Element = { tag, classes, children: [] }
    open.at(-1)!.children.push(element)
    if (!VOID.has(tag) && !attributes!.endsWith('/')) open.push(element)
  }
  return root
}

const isFormula = (e: Element) => e.classes.includes('math-inline') || e.classes.includes('math-display')
/** Parts of a formula that a stored passage does not have, or that are not the formula. */
const isCopy = (e: Element) => e.classes.includes('katex-mathml') || e.classes.includes('eqno')

function textOf(node: Node): string {
  if (typeof node === 'string') return node
  return isCopy(node) ? '' : node.children.map(textOf).join('')
}

function find(node: Node, match: (e: Element) => boolean): Element[] {
  if (typeof node === 'string') return []
  return match(node) ? [node] : node.children.flatMap((c) => find(c, match))
}

// ── formulas ─────────────────────────────────────────────────────────────────

/**
 * What identifies a rendered formula: its characters, each with the classes around it, so that x² and x₂
 * differ. Elements without text do not count, because a passage that starts or ends in a formula may lack them.
 */
function formulaKey(node: Node, path = ''): string {
  if (typeof node === 'string') {
    const text = node.replace(/\s+/g, '')
    return text && `${path}:${text};`
  }
  if (isCopy(node)) return ''
  const inner = isFormula(node) ? '' : `${path}/${node.classes.join('.')}`
  return node.children.map((c) => formulaKey(c, inner)).join('')
}

interface Formula {
  tex: string
  display: boolean
}

export interface FormulaIndex {
  byKey: Map<string, Formula>
  byText: Map<string, Formula>
}

/** Stored passages hold formulas only as KaTeX output; rendering the module again gives the source of each. */
export function formulaIndex(md: MarkdownExit, source: string): FormulaIndex {
  const index: FormulaIndex = { byKey: new Map(), byText: new Map() }
  for (const e of find(parseHtml(md.render(source, {})), isFormula)) {
    const annotation = find(e, (x) => x.tag === 'annotation')[0]
    if (!annotation) continue
    const found = { tex: annotation.children.map(textOf).join(''), display: e.classes.includes('math-display') }
    const key = formulaKey(e)
    const text = squeeze(textOf(e))
    if (!index.byKey.has(key)) index.byKey.set(key, found)
    if (!index.byText.has(text)) index.byText.set(text, found)
  }
  return index
}

const formulaTex = (f: Formula) => (f.display ? `\n${display(f.tex)}\n` : `$${formula(f.tex)}$`)

// ── passages ─────────────────────────────────────────────────────────────────

const COMMANDS: Record<string, string> = {
  em: '\\emph', i: '\\emph', strong: '\\textbf', b: '\\textbf', code: '\\texttt', sub: '\\textsubscript', sup: '\\textsuperscript',
}
const BLOCKS = new Set(['p', 'div', 'li', 'ul', 'ol', 'h2', 'h3', 'h4', 'details', 'summary', 'blockquote', 'pre', 'table', 'tr'])

/** A highlighted passage. A formula that is no longer in the module is printed as its characters. */
export function passageTex(h: Pick<Highlight, 'html' | 'quote'>, formulas: FormulaIndex): string {
  const root = parseHtml(h.html)
  if (!squeeze(textOf(root))) return escapeLoose(h.quote.replace(/\s+/g, ' ').trim())
  // Older highlights of a single formula were stored without the element around it.
  if (!find(root, isFormula).length && /class="[^"]*\b(?:mord|mathnormal|katex-html)\b/.test(h.html)) {
    const whole = formulas.byText.get(squeeze(textOf(root)))
    if (whole) return formulaTex(whole).trim()
  }

  const walk = (node: Node): string => {
    if (typeof node === 'string') return escapeLoose(node.replace(/\s+/g, ' '))
    if (isFormula(node)) {
      const found = formulas.byKey.get(formulaKey(node))
      return found ? formulaTex(found) : escapeLoose(textOf(node))
    }
    if (node.tag === 'br') return ' '
    const inner = node.children.map(walk).join('')
    if (BLOCKS.has(node.tag)) return `\n\n${node.tag === 'li' ? '\\textbullet{} ' : ''}${inner.trim()}\n\n`
    if (node.tag === 'td' || node.tag === 'th') return `${inner}\\quad{} `
    const command = COMMANDS[node.tag]
    // A command cannot hold a paragraph or a display.
    return command && inner.trim() && !/\n/.test(inner) ? `${command}{${inner}}` : inner
  }
  return walk(root).replace(/\s*\n\s*\n\s*/g, '\n\n').trim()
}

// ── typed text ───────────────────────────────────────────────────────────────

/** What a reader's formula may use: known to both KaTeX and the preamble, and harmless. */
const ALLOWED = new Set([
  ...Object.keys(texMacros).map((m) => m.slice(1)),
  ...`alpha beta gamma delta epsilon varepsilon zeta eta theta vartheta iota kappa lambda mu nu xi pi varpi rho varrho sigma varsigma
  tau upsilon phi varphi chi psi omega Gamma Delta Theta Lambda Xi Pi Sigma Upsilon Phi Psi Omega aleph beth hbar ell wp partial nabla infty
  emptyset varnothing forall exists nexists neg lnot top bot angle triangle square checkmark prime
  frac dfrac tfrac cfrac binom dbinom tbinom sqrt sum prod coprod int iint iiint oint bigcup bigcap bigoplus bigotimes bigvee bigwedge bigsqcup
  lim limsup liminf sup inf max min det dim ker deg gcd arg exp log ln lg sin cos tan cot sec csc arcsin arccos arctan sinh cosh tanh coth hom Pr
  operatorname limits nolimits pm mp times div cdot ast star circ bullet oplus ominus otimes odot cup cap sqcup sqcap setminus smallsetminus
  wedge vee land lor le leq ge geq ll gg ne neq equiv sim simeq approx cong propto mid nmid parallel nparallel perp prec succ preceq succeq
  leqslant geqslant lesssim gtrsim in ni notin subset supset subseteq supseteq subsetneq supsetneq nsubseteq vdash models vDash not
  to gets mapsto leftarrow rightarrow leftrightarrow Leftarrow Rightarrow Leftrightarrow longrightarrow longleftarrow longmapsto
  Longrightarrow Longleftarrow Longleftrightarrow implies impliedby iff hookrightarrow hookleftarrow twoheadrightarrow rightharpoonup
  uparrow downarrow updownarrow nearrow searrow rightsquigarrow xrightarrow xleftarrow dots ldots cdots vdots ddots dotsc dotsb colon
  left right middle big Big bigg Bigg bigl bigr Bigl Bigr biggl biggr Biggl Biggr langle rangle lfloor rfloor lceil rceil lvert rvert lVert rVert vert Vert
  lbrace rbrace lbrack rbrack hat widehat bar overline underline vec dot ddot tilde widetilde check breve acute grave mathring
  overbrace underbrace overset underset stackrel overrightarrow overleftarrow boxed
  mathrm mathbf mathit mathsf mathtt mathcal mathbb mathfrak mathscr boldsymbol text textbf textit textrm
  quad qquad pmod bmod mod displaystyle textstyle scriptstyle begin end therefore because blacksquare`.split(/\s+/),
])
const ENVIRONMENTS = new Set(['matrix', 'pmatrix', 'bmatrix', 'Bmatrix', 'vmatrix', 'Vmatrix', 'smallmatrix', 'cases', 'aligned', 'gathered'])

/** A formula typed by the reader as LaTeX, or null when it is not valid or not certain to compile. */
export function typedFormula(source: string): string | null {
  let tex = ''
  for (const c of source.normalize('NFC')) tex += MATH_CHARS[c] ? `{${MATH_CHARS[c]![0]}}`.replace(/^\{([\^_'].*)\}$/, '$1') : c
  if (/[^\x20-\x7e\n]|\^\^|(?<!\\)[%#]/.test(tex)) return null
  for (const [, name] of tex.matchAll(/\\([a-zA-Z]+|[\s\S])/g)) if (/^[a-zA-Z]/.test(name!) ? !ALLOWED.has(name!) : !/[\\,;:! {}|%#&_$]/.test(name!)) return null
  for (const [, name] of tex.matchAll(/\\begin\s*\{([^}]*)\}/g)) if (!ENVIRONMENTS.has(name!)) return null
  // KaTeX accepts more columns than LaTeX does.
  for (const [, body] of tex.matchAll(/\\begin\s*\{cases\}([\s\S]*?)\\end/g)) if (body!.split('\\\\').some((row) => row.split('&').length > 2)) return null
  if (tex.split('\\\\').some((row) => row.split('&').length > 10)) return null
  try {
    katex.renderToString(tex, { displayMode: true, throwOnError: true, strict: 'ignore', trust: false, macros: { ...texMacros } })
  } catch {
    return null
  }
  return tex
}

/** Text as the reader typed it: line breaks and blank lines are kept, formulas are set. */
export function typedTex(text: string): string {
  const formulas: string[] = []
  // A formula may hold line breaks, so it is replaced by a private character and its number until the lines are done.
  const plain = splitMath(text.replace(/[\ue000\ue001]/g, ''))
    .map((p) => {
      if ('text' in p) return p.text
      const tex = typedFormula(p.tex)
      if (tex === null) return p.source
      return `\ue000${formulas.push(p.display ? `\n${display(tex)}\n` : `$${formula(tex)}$`) - 1}\ue001`
    })
    .join('')
  const line = (l: string) =>
    l
      .trim()
      .split(/\ue000(\d+)\ue001/)
      .map((s, i) => (i % 2 ? formulas[Number(s)] : escapeLoose(s)))
      .join('')
  return plain
    .split(/\n[^\S\n]*\n/)
    .map((p) => p.split('\n').map(line).filter((l) => l.trim()).join('\\newline{}\n'))
    .map((p) => p.replace(/\n\\newline\{\}\n/g, '\n').replace(/\\newline\{\}\n(?=\n)/g, '').replace(/\n{2,}/g, '\n').trim())
    .filter(Boolean)
    .join('\n\n')
}

// ── chapters ─────────────────────────────────────────────────────────────────

/**
 * Longer comments go to the end of the chapter, whatever the page looks like. Where the shorter ones do not
 * fit either, the preamble sends the longest of the page there (`\flabmoved`).
 */
const MARGIN_CHARS = 700

export interface ChapterNotes {
  /** The chapter, with its highlighted passages marked. */
  chapter: ChapterTex
  /** Comments for the margin, to be defined before the chapter's text. */
  margin: string
  /** The section "My notes"; empty when there is nothing to put there. */
  end: string
}

/**
 * A chapter with the reader's notes on it. `convert` translates the module; it runs a first time for the
 * text in which the passages are looked up, as the site does, and again with their positions.
 */
export function annotate(
  md: MarkdownExit,
  module: string,
  source: string,
  notes: NotesData,
  nextId: () => number,
  convert: (marks?: { formulaText: (t: Token) => string; passages?: Passage[] }) => ChapterTex,
): ChapterNotes {
  const own = typedTex(notes.notes[module]?.text ?? '')
  const highlights = notes.highlights.filter((h) => h.module === module).map((h) => ({ ...h, number: nextId() }))
  let chapter: ChapterTex
  if (highlights.length) {
    const texts = new Map<string, string>()
    const formulaText = (t: Token) => {
      const key = `${t.type} ${t.content}`
      let text = texts.get(key)
      if (text === undefined) {
        const html = md.renderer.rules[t.type]!([t], 0, {} as never, {}, md.renderer) as string
        texts.set(key, (text = squeeze(textOf(parseHtml(html)))))
      }
      return text
    }
    const { text } = convert({ formulaText })
    const passages = highlights.flatMap((h) => {
      const quote = squeeze(h.quote)
      const start = quote ? locateQuote(text, quote, squeeze(h.prefix), squeeze(h.suffix)) : -1
      return start < 0 ? [] : [{ id: h.number, start, end: start + quote.length }]
    })
    chapter = convert({ formulaText, passages })
  } else chapter = convert()

  const isMarked = (h: { number: number }) => chapter.marked.has(h.number)
  const isLong = (h: Highlight) => h.comment.length > MARGIN_CHARS
  const margin = highlights
    .filter((h) => isMarked(h) && h.comment)
    .map((h) => `\\flabnote{${h.number}}{${isLong(h) ? `\\flabsee{${h.number}}` : typedTex(h.comment)}}`)
  const isAtEnd = (h: (typeof highlights)[number]) => !isMarked(h) || isLong(h)
  // Only LaTeX knows which comments fit beside their page, so the others are here too, on condition.
  const atEnd = highlights.filter((h) => isAtEnd(h) || h.comment)
  const formulas = atEnd.some((h) => h.html.includes('class=')) ? formulaIndex(md, source) : { byKey: new Map(), byText: new Map() }
  const end =
    (own || atEnd.length) &&
    [
      own || atEnd.some(isAtEnd) ? '\\addsec*{My notes}' : `\\flabifmoved{${atEnd.map((h) => h.number).join(',')}}{\\addsec*{My notes}}`,
      own,
      ...atEnd.map((h) => {
        const comment = typedTex(h.comment)
        const box = `\\begin{flabbox}{flabremark}\n\\phantomsection\\label{note:${h.number}}${passageTex(h, formulas)}${comment && `\n\n\\flabcomment ${comment}`}\n\\end{flabbox}`
        return isAtEnd(h) ? box : `\\flabifmoved{${h.number}}{${box}}`
      }),
    ]
      .filter(Boolean)
      .join('\n\n')
  return { chapter, margin: margin.join('\n'), end: end || '' }
}
