import { describe, expect, it } from 'vitest'
import { fibonacci } from '@/numerics/integers'
import { checkAxioms, isPostage, prove, reachedWithin, schemes, solveRecursion, structures } from './model'

const structure = (id: string) => structures.find((s) => s.id === id)!
const scheme = (id: string) => schemes.find((s) => s.id === id)!
const open = (id: string, bases: number[]) => prove(scheme(id), new Set(bases)).filter((c) => c.status === 'open').map((c) => c.n)

describe('successor structures', () => {
  it('each structure other than ℕ violates exactly one axiom', () => {
    const verdict = (id: string) => Object.values(checkAxioms(structure(id)))
    expect(verdict('nat')).toEqual([true, true, true])
    expect(verdict('cycle')).toEqual([false, true, true])
    expect(verdict('rho')).toEqual([true, false, true])
    expect(verdict('nat-z')).toEqual([true, true, false])
    expect(verdict('nat-loop')).toEqual([true, true, false])
  })
  it('every arrow points to an element of the structure, and ids are distinct', () => {
    for (const s of structures) {
      const ids = s.nodes.map((n) => n.id)
      expect(new Set(ids).size).toBe(ids.length)
      for (const n of s.nodes) if (n.next !== null) expect(ids).toContain(n.next)
    }
  })
  it('reachedWithin applies S at most k times', () => {
    expect([...reachedWithin(structure('rho'), 3)]).toEqual(['0', '1', '2', '3'])
    expect(reachedWithin(structure('nat-z'), 99).size).toBe(8)
  })
  it('the recursion f(0) = 0, f(Sn) = f(n) + 1 has one solution on ℕ only', () => {
    const r = (id: string) => solveRecursion(structure(id))
    expect([...r('nat').values.values()]).toEqual([0, 1, 2, 3, 4, 5, 6, 7])
    expect([r('nat').exists, r('nat').unique]).toEqual([true, true])
    expect(r('cycle').conflict).toEqual({ from: '5', to: '0' })
    expect(r('rho').conflict).toEqual({ from: '5', to: '2' })
    expect([r('nat-z').exists, r('nat-z').unique]).toEqual([true, false])
    expect(r('nat-loop').exists).toBe(false)
  })
})

describe('induction schemes', () => {
  it('default base cases: what is proved is what the text says', () => {
    expect(open('sum', [0])).toEqual([])
    expect(open('fibonacci', [0, 1])).toEqual([])
    expect(open('nobase', [])).toHaveLength(24)
    expect(open('horses', [1])).toEqual(Array.from({ length: 23 }, (_, i) => i + 2))
    expect(open('postage', [12, 13, 14, 15])).toEqual(Array.from({ length: 12 }, (_, i) => i))
  })
  it('missing base cases leave gaps', () => {
    expect(open('fibonacci', [0])).toHaveLength(23)
    expect(open('postage', [12, 14]).filter((n) => n >= 12)).toEqual([13, 15, 17, 19, 21, 23, 25, 27, 29, 31])
  })
  it('asserting P(2) for horses gives everything, from a false base case', () => {
    const cases = prove(scheme('horses'), new Set([1, 2]))
    expect(cases[1]!.status).toBe('false-base')
    expect(cases.some((c) => c.status === 'open')).toBe(false)
  })
  it('no scheme derives a false case from true base cases', () => {
    for (const s of schemes) {
      const trueBases = new Set(Array.from({ length: s.end - s.start + 1 }, (_, i) => s.start + i).filter(s.holds))
      for (const c of prove(s, trueBases)) if (c.status !== 'open') expect(s.holds(c.n)).toBe(true)
    }
  })
  it('11 is the largest number not of the form 4a + 5b', () => {
    expect(Array.from({ length: 200 }, (_, n) => n).filter((n) => !isPostage(n))).toEqual([1, 2, 3, 6, 7, 11])
  })
})

describe('numerical claims in the text', () => {
  it('Σ 1/k² ≤ 2 − 1/n', () => {
    let s = 0
    for (let n = 1; n <= 1000; n++) {
      s += 1 / n ** 2
      expect(s).toBeLessThanOrEqual(2 - 1 / n + 1e-12)
    }
  })
  it('Fibonacci sums: F_0 + … + F_n = F_{n+2} − 1', () => {
    let s = 0
    for (let n = 0; n <= 40; n++) {
      s += fibonacci(n)
      expect(s).toBe(fibonacci(n + 2) - 1)
    }
  })
})
