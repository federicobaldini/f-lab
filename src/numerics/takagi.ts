/** Takagi's continuous nowhere-differentiable function: shared by differentiation and approximation. */

/** φ_m(x) = 2^{−m} dist(2^m x, ℤ). Takagi T = Σ_{m≥0} φ_m. */
export function takagi(x: number, terms = 56): number {
  let s = 0
  let y = x
  let scale = 1
  for (let m = 0; m < terms; m++) {
    const frac = y - Math.floor(y)
    s += scale * Math.min(frac, 1 - frac)
    y *= 2
    scale /= 2
  }
  return s
}
