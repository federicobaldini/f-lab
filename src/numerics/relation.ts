/**
 * Finite binary relations as boolean matrices. A relation R ⊆ X × Y with X = {1,…,m} and Y = {1,…,n} is stored
 * as an m × n matrix: R[x][y] is true when R(x, y) holds (indices are 0-based). Pure logic, no Vue.
 */

export type Relation = boolean[][]

const range = (n: number) => Array.from({ length: n }, (_, i) => i)

/** Number of rows (the size of X). */
export const rowCount = (R: Relation) => R.length
/** Number of columns (the size of Y). */
export const colCount = (R: Relation) => R[0]?.length ?? 0

/** R(x, y), 0-based; false outside the matrix. */
export const related = (R: Relation, x: number, y: number) => R[x]?.[y] === true

/** Build an m × n relation from a predicate on 1-based x and y. */
export const relationFrom = (m: number, n: number, pred: (x: number, y: number) => boolean): Relation =>
  range(m).map((i) => range(n).map((j) => pred(i + 1, j + 1)))

/** The complement: R(x, y) is replaced by ¬R(x, y). */
export const complement = (R: Relation): Relation => R.map((row) => row.map((b) => !b))

/** A deep copy, so that a preset can be edited without changing it. */
export const copyRelation = (R: Relation): Relation => R.map((row) => [...row])

export const sameRelation = (R: Relation, S: Relation) =>
  R.length === S.length && R.every((row, i) => row.length === S[i]!.length && row.every((b, j) => b === S[i]![j]))

/** All m × n relations, 2^(mn) of them; for exhaustive tests on small sets. */
export function allRelations(m: number, n: number): Relation[] {
  const out: Relation[] = []
  for (let mask = 0; mask < 2 ** (m * n); mask++) out.push(range(m).map((i) => range(n).map((j) => ((mask >> (i * n + j)) & 1) === 1)))
  return out
}
