import { describe, expect, it } from 'vitest'
import { entails, parseFormula } from '@/numerics/logic'
import { factorize, isPrime, isSquare } from '@/numerics/integers'
import { conjectures, descent, descentPresets, descentStep, divisorConjecture, factorTex, firstCounterexample, inWindow, isSquarefree, labPresets, norm, normFactor, scan } from './model'

describe('proof techniques as arguments', () => {
  it('each preset has the verdict the text claims', () => {
    for (const p of labPresets) {
      expect(p.kind).toBe('consequence')
      if (p.kind !== 'consequence') continue
      expect(entails(p.premises.map(parseFormula), parseFormula(p.conclusion)), p.id).toBe(p.holds)
    }
  })
})

describe('counterexamples', () => {
  it('each conjecture has the first counterexample the text claims', () => {
    for (const c of conjectures) expect(firstCounterexample(c), c.id).toBe(c.firstCounterexample)
  })
  it('the numbers quoted in the text', () => {
    expect(40 * 40 + 40 + 41).toBe(41 * 41)
    for (let n = 0; n < 40; n++) expect(isPrime(n * n + n + 41)).toBe(true)
    expect(factorTex(2047)).toBe('23 \\cdot 89')
    expect(2 ** 32 + 1).toBe(641 * 6700417)
    expect(isPrime(6700417)).toBe(true)
    expect([0, 1, 2, 3, 4].map((n) => isPrime(2 ** (2 ** n) + 1))).toEqual([true, true, true, true, true])
    // Mersenne exponents up to 50: 2ⁿ − 1 is prime exactly for these n.
    const mersenne = Array.from({ length: 50 }, (_, i) => i + 1).filter((n) => isPrime(2 ** n - 1))
    expect(mersenne).toEqual([2, 3, 5, 7, 13, 17, 19, 31])
  })
  it('the converse of the Mersenne statement has no counterexample in range, and the statement itself has several', () => {
    const conv = conjectures.find((c) => c.id === 'mersenne-converse')!
    expect(scan(conv).some((c) => c.status === 'fails')).toBe(false)
    const fwd = conjectures.find((c) => c.id === 'mersenne')!
    expect(scan(fwd).filter((c) => c.status === 'fails').map((c) => c.n)).toEqual([11, 23, 29, 37, 41, 43, 47])
  })
  it('d | n² ⇒ d | n holds exactly for squarefree d, with the claimed least counterexample', () => {
    for (let d = 2; d <= 60; d++) {
      const c = divisorConjecture(d)
      // Brute force over a range wide enough to contain the least counterexample (which is ≤ d).
      let least: number | null = null
      for (let n = 1; n <= 200 && least === null; n++) if ((n * n) % d === 0 && n % d !== 0) least = n
      expect(c.firstCounterexample, `d = ${d}`).toBe(least)
      expect(least === null, `d = ${d}`).toBe(isSquarefree(d))
      if (least !== null) expect(firstCounterexample(c)).toBe(least)
    }
    expect(divisorConjecture(4).firstCounterexample).toBe(2)
  })
})

describe('descent for √d', () => {
  it('the norm identity p′² − dq′² = −(d − m²)(p² − dq²)', () => {
    for (let d = 2; d <= 30; d++)
      for (let p = 0; p <= 40; p++)
        for (let q = 1; q <= 40; q++) {
          const s = descentStep(d, p, q)
          expect(norm(d, s.p, s.q) === normFactor(d) * norm(d, p, q)).toBe(true)
        }
  })
  it('in the window m < p/q < m + 1 the denominator decreases and stays positive', () => {
    for (let d = 2; d <= 30; d++)
      for (let p = 1; p <= 60; p++)
        for (let q = 1; q <= 60; q++) {
          if (!inWindow(d, p, q)) continue
          const s = descentStep(d, p, q)
          expect(s.q).toBeGreaterThan(0)
          expect(s.q).toBeLessThan(q)
        }
  })
  it('a solution of p² = dq² is carried to another solution (squares only, where the window is empty)', () => {
    for (const d of [4, 9, 16, 25])
      for (let q = 1; q <= 20; q++) {
        const p = Math.sqrt(d) * q
        const s = descentStep(d, p, q)
        expect(norm(d, s.p, s.q)).toBe(0)
        expect(s.q).toBe(0) // p = mq: the step collapses instead of descending
        expect(inWindow(d, p, q)).toBe(false)
      }
  })
  it('the presets descend as the text says', () => {
    const r = descent(2, 99, 70)
    expect(r.rows.map((x) => `${x.p}/${x.q}`)).toEqual(['99/70', '41/29', '17/12', '7/5', '3/2', '1/1'])
    expect(r.rows.map((x) => x.norm)).toEqual([1, -1, 1, -1, 1, -1])
    expect(r.stop).toBe('equal')
    const three = descent(3, 97, 56)
    expect(three.rows.map((x) => x.norm)).toEqual([1, -2, 4, -8, 16, -32, 64])
    expect(three.rows.at(-1)).toEqual({ p: 16, q: 8, norm: 64 })
    expect(three.stop).toBe('above')
    const four = descent(4, 6, 3)
    expect(four.rows).toHaveLength(1)
    expect(four.stop).toBe('equal')
    for (const { d, p, q } of descentPresets) {
      expect(descent(d, p, q).stop).not.toBe('limit')
      expect(norm(d, p, q) === 0).toBe(isSquare(d))
    }
    expect(factorize(4)).toEqual([[2, 2]])
  })
})
