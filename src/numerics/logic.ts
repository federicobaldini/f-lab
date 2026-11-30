/**
 * Propositional logic: a parser for formulas typed by the reader, evaluation under a valuation,
 * truth tables, and the semantic checks (tautology, equivalence, logical consequence) that
 * truth tables decide. Also negation normal form, the propositional half of "push ¬ inward".
 * Pure logic, no Vue.
 *
 * Syntax accepted by `parseFormula` (precedence from tightest to loosest):
 *   ¬ ~ ! not                 negation (prefix)
 *   ∧ & && /\ and             conjunction (left-associative)
 *   ∨ | || \/ or              disjunction (left-associative)
 *   → -> => implies           implication (right-associative)
 *   ↔ <-> <=> iff             biconditional (right-associative)
 *   ⊤ true T 1,  ⊥ false F 0  constants
 * Variables are identifiers [a-z][a-z0-9_]* that are not keywords. Parentheses group.
 */

export type BinaryOp = 'and' | 'or' | 'implies' | 'iff'

export type Formula =
  | { kind: 'var'; name: string }
  | { kind: 'const'; value: boolean }
  | { kind: 'not'; arg: Formula }
  | { kind: BinaryOp; left: Formula; right: Formula }

export type Valuation = Readonly<Record<string, boolean>>

/** Constructors, for building formulas in code and tests. */
export const v = (name: string): Formula => ({ kind: 'var', name })
export const not = (arg: Formula): Formula => ({ kind: 'not', arg })
export const and = (left: Formula, right: Formula): Formula => ({ kind: 'and', left, right })
export const or = (left: Formula, right: Formula): Formula => ({ kind: 'or', left, right })
export const implies = (left: Formula, right: Formula): Formula => ({ kind: 'implies', left, right })
export const iff = (left: Formula, right: Formula): Formula => ({ kind: 'iff', left, right })
export const TOP: Formula = { kind: 'const', value: true }
export const BOT: Formula = { kind: 'const', value: false }

// ───────────────────────── parsing ─────────────────────────

export class LogicParseError extends Error {
  constructor(
    message: string,
    /** Index in the source string where the problem was found. */
    readonly position: number,
  ) {
    super(message)
    this.name = 'LogicParseError'
  }
}

type Token =
  | { t: 'var'; name: string; pos: number }
  | { t: 'const'; value: boolean; pos: number }
  | { t: 'not' | BinaryOp | '(' | ')' | 'end'; pos: number }

const WORDS: Record<string, Token['t'] | 'true' | 'false'> = {
  not: 'not',
  and: 'and',
  or: 'or',
  implies: 'implies',
  iff: 'iff',
  true: 'true',
  false: 'false',
}

// Longest symbols first, so that "<->" is not read as "<" and "->".
const SYMBOLS: [string, Token['t'] | 'true' | 'false'][] = [
  ['<->', 'iff'],
  ['<=>', 'iff'],
  ['->', 'implies'],
  ['=>', 'implies'],
  ['&&', 'and'],
  ['||', 'or'],
  ['/\\', 'and'],
  ['\\/', 'or'],
  ['↔', 'iff'],
  ['⇔', 'iff'],
  ['→', 'implies'],
  ['⇒', 'implies'],
  ['∧', 'and'],
  ['∨', 'or'],
  ['¬', 'not'],
  ['~', 'not'],
  ['!', 'not'],
  ['&', 'and'],
  ['|', 'or'],
  ['⊤', 'true'],
  ['⊥', 'false'],
  ['1', 'true'],
  ['0', 'false'],
  ['(', '('],
  [')', ')'],
]

function tokenize(src: string): Token[] {
  const out: Token[] = []
  let i = 0
  const push = (kind: Token['t'] | 'true' | 'false', pos: number) => {
    if (kind === 'true' || kind === 'false') out.push({ t: 'const', value: kind === 'true', pos })
    else out.push({ t: kind, pos } as Token)
  }
  while (i < src.length) {
    const ch = src[i]!
    if (/\s/.test(ch)) {
      i++
      continue
    }
    const word = /^[A-Za-z][A-Za-z0-9_]*/.exec(src.slice(i))
    if (word) {
      const w = word[0]
      const lower = w.toLowerCase()
      const kw = WORDS[lower]
      if (kw) push(kw, i)
      else if (w === 'T') push('true', i)
      else if (w === 'F') push('false', i)
      else if (/^[a-z]/.test(w)) out.push({ t: 'var', name: w, pos: i })
      else throw new LogicParseError(`variables start with a lowercase letter: "${w}"`, i)
      i += w.length
      continue
    }
    const sym = SYMBOLS.find(([s]) => src.startsWith(s, i))
    if (!sym) throw new LogicParseError(`unexpected character "${ch}"`, i)
    push(sym[1], i)
    i += sym[0].length
  }
  out.push({ t: 'end', pos: src.length })
  return out
}

