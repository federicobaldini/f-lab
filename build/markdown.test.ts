import { createMarkdownExit } from 'markdown-exit'
import { describe, expect, it } from 'vitest'
import { ENVIRONMENTS, setupMarkdown } from './markdown'

function render(src: string): string {
  const md = createMarkdownExit({ html: true, typographer: true })
  setupMarkdown(md)
  return md.render(src) as string
}

describe('markdown pipeline', () => {
  it('renders every environment with its label and a shared counter', () => {
    const src = Object.keys(ENVIRONMENTS)
      .map((k) => `::: ${k} Name\nBody of ${k}.\n:::\n`)
      .join('\n')
    const html = render(src)
    let n = 0
    for (const [kind, { label, numbered }] of Object.entries(ENVIRONMENTS)) {
      expect(html, kind).toContain(`env-${kind}`)
      if (numbered) expect(html, kind).toContain(`${label} ${++n}</span>`)
      else expect(html, kind).toContain(`${label}</span>`)
    }
    expect(html).toContain('<details class="env env-solution">')
  })

  it('wraps math in v-pre and fails on invalid TeX', () => {
    expect(render('Inline $\\frac{1}{{z}}$ here.')).toContain('<span v-pre class="math-inline">')
    expect(() => render('$\\frac{1}$')).toThrow()
  })
})
