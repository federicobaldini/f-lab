/**
 * Sup norm on an interval, ‖g‖∞ = sup_{[a,b]} |g|, estimated by dense sampling followed by
 * golden-section refinement around the best samples. A lower estimate of the true sup (exact up
 * to the refinement tolerance when the maximiser is not narrower than the grid spacing).
 */
export function supNorm(g: (x: number) => number, a: number, b: number, samples = 2000): { value: number; at: number } {
  const h = (b - a) / samples
  const vals: [number, number][] = []
  for (let i = 0; i <= samples; i++) {
    const x = a + i * h
    const v = Math.abs(g(x))
    if (Number.isFinite(v)) vals.push([v, x])
  }
  vals.sort((p, q) => q[0] - p[0])
  let best = vals[0] ?? [NaN, a]
  for (const [, x0] of vals.slice(0, 5)) {
    // Golden-section search for a local max of |g| on [x0 − h, x0 + h] ∩ [a, b].
    let lo = Math.max(a, x0 - h)
    let hi = Math.min(b, x0 + h)
    const r = (Math.sqrt(5) - 1) / 2
    for (let k = 0; k < 60; k++) {
      const m1 = hi - r * (hi - lo)
      const m2 = lo + r * (hi - lo)
      if (Math.abs(g(m1)) >= Math.abs(g(m2))) hi = m2
      else lo = m1
    }
    const x = (lo + hi) / 2
    const v = Math.abs(g(x))
    if (v > best[0]) best = [v, x]
  }
  return { value: best[0], at: best[1] }
}

/** ‖f − g‖∞ on [a, b]. */
export const supDistance = (f: (x: number) => number, g: (x: number) => number, a: number, b: number, samples = 2000) =>
  supNorm((x) => f(x) - g(x), a, b, samples)
