import { describe, expect, it } from 'vitest'
import { countNotes, emptyNotes, type Highlight, type NotesData } from '@/notes/model'
import { createParser } from '../../build/markdown'
import { loadSources } from './document'
import { chapterTex, escapeLoose } from './latex'
import { annotate, formulaIndex, passageTex, typedFormula, typedTex } from './notes'

const md = createParser()
/** Like the passage stored by the site: without the MathML copy. */
const stored = (markdown: string) => md.render(markdown, {}).replace(/<span class="katex-mathml">[\s\S]*?<\/math><\/span>/g, '')
const highlight = (h: Partial<Highlight>): Highlight => ({
  id: 'a', module: 'm/s/t', quote: 'q', prefix: '', suffix: '', html: '', comment: '', created: 1, updated: 1, ...h,
})

describe('passages', () => {
  const source = 'Let $x^2 < \\R$ and $x_2$ be *small*.\n\n$$\n\\frac{a}{b}\n$$ (3)\n'
  const formulas = formulaIndex(md, source)

  it('recovers the source of formulas', () => {
    expect(passageTex({ quote: '', html: stored(source) }, formulas)).toBe(
      'Let $x^2 < \\R$ and $x_2$ be \\emph{small}.\n\n\\flabdisplay{\\frac{a}{b}}',
    )
  })
  it('recognises a formula stored without its empty elements or its wrapper', () => {
    const html = stored('$x_2$').replace(/<span class="strut"[^>]*><\/span>/g, '')
    expect(passageTex({ quote: '', html }, formulas)).toBe('$x_2$')
    expect(passageTex({ quote: '', html: '<span class="mord mathnormal">x</span><span class="mord">2</span>' }, formulaIndex(md, '$x_2$'))).toBe('$x_2$')
  })
  it('prints the characters of a formula that the module no longer has', () => {
    expect(passageTex({ quote: '', html: stored('so $y+1$') }, formulas)).toBe('so y+1')
  })
  it('falls back to the quote, and never lets markup or TeX through', () => {
    expect(passageTex({ quote: 'a  & b', html: '' }, formulas)).toBe('a \\& b')
    expect(passageTex({ quote: '', html: '<script>x</script><a href="j">\\input{f}</a></b> &lt;i&gt;' }, formulas)).toBe('\\textbackslash{}input\\{f\\} <i>')
  })
  it('tells apart the formulas of the real content', async () => {
    const compact = (tex: string) => tex.replace(/\\(?:[,;:! ]|q?quad)|\s/g, '')
    for (const [id, text] of await loadSources(['math/complex-analysis/holomorphy', 'math/foundations/induction'])) {
      const index = formulaIndex(md, text)
      const inline = md.parse(text, {}).flatMap((t) => t.children ?? []).filter((t) => t.type === 'math_inline')
      expect(inline.length).toBeGreaterThan(20)
      for (const { content } of inline) expect(compact(passageTex({ quote: '', html: stored(`$${content}$`) }, index)), id).toBe(compact(`$${content}$`))
    }
  })
})

describe('typed text', () => {
  it('keeps lines and paragraphs', () => {
    expect(typedTex('one\ntwo\n \nthree\n')).toBe('one\\newline{}\ntwo\n\nthree')
  })
  it('prints any character', () => {
    expect(escapeLoose('n >> 1 -- ok')).toBe('n >{}> 1 -{}- ok')
    expect(escapeLoose('漢字 👩‍🔬\u0007!')).toBe('\\ensuremath{\\square} \\ensuremath{\\square}!')
  })
})

