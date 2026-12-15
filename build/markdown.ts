/**
 * Markdown pipeline for module pages.
 *
 * - `$...$` / `$$...$$` are rendered by KaTeX **at build time** (no math runtime ships with prose).
 *   Invalid TeX fails the build, so mistakes surface in `npm run build` / `npm run check`.
 * - Rendered math is wrapped in `v-pre` so Vue never interprets `{{` inside KaTeX output.
 * - `::: theorem Name` style containers produce numbered, theorem-like environments.
 * - Site-relative links (`[text](/math/…)`) render as `<RouterLink>`.
 */
import katex from 'katex'
import { createMarkdownExit, type MarkdownExit } from 'markdown-exit'
import anchor from 'markdown-it-anchor'
import container from 'markdown-it-container'
import texmath from 'markdown-it-texmath'
import { texMacros } from '../src/viz/tex-macros'

/**
 * Environment kind → printed label. `numbered` environments share one counter per page.
 * See docs/style-guide.md for when to use each kind.
 */
export const ENVIRONMENTS = {
  // mathematical
  definition: { label: 'Definition', numbered: true },
  theorem: { label: 'Theorem', numbered: true },
  lemma: { label: 'Lemma', numbered: true },
  proposition: { label: 'Proposition', numbered: true },
  corollary: { label: 'Corollary', numbered: true },
  proof: { label: 'Proof', numbered: false },
  // empirical sciences and engineering
  law: { label: 'Law', numbered: true },
  principle: { label: 'Principle', numbered: true },
  model: { label: 'Model', numbered: true },
  assumption: { label: 'Assumption', numbered: true },
  derivation: { label: 'Derivation', numbered: false },
  experiment: { label: 'Experiment', numbered: true },
  check: { label: 'Check', numbered: false },
  estimate: { label: 'Estimate', numbered: false },
  // shared
  example: { label: 'Example', numbered: true },
  exercise: { label: 'Exercise', numbered: true },
  solution: { label: 'Solution', numbered: false },
  remark: { label: 'Remark', numbered: false },
  intuition: { label: 'Intuition', numbered: false },
} as const

type EnvKind = keyof typeof ENVIRONMENTS

function renderMath(tex: string, displayMode: boolean): string {
  return katex.renderToString(tex, {
    displayMode,
    throwOnError: true,
    strict: 'warn',
    macros: { ...texMacros },
    trust: false,
  })
}

/** Heading and box ids. Exported so the term index links to the same ids. */
export const slugify = (s: string) =>
  s
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

/** A link to a page of this site ("/math/…"), as opposed to an external, protocol-relative or in-page link. */
export const isInternalHref = (href: string) => href.startsWith('/') && !href.startsWith('//')

export function setupMarkdown(md: MarkdownExit): void {
  // markdown-it plugins are runtime-compatible with markdown-exit; only their typings differ.
  const use = (plugin: unknown, options?: unknown) => md.use(plugin as never, options as never)

  use(texmath, { engine: katex, delimiters: 'dollars' })

  // Replace texmath's renderers with v-pre wrapped KaTeX output.
  md.renderer.rules.math_inline = (tokens, idx) =>
    `<span v-pre class="math-inline">${renderMath(tokens[idx]!.content, false)}</span>`
  md.renderer.rules.math_inline_double = (tokens, idx) =>
    `<div v-pre class="math-display">${renderMath(tokens[idx]!.content, true)}</div>`
  md.renderer.rules.math_block = (tokens, idx) =>
    `<div v-pre class="math-display">${renderMath(tokens[idx]!.content, true)}</div>\n`
  md.renderer.rules.math_block_eqno = (tokens, idx) => {
    const t = tokens[idx]!
    return `<div v-pre class="math-display has-eqno" id="eq-${slugify(t.info)}">${renderMath(t.content, true)}<span class="eqno">(${md.utils.escapeHtml(t.info)})</span></div>\n`
  }

  // Site-relative links ("/math/…") become <RouterLink>: they navigate inside the app instead of
  // reloading it, and the router adds the deployment base path (e.g. "/f-lab/" on GitHub Pages).
  // Links do not nest, but a stack keeps each link_close paired with its link_open.
  md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
    const token = tokens[idx]!
    const href = token.attrGet('href') ?? ''
    const internal = isInternalHref(href)
    const stack = ((env as Record<string, unknown>).__routerLinks ??= []) as boolean[]
    stack.push(internal)
    if (!internal) return self.renderToken(tokens, idx, options)
    const attrs = (token.attrs ?? [])
      .filter(([name]) => name !== 'href')
      .map(([name, value]) => ` ${name}="${md.utils.escapeHtml(value)}"`)
      .join('')
    return `<RouterLink to="${md.utils.escapeHtml(href)}"${attrs}>`
  }
  md.renderer.rules.link_close = (tokens, idx, options, env, self) =>
    ((env as Record<string, unknown>).__routerLinks as boolean[] | undefined)?.pop()
      ? '</RouterLink>'
      : self.renderToken(tokens, idx, options)

  use(anchor, { slugify, level: [2, 3], tabIndex: false })

  for (const kind of Object.keys(ENVIRONMENTS) as EnvKind[]) {
    const { label, numbered } = ENVIRONMENTS[kind]
    md.use(container as never, kind as never, {
      render(tokens: { nesting: number; info: string }[], idx: number, _opts: unknown, env: Record<string, unknown>) {
        const token = tokens[idx]!
        const tag = kind === 'solution' ? 'details' : 'div'
        if (token.nesting !== 1) return `</${tag}>\n`

        const name = token.info.trim().slice(kind.length).trim()
        let number = ''
        if (numbered) {
          const n = ((env.__envCounter as number | undefined) ?? 0) + 1
          env.__envCounter = n
          number = ` ${n}`
        }
        const id = name ? ` id="${kind}-${slugify(name)}"` : ''
        const nameHtml = name ? ` <span class="env-name">(${md.renderInline(name, env)})</span>` : ''
        const head = `<span class="env-kind">${label}${number}</span>${nameHtml}`
        if (kind === 'solution') return `<details class="env env-solution"><summary>${head}</summary>\n`
        return `<${tag} class="env env-${kind}"${id}><p class="env-head">${head}.</p>\n`
      },
    })
  }
}

/** A parser configured as for the site, for code that reads the tokens instead of the HTML. */
export function createParser(): MarkdownExit {
  const md = createMarkdownExit({ html: true, typographer: true, linkify: false })
  setupMarkdown(md)
  return md
}
