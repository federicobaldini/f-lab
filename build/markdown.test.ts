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

  it('renders site-relative links as RouterLink and leaves the others alone', () => {
    const html = render(
      'See [holomorphy](/math/complex-analysis/holomorphy "Holomorphy"), ' +
        '[the theorem](/math/complex-analysis/residue-theorem#theorem-residue-theorem), ' +
        '[Wikipedia](https://en.wikipedia.org/), [a host](//example.org/) and [below](#exercises).',
    )
    expect(html).toContain('<RouterLink to="/math/complex-analysis/holomorphy" title="Holomorphy">holomorphy</RouterLink>')
    expect(html).toContain('<RouterLink to="/math/complex-analysis/residue-theorem#theorem-residue-theorem">the theorem</RouterLink>')
    expect(html).toContain('<a href="https://en.wikipedia.org/">Wikipedia</a>')
    expect(html).toContain('<a href="//example.org/">a host</a>')
    expect(html).toContain('<a href="#exercises">below</a>')
    expect(html.match(/<\/RouterLink>/g)).toHaveLength(2)
  })

  it('wraps math in v-pre and fails on invalid TeX', () => {
    expect(render('Inline $\\frac{1}{{z}}$ here.')).toContain('<span v-pre class="math-inline">')
    expect(() => render('$\\frac{1}$')).toThrow()
  })
})
