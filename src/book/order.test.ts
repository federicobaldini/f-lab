import { describe, expect, it } from 'vitest'
import { modules } from '@/registry'
import { ancestorSets } from '@/registry/layout'
import { type BookModule, expandSelectors, readingOrder, withPrerequisites } from './order'

const mod = (id: string, order: number, prerequisites: string[] = [], status = 'published'): BookModule => ({
  id,
  subject: id.split('/').slice(0, 2).join('/'),
  slug: id.split('/')[2]!,
  order,
  prerequisites,
  status,
})

const library = [
  mod('m/a/overview', 0),
  mod('m/a/one', 1, ['m/b/one']),
  mod('m/a/two', 2, ['m/a/one']),
  mod('m/b/overview', 0),
  mod('m/b/one', 1),
  mod('m/b/two', 2, ['m/b/one']),
  mod('m/b/three', 3, ['m/a/two']),
  mod('m/c/one', 1, ['m/b/two'], 'planned'),
  mod('m/c/two', 2, ['m/c/one']),
]
const flat = (ids: string[]) => readingOrder(ids, library).flatMap((p) => p.modules)

describe('readingOrder', () => {
  it('keeps a subject whole when the prerequisites allow it', () => {
    expect(readingOrder(['m/a/two', 'm/b/two', 'm/a/one', 'm/b/one', 'm/b/overview', 'm/a/overview'], library)).toEqual([
      { subject: 'm/b', continued: false, modules: ['m/b/overview', 'm/b/one', 'm/b/two'] },
      { subject: 'm/a', continued: false, modules: ['m/a/overview', 'm/a/one', 'm/a/two'] },
    ])
  })
  it('splits a subject only when another one must come in between', () => {
    const parts = readingOrder(['m/a/one', 'm/a/two', 'm/b/one', 'm/b/two', 'm/b/three'], library)
    expect(parts.map((p) => [p.subject, p.continued])).toEqual([
      ['m/b', false],
      ['m/a', false],
      ['m/b', true],
    ])
  })
  it('respects dependencies that pass through modules outside the book', () => {
    expect(flat(['m/b/three', 'm/b/one'])).toEqual(['m/b/one', 'm/b/three'])
    expect(flat(['m/c/two', 'm/b/two'])).toEqual(['m/b/two', 'm/c/two'])
  })
  it('handles an empty selection and an overview alone', () => {
    expect(readingOrder([], library)).toEqual([])
    expect(flat(['m/a/overview'])).toEqual(['m/a/overview'])
  })
  it('orders the whole real library: every module once, after its prerequisites', () => {
    const all = modules.map((m) => m.id)
    const order = readingOrder(all, modules).flatMap((p) => p.modules)
    expect([...order].sort()).toEqual([...all].sort())
    const position = new Map(order.map((id, i) => [id, i]))
    for (const [id, set] of ancestorSets(modules))
      for (const a of set) expect(position.get(a)!, `${a} before ${id}`).toBeLessThan(position.get(id)!)
  })
})

describe('selection', () => {
  it('expands modules, subjects and domains to written modules', () => {
    expect(expandSelectors(['m/c'], library)).toEqual(['m/c/two'])
    expect(expandSelectors(['m'], library)).toHaveLength(8)
    expect(() => expandSelectors(['m/zzz'], library)).toThrow('no module')
    expect(() => expandSelectors(['m/c/one'], library)).toThrow('planned')
  })
  it('adds written prerequisites, also behind planned ones', () => {
    expect([...withPrerequisites(['m/c/two'], library)].sort()).toEqual(['m/b/one', 'm/b/two', 'm/c/two'])
  })
})
