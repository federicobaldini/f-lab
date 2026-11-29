/**
 * Schwarz–Christoffel maps from the disc onto polygons:
 *   f(z) = A + C ∫₀^z Π_k (1 − w/z_k)^{α_k − 1} dw,
 * with interior angles α_k π at the vertices and prevertices z_k = e^{iθ_k}. The parameter problem
 * (find θ_k so that the side lengths match) is solved by a damped Newton iteration with a finite-
 * difference Jacobian, as in SCPACK (Trefethen 1980). Pure logic, no Vue.
 */
import { abs, add, arg, c, type C, div, exp, fromPolar, log, mul, ONE, scale, sub } from '@/numerics/complex'
import { gaussLegendre } from '@/numerics/quadrature'

// ── polygons ────────────────────────────────────────────────────────────────

export const signedArea = (v: readonly C[]) => v.reduce((s, p, k) => { const q = v[(k + 1) % v.length]!; return s + (p.re * q.im - q.re * p.im) / 2 }, 0)

/** Counter-clockwise copy of the polygon. */
export const ccw = (v: readonly C[]): C[] => (signedArea(v) < 0 ? [...v].reverse() : [...v])

/** Interior angles divided by π, for a counter-clockwise simple polygon: α_k ∈ (0, 2), Σ α_k = n − 2. */
export function interiorAngles(v: readonly C[]): number[] {
  const n = v.length
  return v.map((p, k) => {
    const next = sub(v[(k + 1) % n]!, p)
    const prev = sub(v[(k + n - 1) % n]!, p)
    let t = arg(div(prev, next)) // angle from next to prev, counter-clockwise
    if (t <= 0) t += 2 * Math.PI
    return t / Math.PI
  })
}

function segmentsIntersect(a: C, b: C, p: C, q: C): boolean {
  const cross = (o: C, u: C, w: C) => (u.re - o.re) * (w.im - o.im) - (u.im - o.im) * (w.re - o.re)
  const d1 = cross(p, q, a)
  const d2 = cross(p, q, b)
  const d3 = cross(a, b, p)
  const d4 = cross(a, b, q)
  return d1 * d2 < 0 && d3 * d4 < 0
}

/** No two non-adjacent edges cross, and no vertex angle is degenerate. */
export function isSimple(v: readonly C[]): boolean {
  const n = v.length
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (j === i + 1 || (i === 0 && j === n - 1)) continue
      if (segmentsIntersect(v[i]!, v[(i + 1) % n]!, v[j]!, v[(j + 1) % n]!)) return false
    }
  }
  const a = interiorAngles(ccw(v))
  return a.every((x) => x > 0.03 && x < 1.97) && Math.abs(a.reduce((s, x) => s + x, 0) - (n - 2)) < 1e-6
}

// ── the SC integral ─────────────────────────────────────────────────────────

/** The SC integrand Π (1 − w/z_k)^{α_k − 1} (principal powers; 1 − w/z_k has positive real part for |w| < 1). */
export function integrand(z: readonly C[], alpha: readonly number[], w: C): C {
  let s = c(0, 0)
  for (let k = 0; k < z.length; k++) s = add(s, scale(log(sub(ONE, div(w, z[k]!))), alpha[k]! - 1))
  return exp(s)
}

const GL64 = gaussLegendre(64)
const GL8 = gaussLegendre(8)

/**
 * F(z_k) = ∫₀^{z_k} integrand along the radius, with the endpoint singularity (1 − u)^{β}, β = α_k − 1,
 * removed by the substitution w = z_k(1 − v^q), q = 1/(β + 1): then dw ∝ v^{q−1} dv and
 * (1 − w/z_k)^β = v^{qβ}, so the product is v^{q(β+1) − 1} = v⁰.
 */
export function vertexIntegral(z: readonly C[], alpha: readonly number[], k: number): C {
  const zk = z[k]!
  const beta = alpha[k]! - 1
  const q = 1 / (beta + 1)
  let s = c(0, 0)
  for (let j = 0; j < 64; j++) {
    const v = (GL64.nodes[j]! + 1) / 2
    const u = v ** q
    const w = scale(zk, 1 - u)
    // integrand without the k-th factor, times (1 − w/z_k)^β → u^β, times dw = −z_k du, du = q v^{q−1} dv
    let rest = c(0, 0)
    for (let m = 0; m < z.length; m++) if (m !== k) rest = add(rest, scale(log(sub(ONE, div(w, z[m]!))), alpha[m]! - 1))
    // u^β · q v^{q−1} = q v^{qβ + q − 1} = q
    s = add(s, scale(exp(rest), (GL64.weights[j]! / 2) * q))
  }
  // ∫₀^{z_k} … dw with w running from 0 (u = 1, v = 1) to z_k (u = 0, v = 0): dw = −z_k du, orientation flips the sign back
  return mul(zk, s)
}

/** ∫ from a to b of the integrand along the segment (8-point Gauss–Legendre; a, b well inside 𝔻). */
export function segmentIntegral(z: readonly C[], alpha: readonly number[], a: C, b: C): C {
  const h = sub(b, a)
  let s = c(0, 0)
  for (let j = 0; j < 8; j++) s = add(s, scale(integrand(z, alpha, add(a, scale(h, (GL8.nodes[j]! + 1) / 2))), GL8.weights[j]! / 2))
  return mul(h, s)
}

