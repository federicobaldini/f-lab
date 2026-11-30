/**
 * Pure logic of the module: no Vue.
 * - Truth-table presets: each proof technique as a valid argument, and two invalid look-alikes.
 * - Conjectures about integers n, scanned over a finite range for counterexamples.
 * - The descent step behind the irrationality of √d: (p, q) ↦ (dq − mp, p − mq) with m = ⌊√d⌋.
 */
import { factorize, isqrt, isPrime } from '@/numerics/integers'
import type { ClaimedPreset } from '@/viz/logic/presets'

// ───────────────────────── proof techniques as valid arguments ─────────────────────────

export const labPresets: ClaimedPreset[] = [
  {
    kind: 'consequence',
    id: 'contraposition',
    label: 'contraposition',
    premises: ['~q -> ~p'],
    conclusion: 'p -> q',
    holds: true,
    note: 'Proving ¬q → ¬p proves p → q: the two fail in the same single row.',
  },
  {
    kind: 'consequence',
    id: 'contradiction',
    label: 'contradiction',
    premises: ['(p & ~q) -> (r & ~r)'],
    conclusion: 'p -> q',
    holds: true,
    note: 'Assume p and ¬q, and derive a contradiction r ∧ ¬r. The premise can only be true when p ∧ ¬q is false, which is p → q.',
  },
  {
    kind: 'consequence',
    id: 'reductio',
    label: 'contradiction (any statement)',
    premises: ['~s -> (r & ~r)'],
    conclusion: 's',
    holds: true,
    note: 'To prove s, assume ¬s and derive a contradiction.',
  },
  {
    kind: 'consequence',
    id: 'no-contradiction',
    label: 'a consequence that is not a contradiction',
    premises: ['(p & ~q) -> r'],
    conclusion: 'p -> q',
    holds: false,
    note: 'Deriving some statement r from p ∧ ¬q proves nothing unless r is known to be false. The marked rows make r true.',
  },
  {
    kind: 'consequence',
    id: 'cases',
    label: 'cases',
    premises: ['p | q', 'p -> r', 'q -> r'],
    conclusion: 'r',
    holds: true,
    note: 'If the cases cover every possibility and each one gives r, then r holds.',
  },
  {
    kind: 'consequence',
    id: 'iff',
    label: 'both directions',
    premises: ['p -> q', 'q -> p'],
    conclusion: 'p <-> q',
    holds: true,
    note: 'An "if and only if" is proved by proving each direction.',
  },
  {
    kind: 'consequence',
    id: 'converse',
    label: 'proving the converse',
    premises: ['q -> p'],
    conclusion: 'p -> q',
    holds: false,
    note: 'A proof of the converse proves nothing about p → q. The marked row has p true and q false.',
  },
]

// ───────────────────────── counterexamples ─────────────────────────

/** TeX for the prime factorisation of n ≥ 2, e.g. 1681 → "41^{2}", 2047 → "23 \cdot 89". */
export function factorTex(n: number): string {
  return factorize(n)
    .map(([p, e]) => (e === 1 ? `${p}` : `${p}^{${e}}`))
    .join(' \\cdot ')
}

/** Is n squarefree (no prime divides it twice)? */
export const isSquarefree = (n: number): boolean => factorize(n).every(([, e]) => e === 1)

export type CellStatus = 'holds' | 'fails' | 'vacuous'

export interface ScanCell {
  n: number
  status: CellStatus
  /** TeX shown when the cell is selected: the computation behind the verdict. */
  detail: string
}

/**
 * A statement ∀n ∈ {from, …, to}: hypothesis(n) → conclusion(n). A statement with no hypothesis has hypothesis
 * true everywhere. `firstCounterexample` is what the text claims, and the tests check it.
 */
export interface Conjecture {
  id: string
  /** Chip label (plain text). */
  label: string
  /** TeX of the statement. */
  tex: string
  from: number
  to: number
  hypothesis: (n: number) => boolean
  conclusion: (n: number) => boolean
  detail: (n: number) => string
  /** True if the text proves the statement for every n (so no counterexample exists anywhere). */
  proved: boolean
  firstCounterexample: number | null
  note: string
}

