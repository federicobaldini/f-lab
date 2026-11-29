/**
 * Zoom presets (smooth, corner, cusp, oscillating, nowhere differentiable), Takagi's function with its
 * dyadic slopes, Weierstrass' function, and Darboux's theorem for f(x) = x² sin(1/x).
 */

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

/**
 * Slopes of T over the dyadic intervals [k/2^n, (k+1)/2^n] containing x, n = 0..nMax.
 * Each equals Σ_{m<n} (±1), so consecutive slopes differ by exactly ±1 and cannot converge.
 */
export function dyadicSlopes(x: number, nMax: number): number[] {
  const out: number[] = []
  for (let n = 0; n <= nMax; n++) {
    const w = 2 ** -n
    const u = Math.floor(x / w) * w
    out.push((takagi(u + w) - takagi(u)) / w)
  }
  return out
}

/** Weierstrass' function W(x) = Σ a^n cos(b^n π x) (nowhere differentiable when 0 < a < 1, ab ≥ 1 — Hardy). */
export function weierstrass(x: number, a = 0.5, b = 3, terms = 32): number {
  let s = 0
  let amp = 1
  let freq = Math.PI
  for (let n = 0; n < terms; n++) {
    s += amp * Math.cos(freq * x)
    amp *= a
    freq *= b
  }
  return s
}

export const xSquaredSin = (x: number) => (x === 0 ? 0 : x * x * Math.sin(1 / x))
/** Its derivative: 2x sin(1/x) − cos(1/x) for x ≠ 0, and 0 at 0 (from the definition). */
export const xSquaredSinPrime = (x: number) => (x === 0 ? 0 : 2 * x * Math.sin(1 / x) - Math.cos(1 / x))

export interface ZoomPreset {
  id: string
  tex: string
  f: (x: number) => number
  /** Exact derivative where it exists; null where it does not. */
  derivative: (x: number) => number | null
  x0: number
  note: string
}

export const zoomPresets: ZoomPreset[] = [
  { id: 'sin', tex: '\\sin x', f: Math.sin, derivative: Math.cos, x0: 1, note: 'Smooth: zooming in, the graph becomes indistinguishable from its tangent line.' },
  { id: 'abs', tex: '|x|', f: Math.abs, derivative: (x) => (x === 0 ? null : Math.sign(x)), x0: 0, note: 'At 0 the corner survives every zoom: the one-sided slopes are −1 and 1.' },
  { id: 'cbrt', tex: '\\sqrt[3]{x}', f: Math.cbrt, derivative: (x) => (x === 0 ? null : 1 / (3 * Math.cbrt(x) ** 2)), x0: 0, note: 'At 0 the graph straightens to a vertical line: the difference quotient h^{−2/3} → ∞.' },
  { id: 'x2sin', tex: 'x^2\\sin(1/x)', f: xSquaredSin, derivative: xSquaredSinPrime, x0: 0, note: 'Differentiable at 0 with f′(0) = 0 (squeezed between ±x²), although f′ itself is discontinuous there.' },
  { id: 'takagi', tex: '\\text{Takagi } T', f: takagi, derivative: () => null, x0: 1 / 3, note: 'Continuous, nowhere differentiable: it stays rough at every scale. Dyadic slopes change by ±1 at each level.' },
  { id: 'weierstrass', tex: '\\textstyle\\sum 2^{-n}\\cos(3^n\\pi x)', f: (x) => weierstrass(x), derivative: () => null, x0: 0.3, note: 'Weierstrass-type function with a = 1/2, b = 3 (ab = 3/2 ≥ 1): nowhere differentiable by Hardy’s theorem.' },
]

/** Roots of g(x) = c in [a, b], located by sign changes on a uniform grid and refined by bisection. */
export function solveOnGrid(g: (x: number) => number, c: number, a: number, b: number, grid = 20_000): number[] {
  const roots: number[] = []
  const h = (b - a) / grid
  let x0 = a
  let v0 = g(a) - c
  for (let i = 1; i <= grid; i++) {
    const x1 = a + i * h
    const v1 = g(x1) - c
    if (v0 === 0) roots.push(x0)
    else if (v0 * v1 < 0) {
      let lo = x0
      let hi = x1
      for (let k = 0; k < 60; k++) {
        const mid = (lo + hi) / 2
        if ((g(mid) - c) * v0 < 0) hi = mid
        else lo = mid
      }
      roots.push((lo + hi) / 2)
    }
    x0 = x1
    v0 = v1
  }
  return roots
}

/** Stolz's counterexample to L'Hôpital as x → ∞: f = x + sin x cos x, g = e^{sin x} f. */
export const stolzF = (x: number) => x + Math.sin(x) * Math.cos(x)
export const stolzG = (x: number) => Math.exp(Math.sin(x)) * stolzF(x)
export const stolzFPrime = (x: number) => 2 * Math.cos(x) ** 2
export const stolzGPrime = (x: number) => Math.exp(Math.sin(x)) * Math.cos(x) * (stolzF(x) + 2 * Math.cos(x))
