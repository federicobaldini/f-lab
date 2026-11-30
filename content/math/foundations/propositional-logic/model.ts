/**
 * Pure logic of the module: no Vue.
 * - Truth-table presets (equivalences and arguments) for the shared TruthTableLab, with the verdicts the text claims.
 * - Quantifier order on a finite relation R ⊆ X × Y: the four mixed statements ∀x∃y, ∃y∀x, ∃x∀y, ∀y∃x,
 *   each with the cells that witness it or refute it.
 */
import type { LogicLabPreset } from '@/viz/logic/presets'

// ───────────────────────── truth-table presets ─────────────────────────

/** A lab preset together with the verdict the text claims (equivalent / valid). */
export type ClaimedPreset = LogicLabPreset & { holds: boolean }

export const labPresets: ClaimedPreset[] = [
  {
    kind: 'equivalence',
    id: 'contrapositive',
    label: 'contrapositive',
    left: 'p -> q',
    right: '~q -> ~p',
    holds: true,
    note: 'An implication and its contrapositive have the same truth table: they fail in the same single row, p true and q false.',
  },
  {
    kind: 'equivalence',
    id: 'converse',
    label: 'converse',
    left: 'p -> q',
    right: 'q -> p',
    holds: false,
    note: 'The converse fails in a different row. "Every square is a rectangle" is true; "every rectangle is a square" is not.',
  },
  {
    kind: 'equivalence',
    id: 'material',
    label: '→ as ∨',
    left: 'p -> q',
    right: '~p | q',
    holds: true,
    note: 'Material implication: p → q says only that p is false or q is true. It asserts no causal link.',
  },
  {
    kind: 'equivalence',
    id: 'negated-implication',
    label: '¬(p → q)',
    left: '~(p -> q)',
    right: 'p & ~q',
    holds: true,
    note: 'To refute an implication, exhibit a case where the hypothesis holds and the conclusion fails: a counterexample.',
  },
  {
    kind: 'equivalence',
    id: 'de-morgan',
    label: 'De Morgan',
    left: '~(p & q)',
    right: '~p | ~q',
    holds: true,
    note: 'Negation swaps ∧ and ∨. Try the wrong version ¬p ∧ ¬q on the right to see where it fails.',
  },
  {
    kind: 'equivalence',
    id: 'exportation',
    label: 'two hypotheses',
    left: '(p & q) -> r',
    right: 'p -> (q -> r)',
    holds: true,
    note: 'Assuming two hypotheses at once is the same as assuming them one after the other.',
  },
  {
    kind: 'equivalence',
    id: 'iff',
    label: '↔',
    left: 'p <-> q',
    right: '(p -> q) & (q -> p)',
    holds: true,
    note: 'An "if and only if" is proved in two directions.',
  },
  {
    kind: 'consequence',
    id: 'cases',
    label: 'proof by cases',
    premises: ['p | q', 'p -> r', 'q -> r'],
    conclusion: 'r',
    holds: true,
    note: 'If r follows from each of two cases that cover every possibility, r holds.',
  },
  {
    kind: 'consequence',
    id: 'denying-antecedent',
    label: 'denying the antecedent',
    premises: ['p -> q', '~p'],
    conclusion: '~q',
    holds: false,
    note: 'A fallacy: the marked row has p false and q true.',
  },
]

// ───────────────────────── quantifier order ─────────────────────────

/** A relation on finite sets X = {1,…,m} (rows) and Y = {1,…,n} (columns): R[x][y] is true when R(x, y) holds. */
export type Relation = boolean[][]

export type Pattern = 'AxEy' | 'EyAx' | 'ExAy' | 'AyEx'

export const patterns: { id: Pattern; tex: string; negTex: string; words: string }[] = [
  { id: 'AxEy', tex: '\\forall x\\,\\exists y\\; R(x,y)', negTex: '\\exists x\\,\\forall y\\; \\lnot R(x,y)', words: 'every row contains a marked cell' },
  { id: 'EyAx', tex: '\\exists y\\,\\forall x\\; R(x,y)', negTex: '\\forall y\\,\\exists x\\; \\lnot R(x,y)', words: 'some column is entirely marked' },
  { id: 'ExAy', tex: '\\exists x\\,\\forall y\\; R(x,y)', negTex: '\\forall x\\,\\exists y\\; \\lnot R(x,y)', words: 'some row is entirely marked' },
  { id: 'AyEx', tex: '\\forall y\\,\\exists x\\; R(x,y)', negTex: '\\exists y\\,\\forall x\\; \\lnot R(x,y)', words: 'every column contains a marked cell' },
]