const primeTex = (k: number) => (isPrime(k) ? `${k}\\text{ is prime}` : k < 2 ? `${k}\\text{ is not prime}` : `${k} = ${factorTex(k)}`)

const always = () => true

/** The conjecture "d | n² → d | n" for a fixed d ≥ 2. It holds for every n exactly when d is squarefree. */
export function divisorConjecture(d: number): Conjecture {
  // The least counterexample: the product of the primes of d, each to the power ⌈e/2⌉.
  const least = isSquarefree(d) ? null : factorize(d).reduce((acc, [p, e]) => acc * p ** Math.ceil(e / 2), 1)
  return {
    id: 'divisor',
    label: 'd | n² ⇒ d | n',
    tex: `\\forall n\\ge1:\\ ${d}\\mid n^2\\ \\Rightarrow\\ ${d}\\mid n`,
    from: 1,
    to: 60,
    hypothesis: (n) => (n * n) % d === 0,
    conclusion: (n) => n % d === 0,
    detail: (n) => `n^2 = ${n * n} = ${d}\\cdot${(n * n) / d}${n % d === 0 ? `,\\ n = ${d}\\cdot${n / d}` : `,\\ n = ${n}\\text{ is not a multiple of }${d}`}`,
    proved: least === null,
    firstCounterexample: least,
    note:
      least === null
        ? `${d} is squarefree, and the statement holds for every n (see the exercises). For d = 2 it is the lemma "n² even ⇒ n even".`
        : `${d} = ${factorize(d)
            .map(([p, e]) => (e === 1 ? `${p}` : `${p}^${e}`))
            .join('·')} is not squarefree, and n = ${least} is a counterexample. The lemma needs a hypothesis on d.`,
  }
}

export const conjectures: Conjecture[] = [
  {
    id: 'euler41',
    label: 'n² + n + 41 is prime',
    tex: '\\forall n\\ge0:\\ n^2+n+41\\text{ is prime}',
    from: 0,
    to: 60,
    hypothesis: always,
    conclusion: (n) => isPrime(n * n + n + 41),
    detail: (n) => `n^2+n+41 = ${primeTex(n * n + n + 41)}`,
    proved: false,
    firstCounterexample: 40,
    note: 'Forty prime values in a row, and then 40² + 40 + 41 = 41². Forty confirmations proved nothing.',
  },
  {
    id: 'mersenne',
    label: 'n prime ⇒ 2ⁿ − 1 prime',
    tex: '\\forall n\\ge1:\\ n\\text{ prime}\\ \\Rightarrow\\ 2^n-1\\text{ is prime}',
    from: 1,
    to: 50,
    hypothesis: isPrime,
    conclusion: (n) => isPrime(2 ** n - 1),
    detail: (n) => `2^{${n}}-1 = ${primeTex(2 ** n - 1)}`,
    proved: false,
    firstCounterexample: 11,
    note: 'True for n = 2, 3, 5, 7 and false for n = 11: 2047 = 23 · 89. Grey cells have n composite, so the implication is vacuously true there.',
  },
  {
    id: 'mersenne-converse',
    label: '2ⁿ − 1 prime ⇒ n prime',
    tex: '\\forall n\\ge1:\\ 2^n-1\\text{ prime}\\ \\Rightarrow\\ n\\text{ is prime}',
    from: 1,
    to: 50,
    hypothesis: (n) => isPrime(2 ** n - 1),
    conclusion: isPrime,
    detail: (n) => `2^{${n}}-1 = ${primeTex(2 ** n - 1)},\\ ${primeTex(n)}`,
    proved: true,
    firstCounterexample: null,
    note: 'The converse of the previous statement. It is true for every n, and an exercise below proves it by contraposition. No finite scan could show that.',
  },
  {
    id: 'fermat',
    label: '2^(2ⁿ) + 1 is prime',
    tex: '\\forall n\\ge0:\\ 2^{2^n}+1\\text{ is prime}',
    from: 0,
    to: 5,
    hypothesis: always,
    conclusion: (n) => isPrime(2 ** (2 ** n) + 1),
    detail: (n) => `2^{2^{${n}}}+1 = ${primeTex(2 ** (2 ** n) + 1)}`,
    proved: false,
    firstCounterexample: 5,
    note: 'Prime for n = 0, …, 4 (3, 5, 17, 257, 65537), and 2³² + 1 = 641 · 6700417. Beyond n = 5 the numbers exceed what the figure computes exactly.',
  },
]

