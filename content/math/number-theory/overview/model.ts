/**
 * The primes up close and from far away: the staircase π(x), the largest gap between consecutive
 * primes, and twin primes. Pure logic, no Vue; the sieve is in @/numerics/primes.
 */

export type Datum = readonly [number, number]

/**
 * The graph of π on [0, X] as a polyline. With at most `maxSteps` primes it is the exact staircase;
 * beyond that, π is sampled at `maxSteps` evenly spaced points (the steps are then below pixel size).
 */
export function staircase(primes: ArrayLike<number>, X: number, maxSteps = 1200): Datum[] {
  let count = 0
  while (count < primes.length && primes[count]! <= X) count++
  const out: Datum[] = [[0, 0]]
  if (count <= maxSteps) {
    for (let k = 0; k < count; k++) {
      const p = primes[k]!
      out.push([p, k], [p, k + 1])
    }
    out.push([X, count])
    return out
  }
  let i = 0
  for (let j = 1; j <= maxSteps; j++) {
    const x = (X * j) / maxSteps
    while (i < count && primes[i]! <= x) i++
    out.push([x, i])
  }
  return out
}

/** The largest gap q − p between consecutive primes p < q ≤ X (first occurrence). */
export function maxGap(primes: ArrayLike<number>, X: number): { gap: number; p: number } {
  let best = { gap: 0, p: 0 }
  for (let k = 1; k < primes.length && primes[k]! <= X; k++) {
    const g = primes[k]! - primes[k - 1]!
    if (g > best.gap) best = { gap: g, p: primes[k - 1]! }
  }
  return best
}

/** Number of twin-prime pairs (p, p + 2) with p + 2 ≤ X. */
export function twinPairs(primes: ArrayLike<number>, X: number): number {
  let n = 0
  for (let k = 1; k < primes.length && primes[k]! <= X; k++) if (primes[k]! - primes[k - 1]! === 2) n++
  return n
}
