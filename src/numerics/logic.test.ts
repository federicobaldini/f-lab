import { describe, expect, it } from 'vitest'
import {
  and,
  BOT,
  counterexamples,
  entails,
  equivalent,
  evaluate,
  type Formula,
  iff,
  implies,
  isContradiction,
  isSatisfiable,
  isTautology,
  LogicParseError,
  negate,
  nnf,
  not,
  or,
  parseFormula,
  TOP,
  toTex,
  toText,
  truthTable,
  v,
  valuations,
  variables,
} from './logic'

const P = parseFormula
const p = v('p')
const q = v('q')
const r = v('r')

/** True when f contains no → or ↔ and every ¬ is applied to a variable. */
function isNnf(f: Formula): boolean {
  switch (f.kind) {
    case 'var':
    case 'const':
      return true
    case 'not':
      return f.arg.kind === 'var'
    case 'and':
    case 'or':
      return isNnf(f.left) && isNnf(f.right)
    default:
      return false
  }
}

/** Every formula over the given variables up to the given depth (a finite, exhaustive family). */
function allFormulas(vars: string[], depth: number): Formula[] {
  if (depth === 0) return [...vars.map(v), TOP, BOT]
  const smaller = allFormulas(vars, depth - 1)
  const out = [...smaller, ...smaller.map(not)]
  const pick = smaller.filter((_, i) => i % 3 === 0) // keep the family small but varied
  for (const a of pick) for (const b of pick) out.push(and(a, b), or(a, b), implies(a, b), iff(a, b))
  return out
}

describe('parseFormula', () => {
  it('reads every spelling of the connectives', () => {
    for (const s of ['p -> q', 'p => q', 'p → q', 'p ⇒ q', 'p implies q']) expect(P(s)).toEqual(implies(p, q))
    for (const s of ['p & q', 'p && q', 'p /\\ q', 'p ∧ q', 'p and q', 'p AND q']) expect(P(s)).toEqual(and(p, q))
    for (const s of ['p | q', 'p || q', 'p \\/ q', 'p ∨ q', 'p or q']) expect(P(s)).toEqual(or(p, q))
    for (const s of ['p <-> q', 'p <=> q', 'p ↔ q', 'p iff q']) expect(P(s)).toEqual(iff(p, q))
    for (const s of ['~p', '!p', '¬p', 'not p']) expect(P(s)).toEqual(not(p))
    for (const s of ['T', 'true', '⊤', '1']) expect(P(s)).toEqual(TOP)
    for (const s of ['F', 'false', '⊥', '0']) expect(P(s)).toEqual(BOT)
  })
  it('uses the precedence ¬ > ∧ > ∨ > → > ↔', () => {
    expect(P('~p & q | r -> p <-> q')).toEqual(iff(implies(or(and(not(p), q), r), p), q))
  })
  it('makes → right-associative and ∧, ∨ left-associative', () => {
    expect(P('p -> q -> r')).toEqual(implies(p, implies(q, r)))
    expect(P('p & q & r')).toEqual(and(and(p, q), r))
    expect(P('p | q | r')).toEqual(or(or(p, q), r))
  })
  it('accepts longer variable names and parentheses', () => {
    expect(P('(rain -> wet) & rain')).toEqual(and(implies(v('rain'), v('wet')), v('rain')))
    expect(P('p1 | p2')).toEqual(or(v('p1'), v('p2')))
  })
  it('reports errors with a position', () => {
    for (const [s, pos] of [
      ['', 0],
      ['p &', 3],
      ['(p | q', 6],
      ['p q', 2],
      ['p $ q', 2],
      ['P -> q', 0],
    ] as const) {
      try {
        P(s)
        expect.unreachable(s)
      } catch (e) {
        expect(e, s).toBeInstanceOf(LogicParseError)
        expect((e as LogicParseError).position, s).toBe(pos)
      }
    }
  })
  it('round-trips through the text printer', () => {
    for (const f of allFormulas(['p', 'q'], 2)) expect(P(toText(f))).toEqual(f)
  })
})

describe('truth tables', () => {
  it('lists 2^n valuations, first all true, last all false', () => {
    const rows = valuations(['p', 'q', 'r'])
    expect(rows).toHaveLength(8)
    expect(rows[0]).toEqual({ p: true, q: true, r: true })
    expect(rows[1]).toEqual({ p: true, q: true, r: false })
    expect(rows[7]).toEqual({ p: false, q: false, r: false })
    expect(new Set(rows.map((x) => JSON.stringify(x))).size).toBe(8)
  })
  it('gives the standard tables of the connectives', () => {
    const t = truthTable([P('~p'), P('p & q'), P('p | q'), P('p -> q'), P('p <-> q')])
    expect(t.vars).toEqual(['p', 'q'])
    // rows: TT, TF, FT, FF
    expect(t.rows.map((r) => r.values)).toEqual([
      [false, true, true, true, true],
      [false, false, true, false, false],
      [true, false, true, true, false],
      [true, false, false, true, true],
    ])
  })
  it('collects variables across formulas, sorted', () => {
    expect(variables(P('r & p'), P('q -> p'))).toEqual(['p', 'q', 'r'])
    expect(variables(TOP)).toEqual([])
    expect(truthTable([TOP]).rows).toHaveLength(1)
  })
})

