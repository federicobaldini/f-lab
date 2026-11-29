/**
 * Exact Cantor-set membership for rationals, and the greedy ("creeping") finite subcover
 * of [0, 1] by intervals (x − δ(x), x + δ(x)) with δ(x) = a·x + c.
 */

export interface CantorResult {
  inC: boolean
  /** Ternary digits shown (with the endpoint rewrite …1000… → …0222… applied). */
  digits: number[]
  /** Index (1-based) of the repeating block start, if the expansion is periodic. */
  periodStart?: number
  /** First level n with x ∉ C_n (x lies in a removed open middle third), if any. */
  removedAt?: number
  /** True if x is an endpoint of some interval of some C_n. */
  endpoint: boolean
}

/**
 * Ternary expansion of p/q ∈ [0, 1] by exact integer arithmetic.
 * x ∈ C iff x has an expansion with digits in {0, 2}. The greedy expansion fails this only
 * when a digit 1 appears; if that 1 is the last nonzero digit, x = …1 = …0222… is still in C.
 */
export function cantorMembership(p: number, q: number, maxDigits = 40): CantorResult {
  if (!Number.isInteger(p) || !Number.isInteger(q) || q <= 0 || p < 0 || p > q) throw new RangeError('need integers 0 ≤ p ≤ q, q > 0')
  if (p === q) return { inC: true, digits: Array(Math.min(maxDigits, 8)).fill(2), periodStart: 1, endpoint: true }
  const digits: number[] = []
  const seen = new Map<number, number>() // remainder → digit index where it occurred
  let r = p
  for (let k = 1; k <= 4 * q + 2; k++) {
    if (r === 0) return { inC: true, digits: digits.slice(0, maxDigits), endpoint: true }
    const prev = seen.get(r)
    if (prev !== undefined) return { inC: true, digits: digits.slice(0, maxDigits), periodStart: prev, endpoint: false }
    seen.set(r, k)
    const d = Math.floor((3 * r) / q)
    r = 3 * r - d * q
    if (d === 1) {
      if (r === 0) {
        // …1 (terminating) = …0 2 2 2 …: an endpoint of a removed third, hence in C.
        digits.push(0, 2, 2, 2)
        return { inC: true, digits: digits.slice(0, maxDigits), endpoint: true }
      }
      digits.push(1)
      return { inC: false, digits: digits.slice(0, maxDigits), removedAt: k, endpoint: false }
    }
    digits.push(d)
  }
  return { inC: true, digits: digits.slice(0, maxDigits), endpoint: false }
}

/** The 2^n closed intervals of C_n, as [left, right] pairs. */
export function cantorLevel(n: number): [number, number][] {
  let intervals: [number, number][] = [[0, 1]]
  for (let k = 0; k < n; k++) {
    const next: [number, number][] = []
    for (const [a, b] of intervals) {
      const w = (b - a) / 3
      next.push([a, a + w], [b - w, b])
    }
    intervals = next
  }
  return intervals
}

export interface Subcover {
  /** Centres x_k and radii δ(x_k) of the chosen sets, left to right. */
  sets: { x: number; delta: number }[]
  /** Right ends t_k reached after k sets (t_0 = start). */
  reach: number[]
  /** Whether [start, 1] was covered within the step limit. */
  covered: boolean
}

/**
 * Greedy subcover of [start, 1] by U_x = (x − δ(x), x + δ(x)), δ(x) = a x + c, 0 < a < 1.
 * Given the covered prefix [start, t), the set reaching furthest right that still contains t has
 * centre x = (t + c)/(1 − a) (a supremum: any slightly smaller centre works), giving the recursion
 * t ↦ λ t + μ with λ = (1 + a)/(1 − a), μ = 2c/(1 − a).
 */
export function greedySubcover(a: number, c: number, start = 0, maxSteps = 200): Subcover {
  const sets: { x: number; delta: number }[] = []
  const reach = [start]
  let t = start
  for (let k = 0; k < maxSteps; k++) {
    if (t > 1) return { sets, reach, covered: true }
    const x = (t + c) / (1 - a)
    const delta = a * x + c
    if (x + delta <= t) break // no progress: t = 0 and c = 0
    sets.push({ x, delta })
    t = x + delta
    reach.push(t)
  }
  return { sets, reach, covered: t > 1 }
}
