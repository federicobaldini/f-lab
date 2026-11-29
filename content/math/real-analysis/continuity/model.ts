/**
 * The largest δ in the ε–δ definition (numerically, with exact formulas where known),
 * its profile over the domain (uniform continuity), and Thomae's function.
 */

export interface FunctionPreset {
  id: string
  tex: string
  f: (x: number) => number
  domain: [number, number]
  /** y-range for plots */
  view: [number, number]
  /** Exact largest δ(ε, x0) on the domain, if known (Infinity = every δ works). */
  exactDelta?: (x0: number, eps: number) => number
  continuous: boolean
  uniformlyContinuous: boolean
  /** Why (shown under the figure). */
  why: string
}

const sinInv = (x: number) => (x === 0 ? 0 : Math.sin(1 / x))

export const presets: FunctionPreset[] = [
  {
    id: 'square',
    tex: 'x^2 \\text{ on } [-2,2]',
    f: (x) => x * x,
    domain: [-2, 2],
    view: [-0.5, 4.5],
    exactDelta: (x0, eps) => Math.sqrt(x0 * x0 + eps) - Math.abs(x0),
    continuous: true,
    uniformlyContinuous: true,
    why: 'Continuous on a compact interval, hence uniformly continuous (Heine–Cantor). On all of ℝ it would not be: δ(ε, x₀) ≈ ε/(2|x₀|) → 0.',
  },
  {
    id: 'sqrt',
    tex: '\\sqrt{x} \\text{ on } [0,4]',
    f: (x) => Math.sqrt(Math.max(0, x)),
    domain: [0, 4],
    view: [-0.3, 2.3],
    exactDelta: (x0, eps) => {
      const r = Math.sqrt(x0)
      const right = 2 * eps * r + eps * eps
      const left = r >= eps ? 2 * eps * r - eps * eps : Infinity
      const toRightEnd = 4 - x0 // beyond the domain nothing can fail
      return Math.min(left, right > toRightEnd ? Infinity : right)
    },
    continuous: true,
    uniformlyContinuous: true,
    why: 'Uniformly continuous (δ ≥ ε² everywhere) but not Lipschitz: near 0 the graph is vertical.',
  },
  {
    id: 'reciprocal',
    tex: '1/x \\text{ on } (0,2]',
    f: (x) => 1 / x,
    domain: [1e-3, 2],
    view: [-0.5, 10],
    exactDelta: (x0, eps) => (eps * x0 * x0) / (1 + eps * x0),
    continuous: true,
    uniformlyContinuous: false,
    why: 'Continuous at every point, but δ(ε, x₀) = εx₀²/(1 + εx₀) → 0 as x₀ → 0: no single δ works for the whole domain.',
  },
  {
    id: 'xsin',
    tex: 'x\\sin(1/x) \\text{ on } [-1,1]',
    f: (x) => x * sinInv(x),
    domain: [-1, 1],
    view: [-0.4, 1],
    continuous: true,
    uniformlyContinuous: true,
    why: 'Continuous also at 0 (|f(x)| ≤ |x|), hence uniformly continuous on the compact [−1, 1], although it oscillates infinitely often near 0.',
  },
  {
    id: 'sin-inv',
    tex: '\\sin(1/x),\\ f(0) = 0',
    f: sinInv,
    domain: [-1, 1],
    view: [-1.3, 1.3],
    continuous: false,
    uniformlyContinuous: false,
    why: 'Discontinuous at 0 (an essential discontinuity): for ε < 1 no δ works at x₀ = 0. Elsewhere continuous, but δ → 0 near 0.',
  },
  {
    id: 'sign',
    tex: '\\operatorname{sgn} x',
    f: (x) => Math.sign(x),
    domain: [-1, 1],
    view: [-1.4, 1.4],
    // Values are −1, 0, 1. At x0 = 0 the nearby values differ by 1; at x0 ≠ 0, crossing 0 changes f by 1 or 2.
    exactDelta: (x0, eps) => (x0 === 0 ? (eps > 1 ? Infinity : 0) : eps > 2 ? Infinity : Math.abs(x0)),
    continuous: false,
    uniformlyContinuous: false,
    why: 'A jump discontinuity at 0: for ε ≤ 1 no δ works there.',
  },
]

/**
 * Largest δ ≤ ∞ such that |f(x) − f(x0)| < ε for all x in the domain with |x − x0| < δ,
 * found by scanning a grid of `grid` steps over the domain and refining the first failure by bisection.
 * Grid-based: a failure narrower than one grid step can be missed.
 */
export function numericDelta(f: (x: number) => number, x0: number, eps: number, domain: [number, number], grid = 200_000): number {
  const [a, b] = domain
  const y0 = f(x0)
  const h = (b - a) / grid
  const fails = (x: number) => !(Math.abs(f(x) - y0) < eps)
  let best = Infinity
  for (const dir of [-1, 1] as const) {
    let good = x0
    for (let x = x0 + dir * h; dir < 0 ? x >= a : x <= b; x += dir * h) {
      if (Math.abs(x - x0) >= best) break
      if (fails(x)) {
        let lo = good
        let hi = x
        for (let k = 0; k < 60; k++) {
          const mid = (lo + hi) / 2
          if (fails(mid)) hi = mid
          else lo = mid
        }
        best = Math.min(best, Math.abs(hi - x0))
        break
      }
      good = x
    }
  }
  return best
}

/** δ(ε, x0) over a grid of x0 in the domain (for the uniform-continuity profile). */
export function deltaProfile(p: FunctionPreset, eps: number, points = 120): [number, number][] {
  const [a, b] = p.domain
  const out: [number, number][] = []
  for (let i = 0; i <= points; i++) {
    const x0 = a + ((b - a) * i) / points
    const d = p.exactDelta ? p.exactDelta(x0, eps) : numericDelta(p.f, x0, eps, p.domain, 20_000)
    out.push([x0, d])
  }
  return out
}

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b))

/** All reduced fractions p/q in [0, 1] with q ≤ Q, as [p/q, 1/q] (Thomae's function values). */
export function thomaePoints(Q: number): [number, number][] {
  const out: [number, number][] = [
    [0, 1],
    [1, 1],
  ]
  for (let q = 2; q <= Q; q++) for (let p = 1; p < q; p++) if (gcd(p, q) === 1) out.push([p / q, 1 / q])
  return out
}

/**
 * For irrational x0 and ε > 0: the largest δ with T(x) < ε on (x0 − δ, x0 + δ), i.e. the distance from x0
 * to the nearest rational p/q with 1/q ≥ ε (there are finitely many in [0, 1]).
 */
export function thomaeDelta(x0: number, eps: number): { delta: number; nearest: [number, number] } {
  const Q = Math.floor(1 / eps + 1e-12)
  let delta = Infinity
  let nearest: [number, number] = [0, 1]
  for (let q = 1; q <= Q; q++) {
    for (const p of [Math.floor(q * x0), Math.ceil(q * x0)]) {
      const d = Math.abs(x0 - p / q)
      if (d < delta) {
        delta = d
        nearest = [p, q]
      }
    }
  }
  return { delta, nearest }
}