// ── parameter problem ───────────────────────────────────────────────────────

export interface SCMap {
  prevertices: C[]
  theta: number[]
  alpha: number[]
  A: C
  C: C
  /** Max relative side-length error after solving. */
  residual: number
  iterations: number
}

/**
 * θ from the unknowns y (length n − 3): θ_0 = 0, θ_{n−2} = 2π(n − 2)/n, θ_{n−1} = 2π(n − 1)/n are fixed
 * (three boundary points fix the automorphism of 𝔻); the gaps between θ_0 … θ_{n−2} are a softmax of (y, 0).
 */
export function thetaFromY(y: readonly number[], n: number): number[] {
  const span = (2 * Math.PI * (n - 2)) / n
  const e = [...y, 0].map(Math.exp)
  const tot = e.reduce((s, x) => s + x, 0)
  const theta = [0]
  for (let k = 0; k < n - 2; k++) theta.push(theta[k]! + (span * e[k]!) / tot)
  theta.push((2 * Math.PI * (n - 1)) / n)
  return theta
}

function residuals(y: readonly number[], v: readonly C[], alpha: readonly number[]): number[] {
  const n = v.length
  const z = thetaFromY(y, n).map((t) => fromPolar(1, t))
  const F = z.map((_, k) => vertexIntegral(z, alpha, k))
  const side = (k: number) => abs(sub(F[(k + 1) % n]!, F[k]!))
  const target = (k: number) => abs(sub(v[(k + 1) % n]!, v[k]!))
  const out: number[] = []
  for (let k = 1; k <= n - 3; k++) out.push(Math.log(side(k) / side(0)) - Math.log(target(k) / target(0)))
  return out
}

function solveLinear(J: number[][], r: number[]): number[] {
  const n = r.length
  const M = J.map((row, i) => [...row, r[i]!])
  for (let i = 0; i < n; i++) {
    let p = i
    for (let k = i + 1; k < n; k++) if (Math.abs(M[k]![i]!) > Math.abs(M[p]![i]!)) p = k
    ;[M[i], M[p]] = [M[p]!, M[i]!]
    const piv = M[i]![i]!
    if (Math.abs(piv) < 1e-14) return Array(n).fill(0)
    for (let k = i + 1; k < n; k++) {
      const f = M[k]![i]! / piv
      for (let j = i; j <= n; j++) M[k]![j]! -= f * M[i]![j]!
    }
  }
  const x = Array(n).fill(0)
  for (let i = n - 1; i >= 0; i--) {
    let s = M[i]![n]!
    for (let j = i + 1; j < n; j++) s -= M[i]![j]! * x[j]!
    x[i] = s / M[i]![i]!
  }
  return x
}

/** Solve the parameter problem for a counter-clockwise simple polygon and return the map. */
export function solveSC(vertices: readonly C[], maxIter = 40): SCMap {
  const v = ccw(vertices)
  const n = v.length
  const alpha = interiorAngles(v)
  let y = Array(n - 3).fill(0)
  const norm = (r: number[]) => Math.max(0, ...r.map(Math.abs))
  let r = residuals(y, v, alpha)
  let it = 0
  for (; it < maxIter && norm(r) > 1e-11 && n > 3; it++) {
    const h = 1e-7
    const J = r.map(() => Array(n - 3).fill(0))
    for (let j = 0; j < n - 3; j++) {
      const yp = [...y]
      yp[j] += h
      const rp = residuals(yp, v, alpha)
      for (let i = 0; i < n - 3; i++) J[i]![j] = (rp[i]! - r[i]!) / h
    }
    const dy = solveLinear(J, r.map((x) => -x))
    let t = 1
    for (let ls = 0; ls < 20; ls++, t /= 2) {
      const yt = y.map((yi, i) => yi + t * dy[i]!)
      const rt = residuals(yt, v, alpha)
      if (norm(rt) < norm(r)) {
        y = yt
        r = rt
        break
      }
    }
  }
  const theta = thetaFromY(y, n)
  const z = theta.map((t) => fromPolar(1, t))
  const F = z.map((_, k) => vertexIntegral(z, alpha, k))
  const Cc = div(sub(v[1]!, v[0]!), sub(F[1]!, F[0]!))
  const A = sub(v[0]!, mul(Cc, F[0]!))
  // side-length check on all sides
  let residual = 0
  for (let k = 0; k < n; k++) {
    const img = abs(mul(Cc, sub(F[(k + 1) % n]!, F[k]!)))
    const tgt = abs(sub(v[(k + 1) % n]!, v[k]!))
    residual = Math.max(residual, Math.abs(img - tgt) / tgt)
  }
  return { prevertices: z, theta, alpha, A, C: Cc, residual, iterations: it }
}

/** Images of the vertices: A + C F(z_k). */
export const imageVertices = (m: SCMap): C[] => m.prevertices.map((_, k) => add(m.A, mul(m.C, vertexIntegral(m.prevertices, m.alpha, k))))