const DESCRIBE: Record<Token['t'], string> = {
  var: 'a variable',
  const: 'a constant',
  not: '¬',
  and: '∧',
  or: '∨',
  implies: '→',
  iff: '↔',
  '(': '(',
  ')': ')',
  end: 'the end of the formula',
}

/** Parse a formula. Throws `LogicParseError` with the position of the first problem. */
export function parseFormula(src: string): Formula {
  const toks = tokenize(src)
  let k = 0
  const peek = (): Token => toks[k]!
  const fail = (what: string): never => {
    const tok = peek()
    throw new LogicParseError(`expected ${what}, found ${DESCRIBE[tok.t]}`, tok.pos)
  }

  // iff := imp (↔ iff)?      right-associative
  const parseIff = (): Formula => {
    const left = parseImp()
    if (peek().t === 'iff') {
      k++
      return iff(left, parseIff())
    }
    return left
  }
  // imp := or (→ imp)?        right-associative
  const parseImp = (): Formula => {
    const left = parseOr()
    if (peek().t === 'implies') {
      k++
      return implies(left, parseImp())
    }
    return left
  }
  const parseOr = (): Formula => {
    let left = parseAnd()
    while (peek().t === 'or') {
      k++
      left = or(left, parseAnd())
    }
    return left
  }
  const parseAnd = (): Formula => {
    let left = parseUnary()
    while (peek().t === 'and') {
      k++
      left = and(left, parseUnary())
    }
    return left
  }
  const parseUnary = (): Formula => {
    const tok = peek()
    if (tok.t === 'not') {
      k++
      return not(parseUnary())
    }
    if (tok.t === 'var') {
      k++
      return v(tok.name)
    }
    if (tok.t === 'const') {
      k++
      return tok.value ? TOP : BOT
    }
    if (tok.t === '(') {
      k++
      const inner = parseIff()
      if (peek().t !== ')') fail('")"')
      k++
      return inner
    }
    return fail('a variable, a constant, ¬ or "("')
  }

  if (peek().t === 'end') throw new LogicParseError('the formula is empty', 0)
  const f = parseIff()
  if (peek().t !== 'end') fail('an operator or the end of the formula')
  return f
}

// ───────────────────────── semantics ─────────────────────────

/** The variables of f, sorted alphabetically. */
export function variables(...fs: Formula[]): string[] {
  const set = new Set<string>()
  const walk = (f: Formula) => {
    if (f.kind === 'var') set.add(f.name)
    else if (f.kind === 'not') walk(f.arg)
    else if (f.kind !== 'const') {
      walk(f.left)
      walk(f.right)
    }
  }
  fs.forEach(walk)
  return [...set].sort()
}

/** Truth value of f under the valuation (by recursion on f). Unassigned variables throw. */
export function evaluate(f: Formula, val: Valuation): boolean {
  switch (f.kind) {
    case 'var': {
      const b = val[f.name]
      if (b === undefined) throw new RangeError(`no value for variable ${f.name}`)
      return b
    }
    case 'const':
      return f.value
    case 'not':
      return !evaluate(f.arg, val)
    case 'and':
      return evaluate(f.left, val) && evaluate(f.right, val)
    case 'or':
      return evaluate(f.left, val) || evaluate(f.right, val)
    case 'implies':
      return !evaluate(f.left, val) || evaluate(f.right, val)
    case 'iff':
      return evaluate(f.left, val) === evaluate(f.right, val)
  }
}

/** Largest number of variables the table-based functions accept (2^16 rows). */
export const MAX_TABLE_VARIABLES = 16

/**
 * All 2^n valuations of the given variables, in the usual textbook order:
 * the first row makes every variable true, the last makes every variable false,
 * and the last variable alternates fastest.
 */
export function valuations(vars: readonly string[]): Valuation[] {
  if (vars.length > MAX_TABLE_VARIABLES) throw new RangeError(`at most ${MAX_TABLE_VARIABLES} variables`)
  const n = vars.length
  const rows: Valuation[] = []
  for (let r = 0; r < 2 ** n; r++) {
    const val: Record<string, boolean> = {}
    vars.forEach((name, j) => {
      val[name] = ((r >> (n - 1 - j)) & 1) === 0
    })
    rows.push(val)
  }
  return rows
}

export interface TruthTable {
  vars: string[]
  rows: { valuation: Valuation; values: boolean[] }[]
}

