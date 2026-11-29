/**
 * Truncated improper integrals I(R) with their limits and proved tail bounds, and Γ(s) computed
 * as an integral (no special-function library: the definition is the algorithm).
 */
import { integrateReal } from '@/numerics/quadrature'

const sinc = (x: number) => (x === 0 ? 1 : Math.sin(x) / x)

/** ∫_0^{R} sin x / x dx for each R in the ascending list, by cumulative composite Gauss–Legendre on panels of length ≤ π/4. */
export function sincIntegrals(Rs: readonly number[], absolute = false): number[] {
  const g = absolute ? (x: number) => Math.abs(sinc(x)) : sinc
  const out: number[] = []
  let a = 0
  let acc = 0
  for (const R of Rs) {
    // |sin x| has kinks at kπ: align panels with multiples of π/4 so each panel is smooth.
    while (a < R) {
      const b = Math.min(R, (Math.floor((a + 1e-12) / (Math.PI / 4)) + 1) * (Math.PI / 4))
      acc += integrateReal(g, a, b, { panels: 1, order: 12 })
      a = b
    }
    out.push(acc)
  }
  return out
}

/**
 * ∫_0^R t^{s−1} e^{−t} dt (s > 0). On [0, 1] substitute t = u^m with m = ⌈12/s⌉:
 * the integrand m·u^{ms−1}·e^{−u^m} has ms − 1 ≥ 11, so it is smooth enough for Gauss–Legendre
 * to converge rapidly (the raw t^{s−1}, or e^{−u^{1/s}}, would have a singular derivative at 0).
 */
export function incompleteGamma(s: number, R: number): number {
  const head = Math.min(1, R)
  const m = Math.ceil(12 / s)
  let total = integrateReal((u) => m * u ** (m * s - 1) * Math.exp(-(u ** m)), 0, head ** (1 / m), { panels: 64, order: 12 })
  if (R > 1) total += integrateReal((t) => t ** (s - 1) * Math.exp(-t), 1, R, { panels: Math.ceil(8 * R), order: 12 })
  return total
}

/** Γ(s) for s > 0, as ∫_0^{R} with R chosen so that the proved tail bound is below 1e−16 relative. */
export function gamma(s: number): number {
  const R = Math.max(40, 2 * s + 40)
  return incompleteGamma(s, R)
}

/**
 * Tail bound ∫_R^∞ t^{s−1} e^{−t} dt ≤ R^{s−1} e^{−R} / (1 − (s−1)/R)  for R > max(s − 1, 0)
 * (from (s−1) log t ≤ (s−1) log R + (s−1)(t − R)/R, by concavity of log, when s ≥ 1; and t^{s−1} ≤ R^{s−1} when s < 1).
 */
export function gammaTailBound(s: number, R: number): number {
  if (s <= 1) return R ** (s - 1) * Math.exp(-R)
  return R > s - 1 ? (R ** (s - 1) * Math.exp(-R)) / (1 - (s - 1) / R) : Infinity
}

export interface ImproperPreset {
  id: string
  tex: string
  /** Truncated integral I(R) for an ascending list of R (R → ∞ is the limit taken). */
  values: (Rs: readonly number[], param: number) => number[]
  /** The limit (Infinity if divergent). */
  limit: (param: number) => number
  /** A proved bound on |limit − I(R)|, if any. */
  tail?: (R: number, param: number) => number
  param?: { label: string; min: number; max: number; step: number; initial: number }
  /** What R means for this preset. */
  rLabel: string
}

export const presets: ImproperPreset[] = [
  {
    id: 'p-infinity',
    tex: '\\int_1^R x^{-p}\\,\\d x',
    values: (Rs, p) => Rs.map((R) => (p === 1 ? Math.log(R) : (R ** (1 - p) - 1) / (1 - p))),
    limit: (p) => (p > 1 ? 1 / (p - 1) : Infinity),
    tail: (R, p) => (p > 1 ? R ** (1 - p) / (p - 1) : Infinity),
    param: { label: 'p', min: 0.5, max: 3, step: 0.05, initial: 1.5 },
    rLabel: 'R',
  },
  {
    id: 'p-zero',
    tex: '\\int_{1/R}^1 x^{-p}\\,\\d x',
    values: (Rs, p) => Rs.map((R) => (p === 1 ? Math.log(R) : (1 - (1 / R) ** (1 - p)) / (1 - p))),
    limit: (p) => (p < 1 ? 1 / (1 - p) : Infinity),
    tail: (R, p) => (p < 1 ? (1 / R) ** (1 - p) / (1 - p) : Infinity),
    param: { label: 'p', min: 0.2, max: 2, step: 0.05, initial: 0.5 },
    rLabel: '1/ε',
  },
  {
    id: 'sinc',
    tex: '\\int_0^R \\frac{\\sin x}{x}\\,\\d x',
    values: (Rs) => sincIntegrals(Rs),
    limit: () => Math.PI / 2,
    tail: (R) => 2 / R,
    rLabel: 'R',
  },
  {
    id: 'sinc-abs',
    tex: '\\int_0^R \\frac{|\\sin x|}{x}\\,\\d x',
    values: (Rs) => sincIntegrals(Rs, true),
    limit: () => Infinity,
    rLabel: 'R',
  },
  {
    id: 'gamma',
    tex: '\\int_0^R t^{s-1}e^{-t}\\,\\d t',
    values: (Rs, s) => Rs.map((R) => incompleteGamma(s, R)),
    limit: (s) => gamma(s),
    tail: (R, s) => gammaTailBound(s, R),
    param: { label: 's', min: 0.2, max: 6, step: 0.05, initial: 2.5 },
    rLabel: 'R',
  },
]
