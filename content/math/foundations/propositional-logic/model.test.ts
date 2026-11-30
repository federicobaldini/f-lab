import { describe, expect, it } from 'vitest'
import { entails, equivalent, isTautology, parseFormula, implies, and, or, v, type Formula, valuations, evaluate, TOP } from '@/numerics/logic'
import { complement, explain, holds, labPresets, type Pattern, patterns, type Relation, relationPresets } from './model'

/** All m × n relations (2^(mn) of them). */
function allRelations(m: number, n: number): Relation[] {
  const out: Relation[] = []
  for (let mask = 0; mask < 2 ** (m * n); mask++) out.push(Array.from({ length: m }, (_, i) => Array.from({ length: n }, (_, j) => ((mask >> (i * n + j)) & 1) === 1)))
  return out
}

describe('truth-table presets', () => {
  it('each preset has the verdict the text claims', () => {
    for (const p of labPresets) {
      const verdict = p.kind === 'equivalence' ? equivalent(parseFormula(p.left), parseFormula(p.right)) : entails(p.premises.map(parseFormula), parseFormula(p.conclusion))
      expect(verdict, p.id).toBe(p.holds)
    }
  })
  it('the wrong De Morgan law fails', () => {
    expect(equivalent(parseFormula('~(p & q)'), parseFormula('~p & ~q'))).toBe(false)
  })
})

describe('{∧, ∨, →} is not functionally complete', () => {
  /** Every formula built from p, q with ∧, ∨, → up to the given depth. */
  function positive(depth: number): Formula[] {
    if (depth === 0) return [v('p'), v('q')]
    const s = positive(depth - 1)
    const out = [...s]
    for (const a of s) for (const b of s) out.push(and(a, b), or(a, b), implies(a, b))
    return out
  }
  it('every such formula is true when all variables are true, so ¬p is not expressible', () => {
    const fs = positive(2)
    expect(fs.length).toBe(602)
    for (const f of fs) expect(evaluate(f, { p: true, q: true })).toBe(true)
    // ¬p is false at that valuation, so no formula in the family is equivalent to it.
    expect(fs.some((f) => equivalent(f, parseFormula('~p')))).toBe(false)
  })
  it('the DNF construction of the completeness proof reproduces any truth table', () => {
    // For every Boolean function of two variables, the disjunction of the minterms of its true rows is equivalent to it.
    const rows = valuations(['p', 'q'])
    for (let mask = 0; mask < 16; mask++) {
      const trueRows = rows.filter((_, i) => (mask >> i) & 1)
      const minterm = (val: Record<string, boolean>) => and(val.p ? v('p') : parseFormula('~p'), val.q ? v('q') : parseFormula('~q'))
      const dnf = trueRows.length === 0 ? parseFormula('p & ~p') : trueRows.map(minterm).reduce((a, b) => or(a, b))
      rows.forEach((val, i) => expect(evaluate(dnf, val)).toBe(((mask >> i) & 1) === 1))
    }
  })
  it('Peirce’s law is a tautology that uses only →', () => {
    expect(isTautology(parseFormula('((p -> q) -> p) -> p'))).toBe(true)
    expect(isTautology(TOP)).toBe(true)
  })
})

describe('quantifier order', () => {
  const all = allRelations(3, 3)
  it('∃y∀x R implies ∀x∃y R, and ∃x∀y R implies ∀y∃x R, for every 3 × 3 relation', () => {
    for (const R of all) {
      if (holds('EyAx', R)) expect(holds('AxEy', R)).toBe(true)
      if (holds('ExAy', R)) expect(holds('AyEx', R)).toBe(true)
    }
  })
  it('the converses fail', () => {
    expect(all.some((R) => holds('AxEy', R) && !holds('EyAx', R))).toBe(true)
  })
  it('negation swaps the quantifiers and negates R', () => {
    const dual: Record<Pattern, Pattern> = { AxEy: 'ExAy', ExAy: 'AxEy', EyAx: 'AyEx', AyEx: 'EyAx' }
    for (const R of all) for (const p of patterns) expect(holds(p.id, R)).toBe(!holds(dual[p.id], complement(R)))
  })
  it('witnesses are correct: good cells are marked, bad cells are unmarked, exactly one side is non-empty', () => {
    for (const R of allRelations(2, 3)) {
      for (const { id } of patterns) {
        const e = explain(id, R)
        for (const [x, y] of e.good) expect(R[x]![y]).toBe(true)
        for (const [x, y] of e.bad) expect(R[x]![y]).toBe(false)
        expect(e.holds ? e.good.length > 0 && e.bad.length === 0 : e.bad.length > 0 && e.good.length === 0).toBe(true)
      }
    }
  })
  it('the presets have the truth values the text claims', () => {
    for (const p of relationPresets) for (const [pat, val] of Object.entries(p.claims)) expect(holds(pat as Pattern, p.R), `${p.id} ${pat}`).toBe(val)
  })
})