/** The joint truth table of several formulas, over the union of their variables. */
export function truthTable(formulas: readonly Formula[]): TruthTable {
  const vars = variables(...formulas)
  return { vars, rows: valuations(vars).map((valuation) => ({ valuation, values: formulas.map((f) => evaluate(f, valuation)) })) }
}

export const isTautology = (f: Formula) => valuations(variables(f)).every((val) => evaluate(f, val))
export const isSatisfiable = (f: Formula) => valuations(variables(f)).some((val) => evaluate(f, val))
export const isContradiction = (f: Formula) => !isSatisfiable(f)

/** Logical equivalence: a and b have the same truth value under every valuation. */
export function equivalent(a: Formula, b: Formula): boolean {
  return valuations(variables(a, b)).every((val) => evaluate(a, val) === evaluate(b, val))
}

/**
 * Logical consequence Γ ⊨ φ: every valuation that makes all premises true makes the conclusion true.
 * Returns the valuations that refute it (premises true, conclusion false); empty iff valid.
 */
export function counterexamples(premises: readonly Formula[], conclusion: Formula): Valuation[] {
  return valuations(variables(...premises, conclusion)).filter((val) => premises.every((p) => evaluate(p, val)) && !evaluate(conclusion, val))
}

export const entails = (premises: readonly Formula[], conclusion: Formula) => counterexamples(premises, conclusion).length === 0

// ───────────────────────── transformations ─────────────────────────

/**
 * Negation normal form: an equivalent formula built from literals with ∧ and ∨ only,
 * obtained by eliminating → and ↔ and pushing ¬ inward with De Morgan's laws.
 * ↔ is expanded as (a ∧ b) ∨ (¬a ∧ ¬b), and its negation as (a ∧ ¬b) ∨ (¬a ∧ b).
 */
export function nnf(f: Formula): Formula {
  return pos(f)
  function pos(g: Formula): Formula {
    switch (g.kind) {
      case 'var':
      case 'const':
        return g
      case 'not':
        return neg(g.arg)
      case 'and':
        return and(pos(g.left), pos(g.right))
      case 'or':
        return or(pos(g.left), pos(g.right))
      case 'implies':
        return or(neg(g.left), pos(g.right))
      case 'iff':
        return or(and(pos(g.left), pos(g.right)), and(neg(g.left), neg(g.right)))
    }
  }
  /** NNF of ¬g. */
  function neg(g: Formula): Formula {
    switch (g.kind) {
      case 'var':
        return not(g)
      case 'const':
        return g.value ? BOT : TOP
      case 'not':
        return pos(g.arg)
      case 'and':
        return or(neg(g.left), neg(g.right))
      case 'or':
        return and(neg(g.left), neg(g.right))
      case 'implies':
        return and(pos(g.left), neg(g.right))
      case 'iff':
        return or(and(pos(g.left), neg(g.right)), and(neg(g.left), pos(g.right)))
    }
  }
}

/** The negation of f, simplified to negation normal form: the result of "pushing ¬ inward". */
export const negate = (f: Formula) => nnf(not(f))

// ───────────────────────── printing ─────────────────────────

const TEX_OP: Record<BinaryOp, string> = { and: '\\land', or: '\\lor', implies: '\\to', iff: '\\leftrightarrow' }
const TEXT_OP: Record<BinaryOp, string> = { and: '∧', or: '∨', implies: '→', iff: '↔' }

/**
 * Print with the conventions of the text: a binary subformula is parenthesised unless it is the
 * left operand of the same ∧ or ∨ (a chain p ∧ q ∧ r), so mixed connectives are always explicit
 * and parsing the output gives back the same tree.
 */
function print(f: Formula, op: Record<BinaryOp, string>, neg: string, top: string, bot: string, sep: string, name: (s: string) => string): string {
  const go = (g: Formula, parent: BinaryOp | 'not' | null, leftOperand = false): string => {
    switch (g.kind) {
      case 'var':
        return name(g.name)
      case 'const':
        return g.value ? top : bot
      case 'not':
        return neg + go(g.arg, 'not')
      default: {
        const s = `${go(g.left, g.kind, true)}${sep}${op[g.kind]}${sep}${go(g.right, g.kind)}`
        const bare = parent === null || (leftOperand && parent === g.kind && (g.kind === 'and' || g.kind === 'or'))
        return bare ? s : `(${s})`
      }
    }
  }
  return go(f, null)
}

/** TeX; a variable name longer than one letter is set as a word, \mathit{rain}. */
export const toTex = (f: Formula) => print(f, TEX_OP, '\\lnot ', '\\top', '\\bot', ' ', (s) => (s.length > 1 ? `\\mathit{${s.replace(/_/g, '\\_')}}` : s))
export const toText = (f: Formula) => print(f, TEXT_OP, '¬', '⊤', '⊥', ' ', (s) => s)
