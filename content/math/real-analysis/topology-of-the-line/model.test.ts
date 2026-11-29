import { describe, expect, it } from 'vitest'
import { cantorLevel, cantorMembership, greedySubcover } from './model'

describe('Cantor set membership (exact)', () => {
  it('classic members and non-members', () => {
    expect(cantorMembership(1, 4).inC).toBe(true) // 0.(02) — in C but not an endpoint
    expect(cantorMembership(1, 4).endpoint).toBe(false)
    expect(cantorMembership(3, 4).inC).toBe(true) // 0.(20)
    expect(cantorMembership(1, 3)).toMatchObject({ inC: true, endpoint: true }) // 0.1 = 0.0222…
    expect(cantorMembership(2, 3)).toMatchObject({ inC: true, endpoint: true })
    expect(cantorMembership(1, 10).inC).toBe(true) // 0.(0022)
    expect(cantorMembership(1, 2)).toMatchObject({ inC: false, removedAt: 1 })
    expect(cantorMembership(1, 5)).toMatchObject({ inC: false }) // 0.(0121)
    expect(cantorMembership(0, 1).inC).toBe(true)
    expect(cantorMembership(1, 1).inC).toBe(true)
  })
  it('agrees with the interval description C_n for every p/q with q ≤ 60, up to level 6', () => {
    const C6 = cantorLevel(6)
    for (let q = 1; q <= 60; q++) {
      for (let p = 0; p <= q; p++) {
        const x = p / q
        const r = cantorMembership(p, q)
        const inC6 = C6.some(([a, b]) => x >= a - 1e-15 && x <= b + 1e-15)
        if (r.inC) expect(inC6, `${p}/${q}`).toBe(true)
        else if (r.removedAt! <= 6) expect(inC6, `${p}/${q}`).toBe(false)
      }
    }
  })
  it('C_n has 2^n intervals of total length (2/3)^n', () => {
    for (const n of [0, 1, 5, 10]) {
      const I = cantorLevel(n)
      expect(I).toHaveLength(2 ** n)
      expect(I.reduce((s, [a, b]) => s + b - a, 0)).toBeCloseTo((2 / 3) ** n, 12)
    }
  })
})

describe('greedy finite subcover', () => {
  it('consecutive sets overlap and cover [0, 1]', () => {
    const { sets, reach, covered } = greedySubcover(0.5, 0.01)
    expect(covered).toBe(true)
    sets.forEach(({ x, delta }, k) => {
      expect(x - delta).toBeLessThanOrEqual(reach[k]! + 1e-15) // contains the current reach point
      expect(x + delta).toBeCloseTo(reach[k + 1]!, 14)
    })
  })
  it('the number of sets grows like log(1/c), and c = 0 never covers 0', () => {
    const n = (c: number) => greedySubcover(0.5, c).sets.length
    expect(n(1e-2)).toBeLessThan(n(1e-4))
    expect(n(1e-4)).toBeLessThan(n(1e-8))
    expect(n(1e-8) - n(1e-4)).toBeLessThanOrEqual(Math.ceil(4 * Math.log(10) / Math.log(3)) + 1) // λ = 3 for a = 1/2
    expect(greedySubcover(0.5, 0).covered).toBe(false)
  })
  it('on (0, 1] with c = 0, starting at s needs ⌈log_λ(1/s)⌉-ish sets: unbounded as s → 0', () => {
    const n = (s: number) => greedySubcover(0.5, 0, s).sets.length
    expect(n(1e-3)).toBeGreaterThan(n(1e-1))
    expect(n(1e-9)).toBeGreaterThan(n(1e-3))
  })
})