describe('typed formulas', () => {
  it('sets valid formulas and prints the others as typed', () => {
    expect(typedTex('so $x^2 ≤ 1$ holds')).toBe('so $x^2 {\\le} 1$ holds')
    expect(typedTex('then\n$$a\n=b$$\nend')).toBe('then\n\\flabdisplay{a\n=b}\nend')
    expect(typedTex('$\\frac{1$')).toBe('\\$\\textbackslash{}frac\\{1\\$')
  })
  it('refuses what could stop or misuse LaTeX', () => {
    const bad = ['\\input{x}', '\\def\\a{b}', 'a^^41', 'a%b', '#1', '\\begin{align}a\\end{align}', '\\begin{cases}a&b&c\\end{cases}', '漢', '\\href{a}{b}', 'a & b', '}', '\\text{é}']
    for (const tex of bad) expect(typedFormula(tex), tex).toBeNull()
    for (const tex of ['\\R^n', '\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}', '\\text{if } x\\,\\%']) expect(typedFormula(tex), tex).toBe(tex)
  })
})

describe('annotate', () => {
  const source = '## Title\n\nOne *two* three $x^2$ four.\n\n$$\ny\n$$\n\n::: theorem Name\nFive [six](#a).\n:::\n'
  const run = (highlights: Highlight[], note = '') => {
    const notes: NotesData = { ...emptyNotes(), highlights, notes: note ? { 'm/s/t': { text: note, updated: 1 } } : {} }
    let n = 0
    return annotate(md, 'm/s/t', source, notes, () => ++n, (marks) => chapterTex(md, source, { id: 'm/s/t', figure: () => '', link: () => '', ...marks }))
  }

  it('marks a passage piece by piece and puts its comment in the margin', () => {
    const { chapter, margin, end } = run([highlight({ quote: 'two three x2 four.\ny\nTheorem 1 (Name).\nFive', comment: 'why $x$?' })])
    expect(chapter.body).toContain('One \\emph{\\flabfrom{1}{1}two} \\flabat{1}{1}three \\flabat{1}{1}$x^2$ \\flabat{1}{1}four.\\flabto{1}{1}')
    expect(chapter.body).toContain('\\flabmarkdisplay{1}{2}\\flabdisplay{y}')
    expect(chapter.body).toContain('\\flabfrom{1}{3}\\flabnumbered{flabtheorem}{Theorem}{Name}\\flabto{1}{3}')
    expect(chapter.body).toContain('\\flabfrom{1}{4}Five\\flabto{1}{4} \\hyperref')
    expect(margin).toBe('\\flabnote{1}{why $x$?}')
    // For a page whose margins are full; LaTeX decides.
    expect(end).toMatch(/^\\flabifmoved\{1\}\{\\addsec\*\{My notes\}\}\n\n\\flabifmoved\{1\}\{\\begin\{flabbox\}[\s\S]*why \$x\$\?\n\\end\{flabbox\}\}$/)
  })
  it('keeps marks out of the table of contents', () => {
    expect(run([highlight({ quote: 'Title' })]).chapter.body).toContain('\\section[{Title}]{\\flabfrom{1}{1}Title\\flabto{1}{1}}')
  })
  it('puts the module note, lost passages and long comments at the end', () => {
    const { margin, end } = run([highlight({ quote: 'gone', comment: 'c' }), highlight({ quote: 'four', comment: 'long '.repeat(200) })], 'mine')
    expect(end).toMatch(/^\\addsec\*\{My notes\}\n\nmine\n\n\\begin\{flabbox\}[\s\S]*gone\n\n\\flabcomment c\n[\s\S]*four\n\n\\flabcomment long/)
    expect(margin).toBe('\\flabnote{2}{\\flabsee{2}}')
  })
  it('leaves the text as it is without highlights', () => {
    expect(run([]).chapter.body).not.toContain('flabfrom')
    expect(run([]).end).toBe('')
  })
  it('counts the notes of the chosen modules', () => {
    const notes = { ...emptyNotes(), highlights: [highlight({})], notes: { 'm/s/t': { text: 'mine', updated: 1 } } }
    expect(countNotes(notes, ['m/s/t'])).toBe(2)
    expect(countNotes(notes, ['m/s/u'])).toBe(0)
  })
})
