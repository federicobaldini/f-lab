/**
 * Laurent series centred at 0 for a few functions with known coefficients, the annuli on which each
 * expansion holds, and the Casorati–Weierstrass search for preimages near an essential singularity.
 * Pure logic, no Vue.
 */
import { abs, c, type C, div, exp, mul, ONE, powi, sin, sub } from '@/numerics/complex'

export type Kind = 'two-poles' | 'removable' | 'pole' | 'essential'

export interface LaurentPreset {
  id: Kind
  tex: string
  expr: string
  f: (z: C) => C
  /** Radii |z| = ρ at which f is singular: the annuli of convergence lie between consecutive radii. */
  singularRadii: number[]
  /** Exact Laurent coefficient c_n of the expansion valid on the annulus containing |z| = ρ. */
  coeff: (n: number, rho: number) => number
  rho0: number
  note: string
}

const fact = (n: number) => {
  let f = 1
  for (let k = 2; k <= n; k++) f *= k
  return f
}

export const presets: LaurentPreset[] = [
  {
    id: 'two-poles',
    tex: '\\frac{1}{(z-1)(z-2)}',
    expr: '1/((z - 1)(z - 2))',
    f: (z) => div(ONE, mul(sub(z, c(1)), sub(z, c(2)))),
    singularRadii: [1, 2],
    coeff: (n, rho) => {
      if (rho < 1) return n < 0 ? 0 : 1 - 2 ** (-n - 1)
      if (rho < 2) return n < 0 ? -1 : -(2 ** (-n - 1))
      return n >= 0 ? 0 : 2 ** (-n - 1) - 1
    },
    rho0: 1.5,
    note: 'Three annuli, three different Laurent series of the same function. The coefficients jump when the circle crosses a pole.',
  },
  {
    id: 'removable',
    tex: '\\frac{\\sin z}{z}',
    expr: 'sin(z)/z',
    f: (z) => (abs(z) < 1e-8 ? ONE : div(sin(z), z)),
    singularRadii: [],
    coeff: (n) => (n < 0 || n % 2 === 1 ? 0 : ((n / 2) % 2 === 0 ? 1 : -1) / fact(n + 1)),
    rho0: 0.6,
    note: 'Removable: no negative powers. The phase portrait is smooth at 0, and setting f(0) = 1 makes f entire.',
  },
  {
    id: 'pole',
    tex: '\\frac{e^z}{z^3}',
    expr: 'exp(z)/z^3',
    f: (z) => div(exp(z), powi(z, 3)),
    singularRadii: [],
    coeff: (n) => (n < -3 ? 0 : 1 / fact(n + 3)),
    rho0: 0.6,
    note: 'Pole of order 3: exactly three negative powers. The colours wind three times clockwise around 0, and |f| → ∞.',
  },
  {
    id: 'essential',
    tex: 'e^{1/z}',
    expr: 'exp(1/z)',
    f: (z) => exp(div(ONE, z)),
    singularRadii: [],
    coeff: (n) => (n > 0 ? 0 : 1 / fact(-n)),
    rho0: 0.6,
    note: 'Essential: infinitely many negative powers. Every colour appears in every neighbourhood of 0.',
  },
]

export const presetById = (id: Kind) => presets.find((p) => p.id === id)!

/** Index (0, 1, 2, …) of the annulus between consecutive singular radii that contains |z| = ρ. */
export function annulusIndex(p: LaurentPreset, rho: number): number {
  return p.singularRadii.filter((r) => r < rho).length
}

/** Distance from |z| = ρ to the nearest singular radius (Infinity if none). */
export const distToSingular = (p: LaurentPreset, rho: number) =>
  Math.min(Infinity, ...p.singularRadii.map((r) => Math.abs(r - rho)))

/**
 * Casorati–Weierstrass made concrete for e^{1/z}: for w ≠ 0 the solutions of e^{1/z} = w are
 * z_k = 1/(Log w + 2πik), k ∈ ℤ. Returns those with |k| ≤ kMax, sorted by decreasing modulus;
 * |z_k| ≈ 1/(2π|k|) → 0.
 */
export function preimagesOfExpInv(w: C, kMax: number): C[] {
  const L = c(Math.log(abs(w)), Math.atan2(w.im, w.re))
  const out: C[] = []
  for (let k = -kMax; k <= kMax; k++) out.push(div(ONE, c(L.re, L.im + 2 * Math.PI * k)))
  return out.sort((a, b) => abs(b) - abs(a))
}

