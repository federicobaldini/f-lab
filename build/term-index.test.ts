import { describe, expect, it } from 'vitest'
import { MATH } from '../src/glossary/text'
import { createParser } from './markdown'
import { buildTermIndex, indexModule } from './term-index'

const source = `<script setup>
import Fig from './components/Fig.vue'
</script>

The opening, with **a key idea that is far too long to be a term**.

## The derivative

::: definition
$f$ is **differentiable at** $a$ if the limit exists.
:::

<Fig />

::: theorem Fermat
At an interior extremum, **only at** a critical point, $f'(c)=0$.
:::

::: proof
Obvious.
:::

## The derivative

Again, the **mean value property**.
`

describe('indexModule', () => {
  const { terms, blocks } = indexModule(createParser(), 'math/x/y', source)

  it('finds defined terms, box names, headings and short bold text', () => {
    expect(terms.map((t) => [t.kind, t.text, t.anchor, t.where.text])).toEqual([
      ['section', 'The derivative', 'the-derivative', ''],
      ['definition', 'differentiable at', 'the-derivative', 'Definition 1'],
      ['theorem', 'Fermat', 'theorem-fermat', 'Theorem 2'],
      ['section', 'The derivative', 'the-derivative-1', ''],
      ['bold', 'mean value property', 'the-derivative-1', 'The derivative'],
    ])
  })

  it('keeps every paragraph with its formulas and the place it sits in', () => {
    expect(blocks).toHaveLength(5)
    expect(blocks[1]).toEqual({
      text: `${MATH} is differentiable at ${MATH} if the limit exists.`,
      math: ['f', 'a'],
      module: 'math/x/y',
      anchor: 'the-derivative',
      where: { text: 'Definition 1' },
    })
    expect(blocks[2]!.anchor).toBe('theorem-fermat')
    expect(blocks[2]!.where.text).toBe('Theorem 2 (Fermat)')
  })
})

describe('buildTermIndex', () => {
  it('indexes the real content', () => {
    const { index } = buildTermIndex(new URL('../content', import.meta.url).pathname)
    const differentiable = index.terms.find((t) => t.kind === 'definition' && t.text === 'differentiable at')
    expect(differentiable?.module).toBe('math/real-analysis/differentiation')
    expect(index.blocks.length).toBeGreaterThan(100)
  })
})
