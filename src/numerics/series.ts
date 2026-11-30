/** The Euler–Mascheroni constant γ = lim (H_n − log n). */
export const EULER_GAMMA = 0.5772156649015329

/**
 * Partial sums with Neumaier (improved Kahan) compensated summation, so that
 * figures showing slow convergence (e.g. Σ 1/k² → π²/6) are not polluted by
 * rounding error growing like N·ε.
 */
export function partialSums(term: (k: number) => number, count: number, start = 1): Float64Array {
  const out = new Float64Array(count)
  let sum = 0
  let comp = 0
  for (let i = 0; i < count; i++) {
    const x = term(start + i)
    const t = sum + x
    comp += Math.abs(sum) >= Math.abs(x) ? sum - t + x : x - t + sum
    sum = t
    out[i] = sum + comp
  }
  return out
}

/** Σ_{k=start}^{start+count−1} term(k), compensated. */
export function sumTerms(term: (k: number) => number, count: number, start = 1): number {
  return count > 0 ? partialSums(term, count, start)[count - 1]! : 0
}
