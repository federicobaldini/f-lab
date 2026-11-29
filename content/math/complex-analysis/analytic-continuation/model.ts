/**
 * Analytic continuation along a closed path by a chain of function elements (power series on discs).
 * The branch is tracked continuously along the path (path lifting: at each point the value of the
 * multivalued function nearest to the previous one), and at each centre the element is the Taylor
 * series of that branch. Consecutive elements are checked to agree on the overlap of their discs,
 * which is the definition of direct continuation. Pure logic, no Vue.
 *
 * (Computing each element only from the previous truncated series is numerically unstable: rounding
 * errors in the high-order coefficients are amplified geometrically from step to step. See the
 * numerical aside in the text.)
 */
import { laurentCoefficients } from '@/numerics/circle'
import { abs, add, c, type C, fromPolar, log, mul, pow, sqrt, sub } from '@/numerics/complex'

export interface Element {
  center: C
  /** Taylor coefficients at center. */
  coeffs: C[]
  /** Radius of the disc of this element: the distance to the nearest singular point. */
  radius: number
}

export const evalElement = (e: Element, z: C): C => {
  const w = sub(z, e.center)
  let s = c()
  for (let k = e.coeffs.length - 1; k >= 0; k--) s = add(mul(s, w), e.coeffs[k]!)
  return s
}

export type GermId = 'log' | 'sqrt' | 'cbrt' | 'twoPoints'

export interface GermPreset {
  id: GermId
  tex: string
  /** All values of the multivalued function at z (for log: the values with |k| ≤ 6). */
  values: (z: C, a: C, b: C) => C[]
  singular: (a: C, b: C) => C[]
}

const unitRoot = (n: number, k: number) => fromPolar(1, (2 * Math.PI * k) / n)

export const germs: GermPreset[] = [
  {
    id: 'log',
    tex: '\\log z',
    values: (z) => Array.from({ length: 13 }, (_, k) => add(log(z), c(0, 2 * Math.PI * (k - 6)))),
    singular: () => [c()],
  },
  { id: 'sqrt', tex: '\\sqrt z', values: (z) => [sqrt(z), mul(c(-1), sqrt(z))], singular: () => [c()] },
  { id: 'cbrt', tex: 'z^{1/3}', values: (z) => [0, 1, 2].map((k) => mul(pow(z, 1 / 3), unitRoot(3, k))), singular: () => [c()] },
  {
    id: 'twoPoints',
    tex: '\\sqrt{(z-a)(z-b)}',
    values: (z, a, b) => {
      const w = mul(sqrt(sub(z, a)), sqrt(sub(z, b)))
      return [w, mul(c(-1), w)]
    },
    singular: (a, b) => [a, b],
  },
]

export const germById = (id: GermId) => germs.find((g) => g.id === id)!

const nearest = (cands: readonly C[], target: C) => cands.reduce((best, w) => (abs(sub(w, target)) < abs(sub(best, target)) ? w : best))
const distToSet = (z: C, set: readonly C[]) => Math.min(...set.map((s) => abs(sub(z, s))))

/** Path lifting: values along the points, each the candidate nearest to the previous value. */
export function lift(g: GermPreset, a: C, b: C, pts: readonly C[], start: C): C[] {
  const out: C[] = []
  let prev = start
  for (const z of pts) {
    prev = nearest(g.values(z, a, b), prev)
    out.push(prev)
  }
  return out
}

const K = 32
const N = 64

/** The element at c whose value at c is w0: Taylor series of the branch, sampled on |z − c| = d/2. */
export function elementAt(g: GermPreset, a: C, b: C, center: C, w0: C): Element {
  const d = distToSet(center, g.singular(a, b))
  const branch = (z: C) => nearest(g.values(z, a, b), w0)
  return { center, coeffs: laurentCoefficients(branch, center, d / 2, 0, K - 1, N), radius: d }
}

export interface PathSpec {
  center: C
  R: number
  loops: number
  /** Element centres per loop. */
  steps: number
}

/** Points along the circle |z − center| = R, starting at center + R, counter-clockwise; `sub` points per step. */
export const pathPoints = (p: PathSpec, sub = 1): C[] =>
  Array.from({ length: p.loops * p.steps * sub + 1 }, (_, j) => {
    const t = (2 * Math.PI * j) / (p.steps * sub)
    return c(p.center.re + p.R * Math.cos(t), p.center.im + p.R * Math.sin(t))
  })

export interface Continuation {
  elements: Element[]
  /** Max over consecutive pairs of |f_j − f_{j+1}| at the midpoint of their centres. */
  overlapError: number
  /** The value at the start point before and after the loop(s). */
  startValue: C
  endValue: C
}

/** Continue the principal branch at center + R once or more around the circle. Null if the path meets a singular point. */
export function continueAlong(g: GermPreset, a: C, b: C, path: PathSpec): Continuation | null {
  const sing = g.singular(a, b)
  const fine = pathPoints(path, 16)
  if (Math.min(...fine.map((z) => distToSet(z, sing))) < 0.06) return null
  const start = g.values(fine[0]!, a, b)[g.id === 'log' ? 6 : 0]! // the principal value
  const lifted = lift(g, a, b, fine, start)
  const elements: Element[] = []
  for (let j = 0; j < fine.length; j += 16) elements.push(elementAt(g, a, b, fine[j]!, lifted[j]!))
  let overlapError = 0
  for (let j = 0; j + 1 < elements.length; j++) {
    const mid = mul(add(elements[j]!.center, elements[j + 1]!.center), c(0.5))
    overlapError = Math.max(overlapError, abs(sub(evalElement(elements[j]!, mid), evalElement(elements[j + 1]!, mid))))
  }
  return { elements, overlapError, startValue: start, endValue: lifted[lifted.length - 1]! }
}

/** Number of element centres per loop so that consecutive centres are within a quarter of the local radius. */
export function stepsFor(g: GermPreset, a: C, b: C, center: C, R: number): number {
  const sing = g.singular(a, b)
  let minD = Infinity
  for (let j = 0; j < 360; j++) minD = Math.min(minD, distToSet(c(center.re + R * Math.cos((2 * Math.PI * j) / 360), center.im + R * Math.sin((2 * Math.PI * j) / 360)), sing))
  return Math.max(8, Math.min(120, Math.ceil((2 * Math.PI * R) / (0.25 * minD))))
}

/**
 * The unstable alternative, kept for the numerical aside and its test: each element computed only from
 * the previous truncated series (samples of the previous series on a circle around the next centre).
 */
export function chainFromSeries(first: Element, centres: readonly C[], sing: readonly C[]): Element[] {
  const chain = [first]
  for (let j = 1; j < centres.length; j++) {
    const prev = chain[j - 1]!
    const c1 = centres[j]!
    const d = distToSet(c1, sing)
    const rho = 0.6 * Math.min(d, prev.radius - abs(sub(c1, prev.center)))
    chain.push({ center: c1, coeffs: laurentCoefficients((z) => evalElement(prev, z), c1, rho, 0, 59, 128), radius: d })
  }
  return chain
}
