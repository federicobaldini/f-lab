/** Thomae's function T(p/q) = 1/q (lowest terms), T(irrational) = 0 — shared by continuity and integration. */

export const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b))

/** All reduced fractions p/q in [0, 1] with q ≤ Q, as [p/q, 1/q] (Thomae's function values). */
export function thomaePoints(Q: number): [number, number][] {
  const out: [number, number][] = [
    [0, 1],
    [1, 1],
  ]
  for (let q = 2; q <= Q; q++) for (let p = 1; p < q; p++) if (gcd(p, q) === 1) out.push([p / q, 1 / q])
  return out
}