export type Cell = [x: number, y: number]

export interface Explanation {
  holds: boolean
  /** Cells that witness the statement (one per row or column, or a whole line). */
  good: Cell[]
  /** Cells that witness its negation. */
  bad: Cell[]
}

const rows = (R: Relation) => R.length
const cols = (R: Relation) => R[0]?.length ?? 0
const at = (R: Relation, x: number, y: number) => R[x]?.[y] === true
const range = (n: number) => Array.from({ length: n }, (_, i) => i)

/**
 * Decide the statement and say why. For "∀ then ∃" the witnesses are one cell per line, chosen after the line;
 * for "∃ then ∀" a single line must work for everything. A failing statement is explained by the witnesses of
 * its negation, obtained by swapping the quantifiers and negating R.
 */
export function explain(p: Pattern, R: Relation): Explanation {
  const m = rows(R)
  const n = cols(R)
  const transpose = p === 'AyEx' || p === 'EyAx'
  // Work with "lines" = rows (x first) or columns (y first), and "positions" along a line.
  const lines = transpose ? n : m
  const len = transpose ? m : n
  const cell = (line: number, k: number): Cell => (transpose ? [k, line] : [line, k])
  const val = (line: number, k: number) => at(R, ...cell(line, k))

  if (p === 'AxEy' || p === 'AyEx') {
    // ∀ line ∃ position: pick the first marked cell of each line; a line with none refutes it entirely.
    const good: Cell[] = []
    const bad: Cell[] = []
    for (const l of range(lines)) {
      const k = range(len).find((j) => val(l, j))
      if (k === undefined) bad.push(...range(len).map((j) => cell(l, j)))
      else good.push(cell(l, k))
    }
    return { holds: bad.length === 0, good: bad.length === 0 ? good : [], bad }
  }
  // ∃ line ∀ position: a full line witnesses it; otherwise every line has an unmarked cell (the negation).
  const full = range(lines).find((l) => range(len).every((j) => val(l, j)))
  if (full !== undefined) return { holds: true, good: range(len).map((j) => cell(full, j)), bad: [] }
  return { holds: false, good: [], bad: range(lines).map((l) => cell(l, range(len).find((j) => !val(l, j))!)) }
}

export const holds = (p: Pattern, R: Relation) => explain(p, R).holds

export const complement = (R: Relation): Relation => R.map((row) => row.map((b) => !b))

/** Build an m × n relation from a predicate on 1-based x and y. */
export const relationFrom = (m: number, n: number, pred: (x: number, y: number) => boolean): Relation =>
  range(m).map((i) => range(n).map((j) => pred(i + 1, j + 1)))

export interface RelationPreset {
  id: string
  /** TeX label of R(x, y). */
  tex: string
  R: Relation
  /** What the text claims for ∀x∃y and ∃y∀x. */
  claims: Partial<Record<Pattern, boolean>>
  note: string
}

const N = 5
export const relationPresets: RelationPreset[] = [
  {
    id: 'equal',
    tex: 'y = x',
    R: relationFrom(N, N, (x, y) => y === x),
    claims: { AxEy: true, EyAx: false },
    note: 'Every x has a partner y, namely x itself, but the partner depends on x: no single y serves every x.',
  },
  {
    id: 'geq',
    tex: 'y \\ge x',
    R: relationFrom(N, N, (x, y) => y >= x),
    claims: { AxEy: true, EyAx: true },
    note: 'Here one y works for every x: the largest, y = 5. The stronger statement ∃y∀x holds, so the weaker ∀x∃y does too.',
  },
  {
    id: 'gt',
    tex: 'y > x',
    R: relationFrom(N, N, (x, y) => y > x),
    claims: { AxEy: false, EyAx: false },
    note: 'On {1,…,5} the row x = 5 is empty, so ∀x∃y fails. On ℕ, "every n has a larger m" is true, yet no m is larger than every n.',
  },
  {
    id: 'divides',
    tex: 'x \\mid y',
    R: relationFrom(N, N, (x, y) => y % x === 0),
    claims: { AxEy: true, EyAx: false, ExAy: true },
    note: 'x = 1 divides everything, so ∃x∀y holds; y = 5 is a multiple only of 1 and 5, so no column is full.',
  },
  {
    id: 'empty',
    tex: '\\bot',
    R: relationFrom(N, N, () => false),
    claims: { AxEy: false, EyAx: false },
    note: 'No cell is marked: every existential statement fails, and every row and column witnesses a negation.',
  },
]