/**
 * Image of a polar grid of 𝔻 (circles |z| = r and radii), by marching along each curve with short
 * Gauss–Legendre segments: radii from 0 outward, circles starting from the value on the radius θ = 0.
 */
export function gridImage(m: SCMap, radii = [0.3, 0.5, 0.7, 0.85, 0.94], spokes = 16, steps = 96): { circles: C[][]; rays: C[][] } {
  const { prevertices: z, alpha } = m
  const map = (F: C) => add(m.A, mul(m.C, F))
  const rays: C[][] = []
  for (let s = 0; s < spokes; s++) {
    const t = (2 * Math.PI * s) / spokes
    let F = c(0, 0)
    let prev = c(0, 0)
    const pts = [map(F)]
    const R = 0.985
    for (let j = 1; j <= steps; j++) {
      const w = fromPolar(R * (1 - (1 - j / steps) ** 2), t)
      F = add(F, segmentIntegral(z, alpha, prev, w))
      prev = w
      pts.push(map(F))
    }
    rays.push(pts)
  }
  const circles: C[][] = radii.map((r) => {
    let F = segmentIntegral(z, alpha, c(0, 0), c(r, 0))
    let prev = c(r, 0)
    const pts = [map(F)]
    for (let j = 1; j <= 4 * steps; j++) {
      const w = fromPolar(r, (2 * Math.PI * j) / (4 * steps))
      F = add(F, segmentIntegral(z, alpha, prev, w))
      prev = w
      pts.push(map(F))
    }
    return pts
  })
  return { circles, rays }
}

export interface PolygonPreset {
  id: string
  label: string
  vertices: C[]
}

export const polygonPresets: PolygonPreset[] = [
  { id: 'square', label: 'square', vertices: [c(-1, -1), c(1, -1), c(1, 1), c(-1, 1)] },
  { id: 'rect', label: 'rectangle 2 : 1', vertices: [c(-1.6, -0.8), c(1.6, -0.8), c(1.6, 0.8), c(-1.6, 0.8)] },
  { id: 'L', label: 'L-shape', vertices: [c(-1.2, -1.2), c(1.2, -1.2), c(1.2, 0), c(0, 0), c(0, 1.2), c(-1.2, 1.2)] },
  { id: 'penta', label: 'irregular pentagon', vertices: [c(-1.1, -0.9), c(1.2, -1.1), c(1.5, 0.6), c(0.1, 1.4), c(-1.4, 0.5)] },
]

/** Area centroid of a simple polygon. */
export function centroid(v: readonly C[]): C {
  const A = signedArea(v)
  let x = 0
  let y = 0
  v.forEach((p, k) => {
    const q = v[(k + 1) % v.length]!
    const cr = p.re * q.im - q.re * p.im
    x += (p.re + q.re) * cr
    y += (p.im + q.im) * cr
  })
  return c(x / (6 * A), y / (6 * A))
}

/** f(ζ) for |ζ| < 1 well inside the disc, integrating along the radius. */
export const evalSC = (m: SCMap, zeta: C): C => add(m.A, mul(m.C, segmentIntegral(m.prevertices, m.alpha, c(0, 0), zeta)))

/**
 * Recompose with a disc automorphism so that f(0) = target: solve f(ζ) = target by Newton
 * (f′ = C · integrand), then use the prevertices φ_ζ(z_k), with φ_ζ(z) = (z − ζ)/(1 − ζ̄ z), and refit A, C.
 * Returns the original map if Newton does not converge.
 */
export function recentre(m: SCMap, target: C, vertices: readonly C[]): SCMap {
  let zeta = c(0, 0)
  for (let it = 0; it < 40; it++) {
    const r = sub(evalSC(m, zeta), target)
    if (abs(r) < 1e-12) break
    const d = mul(m.C, integrand(m.prevertices, m.alpha, zeta))
    let step = div(r, d)
    // keep ζ well inside the disc
    while (abs(sub(zeta, step)) > 0.9) step = scale(step, 0.5)
    zeta = sub(zeta, step)
  }
  if (abs(sub(evalSC(m, zeta), target)) > 1e-8) return m
  const conjZ = c(zeta.re, -zeta.im)
  const z = m.prevertices.map((p) => div(sub(p, zeta), sub(ONE, mul(conjZ, p))))
  const theta = z.map((p) => (arg(p) + 2 * Math.PI) % (2 * Math.PI))
  const v = ccw(vertices)
  const n = v.length
  const F = z.map((_, k) => vertexIntegral(z, m.alpha, k))
  const Cc = div(sub(v[1]!, v[0]!), sub(F[1]!, F[0]!))
  const A = sub(v[0]!, mul(Cc, F[0]!))
  let residual = 0
  for (let k = 0; k < n; k++) {
    const img = abs(mul(Cc, sub(F[(k + 1) % n]!, F[k]!)))
    const tgt = abs(sub(v[(k + 1) % n]!, v[k]!))
    residual = Math.max(residual, Math.abs(img - tgt) / tgt)
  }
  return { ...m, prevertices: z, theta, A, C: Cc, residual }
}