describe('semantic checks', () => {
  it('recognises the laws stated in the propositional-logic module', () => {
    const laws: [string, string][] = [
      ['~~p', 'p'],
      ['~(p & q)', '~p | ~q'],
      ['~(p | q)', '~p & ~q'],
      ['p & (q | r)', '(p & q) | (p & r)'],
      ['p | (q & r)', '(p | q) & (p | r)'],
      ['p -> q', '~p | q'],
      ['p -> q', '~q -> ~p'],
      ['~(p -> q)', 'p & ~q'],
      ['p <-> q', '(p -> q) & (q -> p)'],
      ['(p & q) -> r', 'p -> (q -> r)'],
    ]
    for (const [a, b] of laws) expect(equivalent(P(a), P(b)), `${a} ≡ ${b}`).toBe(true)
  })
  it('separates an implication from its converse and inverse', () => {
    expect(equivalent(P('p -> q'), P('q -> p'))).toBe(false)
    expect(equivalent(P('p -> q'), P('~p -> ~q'))).toBe(false)
    expect(equivalent(P('q -> p'), P('~p -> ~q'))).toBe(true)
  })
  it('classifies tautologies, contradictions and satisfiable formulas', () => {
    expect(isTautology(P('p | ~p'))).toBe(true)
    expect(isTautology(P('((p -> q) -> p) -> p'))).toBe(true) // Peirce's law
    expect(isContradiction(P('p & ~p'))).toBe(true)
    expect(isSatisfiable(P('p & ~q'))).toBe(true)
    expect(isTautology(P('p & ~q'))).toBe(false)
  })
  it('decides consequence and returns the refuting rows', () => {
    expect(entails([P('p -> q'), P('p')], q)).toBe(true) // modus ponens
    expect(entails([P('p -> q'), P('~q')], not(p))).toBe(true) // modus tollens
    expect(entails([P('p -> q'), P('q -> r')], P('p -> r'))).toBe(true) // hypothetical syllogism
    expect(entails([P('p | q'), P('~p')], q)).toBe(true) // disjunctive syllogism
    expect(counterexamples([P('p -> q'), q], p)).toEqual([{ p: false, q: true }]) // affirming the consequent
    expect(counterexamples([P('p -> q'), not(p)], not(q))).toEqual([{ p: false, q: true }]) // denying the antecedent
    expect(entails([P('p & ~p')], r)).toBe(true) // ex falso: no row makes the premise true
  })
  it('Γ ⊨ φ iff (∧Γ) → φ is a tautology', () => {
    const fs = allFormulas(['p', 'q'], 1)
    for (const a of fs) for (const b of fs) for (const c of fs.slice(0, 6)) expect(entails([a, c], b)).toBe(isTautology(implies(and(a, c), b)))
  })
})

describe('negation normal form', () => {
  it('is equivalent to the input and has ¬ only on variables', () => {
    for (const f of allFormulas(['p', 'q', 'r'], 2)) {
      const g = nnf(f)
      expect(isNnf(g)).toBe(true)
      expect(equivalent(f, g)).toBe(true)
      const h = negate(f)
      expect(isNnf(h)).toBe(true)
      expect(valuations(variables(f)).every((val) => evaluate(h, val) === !evaluate(f, val))).toBe(true)
    }
  })
  it('negates an implication as "antecedent and not consequent"', () => {
    expect(negate(P('p -> q'))).toEqual(and(p, not(q)))
    expect(negate(P('p & q -> r'))).toEqual(and(and(p, q), not(r)))
  })
})

describe('printing', () => {
  it('parenthesises mixed connectives but not chains of ∧ or ∨', () => {
    expect(toText(P('p & q & r'))).toBe('p ∧ q ∧ r')
    expect(toText(P('p & q | r'))).toBe('(p ∧ q) ∨ r')
    expect(toText(P('p -> q -> r'))).toBe('p → (q → r)')
    expect(toText(P('~(p | q)'))).toBe('¬(p ∨ q)')
    expect(toTex(P('~p -> q'))).toBe('\\lnot p \\to q')
    expect(toTex(P('rain -> wet'))).toBe('\\mathit{rain} \\to \\mathit{wet}')
  })
})