/** Evaluate the statement at every n of its range. */
export function scan(c: Conjecture): ScanCell[] {
  const out: ScanCell[] = []
  for (let n = c.from; n <= c.to; n++) {
    const status: CellStatus = !c.hypothesis(n) ? 'vacuous' : c.conclusion(n) ? 'holds' : 'fails'
    out.push({ n, status, detail: c.detail(n) })
  }
  return out
}

export const firstCounterexample = (c: Conjecture): number | null => scan(c).find((cell) => cell.status === 'fails')?.n ?? null

// ───────────────────────── descent for √d ─────────────────────────

/** p² − d q², exact while |p|, |q| < 2²⁶ (the figure stays far below). */
export const norm = (d: number, p: number, q: number) => p * p - d * q * q

/** One descent step (p, q) ↦ (dq − mp, p − mq), m = ⌊√d⌋. If p/q = √d, then p′/q′ = √d with 0 < q′ < q. */
export function descentStep(d: number, p: number, q: number): { p: number; q: number } {
  const m = isqrt(d)
  return { p: d * q - m * p, q: p - m * q }
}

/** The step needs m < p/q < m + 1, which is what makes 0 < q′ < q. */
export const inWindow = (d: number, p: number, q: number) => {
  const m = isqrt(d)
  return q > 0 && m * q < p && p < (m + 1) * q
}

export interface DescentRow {
  p: number
  q: number
  norm: number
}

export type DescentStop = 'below' | 'above' | 'equal' | 'limit'

/**
 * Apply the step while p/q stays strictly between m and m + 1. The denominators then decrease strictly, so the loop
 * ends; `stop` says where the last fraction p/q lies: at most m ('below' or, for p/q = m exactly, 'equal'), at least
 * m + 1 ('above'), or 'limit' if maxSteps was reached (it is not, for the inputs the figure allows).
 */
export function descent(d: number, p: number, q: number, maxSteps = 200): { rows: DescentRow[]; stop: DescentStop } {
  if (!Number.isInteger(d) || d < 2) throw new RangeError('descent expects an integer d ≥ 2')
  if (!Number.isInteger(p) || !Number.isInteger(q) || q < 1 || p < 0) throw new RangeError('descent expects integers p ≥ 0 and q ≥ 1')
  const m = isqrt(d)
  const rows: DescentRow[] = [{ p, q, norm: norm(d, p, q) }]
  for (let k = 0; k < maxSteps; k++) {
    if (!inWindow(d, p, q)) {
      const stop: DescentStop = p === m * q ? 'equal' : p < m * q ? 'below' : 'above'
      return { rows, stop }
    }
    ;({ p, q } = descentStep(d, p, q))
    rows.push({ p, q, norm: norm(d, p, q) })
  }
  return { rows, stop: 'limit' }
}

/** The factor the norm is multiplied by at each step: p′² − dq′² = −(d − m²)(p² − dq²). */
export const normFactor = (d: number) => -(d - isqrt(d) ** 2)

export interface DescentPreset {
  d: number
  p: number
  q: number
}

export const descentPresets: DescentPreset[] = [
  { d: 2, p: 99, q: 70 },
  { d: 2, p: 17, q: 12 },
  { d: 3, p: 97, q: 56 },
  { d: 5, p: 161, q: 72 },
  { d: 4, p: 6, q: 3 },
]
