import { describe, expect, it } from 'vitest'
import { dependents, depths, learningPath, validateGraph } from './graph'
import { fileIssues, modules } from './index'

describe('graph utilities', () => {
  const g = [
    { id: 'a', prerequisites: [] },
    { id: 'b', prerequisites: ['a'] },
    { id: 'c', prerequisites: ['a', 'b'] },
  ]
  it('depths and learning path', () => {
    expect(Object.fromEntries(depths(g))).toEqual({ a: 0, b: 1, c: 2 })
    expect(learningPath(g, 'c')).toEqual(['a', 'b'])
    expect(dependents(g, 'a')).toEqual(['b', 'c'])
  })
  it('detects cycles and unknown ids', () => {
    const bad = [
      { id: 'x', prerequisites: ['y'] },
      { id: 'y', prerequisites: ['x', 'nope'] },
    ]
    const messages = validateGraph(bad).map((i) => i.message)
    expect(messages.some((m) => m.includes('cycle'))).toBe(true)
    expect(messages.some((m) => m.includes('unknown prerequisite'))).toBe(true)
  })
})

describe('content registry (the real content/ folder)', () => {
  it('has no structural or graph issues', () => {
    expect([...fileIssues(), ...validateGraph(modules)]).toEqual([])
  })
  it('subject overviews stay outside the prerequisite graph', () => {
    for (const m of modules) {
      if (m.slug === 'overview') expect(m.prerequisites, m.id).toEqual([])
      for (const p of m.prerequisites) expect(p.endsWith('/overview'), `${m.id} → ${p}`).toBe(false)
    }
  })
  it('every module has a summary and sane metadata', () => {
    for (const m of modules) {
      expect(m.title.length, m.id).toBeGreaterThan(0)
      expect(m.summary.length, m.id).toBeGreaterThan(20)
      expect(m.id, m.id).toMatch(/^[a-z]+\/[a-z0-9-]+\/[a-z0-9-]+$/)
    }
  })
})
