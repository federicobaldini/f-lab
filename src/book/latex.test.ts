import { globSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { modules } from '@/registry'
import { createParser } from '../../build/markdown'
import { bookTex, loadSources } from './document'
import { captionTex, chapterTex, escapeText, macroDefinitions, titleTex } from './latex'
import { readingOrder } from './order'

const convert = (source: string) =>
  chapterTex(createParser(), source, { id: 'm/s/t', figure: (k, c) => `FIGURE ${k} ${c}`, link: (h, t) => `LINK(${h})(${t})` })

describe('characters', () => {
  it('escapes TeX specials and sets symbols in math mode', () => {
    expect(escapeText('50% of {a_b} & #1 \\x')).toBe('50\\% of \\{a\\_b\\} \\& \\#1 \\textbackslash{}x')
    expect(escapeText('ℤ/nℤ, Erdős')).toBe('\\ensuremath{\\mathbb{Z}}/n\\ensuremath{\\mathbb{Z}}, Erdős')
    expect(() => escapeText('漢')).toThrow('U+6F22')
  })
  it('gives titles with symbols a plain form for bookmarks', () => {
    expect(titleTex('Series')).toBe('Series')
    expect(titleTex('The ζ function')).toBe('\\texorpdfstring{The \\ensuremath{\\zeta} function}{The zeta function}')
  })
  it('defines macros with their number of arguments', () => {
    expect(macroDefinitions()).toContain('\\DeclareRobustCommand{\\dv}[2]{\\frac{\\mathrm{d}#1}{\\mathrm{d}#2}}')
  })
})

describe('chapterTex', () => {
  it('keeps a formula in its paragraph, without blank lines, and moves tags out', () => {
    const { body } = convert('Before\n$$\na=b. \\tag{1}\n$$\nafter.\n\n$$\nc\n$$ (2)\n')
    expect(body).toBe('Before\n\\flabdisplay[1]{a=b.}\nafter.\n\\flabdisplay[2]{c}')
  })
  it('numbers boxes, labels them, and moves solutions to the end', () => {
    const { body, solutions } = convert('::: theorem Fermat\nText.\n:::\n\n::: exercise\nAsk.\n:::\n\n::: solution\nAnswer.\n:::\n')
    expect(body).toContain('\\flabnumbered{flabtheorem}{Theorem}{Fermat}\\label{m/s/t:theorem-fermat}')
    expect(body).toContain('\\label{m/s/t:solved-1}')
    expect(body).not.toContain('Answer')
    expect(solutions).toBe('\\flabsolution{Exercise~\\ref{m/s/t:solved-1}} Answer.')
  })
  it('translates links, figures, lists and tables', () => {
    const { body, figures } = convert(
      "<script setup>\nimport Lab from './Lab.vue'\n</script>\n\nSee [a](/m/s/u#x), [b](#c) and [d](https://e.org/a_b%20c).\n\n<Lab />\n\n3. [three]\n4. four\n\n| $p$ | q |\n| :-: | --- |\n| T | |\n",
    )
    expect(body).toContain('LINK(/m/s/u#x)(a), \\hyperref[m/s/t:c]{b} and \\href{https://e.org/a\\_b\\%20c}{d}')
    expect(body).toContain('FIGURE 0 Lab')
    expect(figures).toBe(1)
    expect(body).toContain('\\begin{enumerate}[start=3]\n\\item{} [three]')
    expect(body).toContain('\\begin{tabular}{cl}\n\\toprule\n$p$ & q \\\\\n\\midrule\nT & {} \\\\')
  })
  it('refuses what it cannot translate', () => {
    expect(() => convert('![x](y.png)')).toThrow('image')
    expect(() => convert('<div>x</div>')).toThrow('HTML')
  })
  it('translates captions', () => {
    expect(captionTex(['f is ', { tag: 'strong', children: ['1', { tag: 'sub', children: ['C'] }] }, ' on ', { math: '\\R' }])).toBe(
      'f is \\textbf{1\\textsubscript{C}} on $\\R$',
    )
  })
})

describe('the real content', () => {
  it('translates completely, with every link resolved', async () => {
    const written = modules.filter((m) => m.status !== 'planned').map((m) => m.id)
    const source = bookTex(readingOrder(written, modules), 'All', await loadSources(written), null)
    expect(source.match(/^\\chapter\{/gm)).toHaveLength(written.length)
    const labels = new Set([...source.matchAll(/\\label\{([^}]*)\}/g)].map((m) => m[1]))
    for (const [, target] of source.matchAll(/\\(?:hyperref\[|ref\{)([^\]}]*)[\]}]/g)) if (!target!.startsWith('\\')) expect(labels, target).toContain(target)
  })
  it('can set every character of the figure captions', () => {
    for (const file of globSync('content/**/*.vue'))
      for (const [, caption] of readFileSync(file, 'utf8').matchAll(/<(?:template #caption|figcaption)>([\s\S]*?)<\/(?:template|figcaption)>/g))
        expect(() => escapeText(caption!), file).not.toThrow()
  })
  it('uses only colours and environments of the preamble', () => {
    const preamble = readFileSync('src/book/preamble.tex', 'utf8')
    for (const [, c] of readFileSync('src/book/latex.ts', 'utf8').matchAll(/: '(flab\w+)'/g)) expect(preamble).toContain(`{${c}}`)
  })
})
