/**
 * Quadrature and winding numbers along polygonal paths in ℂ.
 */
import { add, arg, c, type C, div, mul, scale, sub } from './complex'

export interface GaussRule {
  nodes: Float64Array
  weights: Float64Array
}

const ruleCache = new Map<number, GaussRule>()

/**
 * n-point Gauss–Legendre rule on [−1, 1] (exact for polynomials of degree ≤ 2n − 1).
 * Nodes are found by Newton iteration on P_n from the Chebyshev-like initial guess
 * cos(π(k − ¼)/(n + ½)); accurate to machine precision for n ≲ 100.
 */
export function gaussLegendre(n: number): GaussRule {
  const cached = ruleCache.get(n)
  if (cached) return cached
  const nodes = new Float64Array(n)
  const weights = new Float64Array(n)
  for (let k = 1; k <= Math.ceil(n / 2); k++) {
    let x = Math.cos((Math.PI * (k - 0.25)) / (n + 0.5))
    let dp = 0
    for (let it = 0; it < 100; it++) {
      let p0 = 1
      let p1 = x
      for (let j = 2; j <= n; j++) {
        const p2 = ((2 * j - 1) * x * p1 - (j - 1) * p0) / j
        p0 = p1
        p1 = p2
      }
      dp = (n * (x * p1 - p0)) / (x * x - 1)
      const dx = p1 / dp
      x -= dx
      if (Math.abs(dx) < 1e-16) break
    }
    if (n === 1) {
      x = 0
      dp = 1
    }
    const w = 2 / ((1 - x * x) * dp * dp)
    nodes[k - 1] = -x
    nodes[n - k] = x
    weights[k - 1] = w
    weights[n - k] = w
  }
  if (n === 1) weights[0] = 2
  const rule = { nodes, weights }
  ruleCache.set(n, rule)
  return rule
}

export interface PathIntegral {
  value: C
  /** Running integral ∫_{γ|[0,t]} f dz sampled at the end of each sub-interval (starts at 0). */
  trace: C[]
}

/**
 * ∮_γ f(z) dz over the closed polygon with the given vertices (traversed in order,
 * last vertex joined back to the first), using composite Gauss–Legendre quadrature.
 */
export function integrateClosedPolygon(
  f: (z: C) => C,
  vertices: readonly C[],
  { subdivisions = 48, order = 8 }: { subdivisions?: number; order?: number } = {},
): PathIntegral {
  const { nodes, weights } = gaussLegendre(order)
  let total = c()
  const trace: C[] = [total]
  const n = vertices.length
  for (let e = 0; e < n; e++) {
    const a = vertices[e]!
    const b = vertices[(e + 1) % n]!
    const h = scale(sub(b, a), 1 / subdivisions)
    for (let s = 0; s < subdivisions; s++) {
      const mid = add(a, scale(h, s + 0.5))
      let acc = c()
      for (let q = 0; q < order; q++) acc = add(acc, scale(f(add(mid, scale(h, nodes[q]! / 2))), weights[q]!))
      // dz = h/2 · dξ on [−1, 1]
      total = add(total, mul(acc, scale(h, 0.5)))
      trace.push(total)
    }
  }
  return { value: total, trace }
}

/**
 * Winding number n(γ, a) of a closed polygon around a ∉ γ*, computed exactly as
 * (1/2π) Σ Arg((v_{k+1} − a)/(v_k − a)): each edge subtends an angle in (−π, π).
 */
export function windingNumberPolygon(vertices: readonly C[], a: C): number {
  let total = 0
  const n = vertices.length
  for (let k = 0; k < n; k++) {
    total += arg(div(sub(vertices[(k + 1) % n]!, a), sub(vertices[k]!, a)))
  }
  return Math.round(total / (2 * Math.PI))
}

/** Euclidean distance from a point to the polygon's trace γ*. */
export function distanceToPolygon(vertices: readonly C[], p: C): number {
  let best = Infinity
  const n = vertices.length
  for (let k = 0; k < n; k++) {
    const a = vertices[k]!
    const b = vertices[(k + 1) % n]!
    const ab = sub(b, a)
    const len2 = ab.re * ab.re + ab.im * ab.im
    const t = len2 === 0 ? 0 : Math.max(0, Math.min(1, ((p.re - a.re) * ab.re + (p.im - a.im) * ab.im) / len2))
    const q = add(a, scale(ab, t))
    best = Math.min(best, Math.hypot(p.re - q.re, p.im - q.im))
  }
  return best
}

/**
 * ∫_a^b f(x) dx for real f by composite Gauss–Legendre quadrature (`panels` equal sub-intervals,
 * `order` nodes each). Exact for polynomials of degree ≤ 2·order − 1 on each panel.
 */
export function integrateReal(f: (x: number) => number, a: number, b: number, { panels = 32, order = 10 }: { panels?: number; order?: number } = {}): number {
  const { nodes, weights } = gaussLegendre(order)
  const h = (b - a) / panels
  let total = 0
  for (let p = 0; p < panels; p++) {
    const mid = a + (p + 0.5) * h
    let acc = 0
    for (let q = 0; q < order; q++) acc += weights[q]! * f(mid + (h / 2) * nodes[q]!)
    total += (acc * h) / 2
  }
  return total
}
