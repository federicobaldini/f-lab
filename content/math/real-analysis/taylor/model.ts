/**
 * Taylor polynomials at 0 for a few presets, with their Lagrange error bounds where one is available.
 */

export interface TaylorPreset {
  id: string
  tex: string
  f: (x: number) => number
  /** Taylor coefficient c_k = f^{(k)}(0)/k!. */
  coeff: (k: number) => number
  /** Lagrange bound for |f(x) − P_n(x)|, or null where the method gives nothing useful. */
  bound: ((n: number, x: number) => number) | null
  /** Radius of convergence of the Taylor series at 0. */
  radius: number
  window: [number, number]
  view: [number, number]
  note: string
}

const factorial = (n: number) => {
  let r = 1
  for (let k = 2; k <= n; k++) r *= k
  return r
}

export const presets: TaylorPreset[] = [
  {
    id: 'exp',
    tex: 'e^x',
    f: Math.exp,
    coeff: (k) => 1 / factorial(k),
    // |f^{(n+1)}(ξ)| = e^ξ ≤ e^{max(x,0)} for ξ between 0 and x.
    bound: (n, x) => (Math.exp(Math.max(x, 0)) * Math.abs(x) ** (n + 1)) / factorial(n + 1),
    radius: Infinity,
    window: [-4, 4],
    view: [-2, 30],
    note: 'The Lagrange bound tends to 0 for every x, so the Taylor series converges to eˣ on all of ℝ.',
  },
  {
    id: 'sin',
    tex: '\\sin x',
    f: Math.sin,
    coeff: (k) => (k % 2 === 0 ? 0 : (k % 4 === 1 ? 1 : -1) / factorial(k)),
    bound: (n, x) => Math.abs(x) ** (n + 1) / factorial(n + 1),
    radius: Infinity,
    window: [-10, 10],
    view: [-3, 3],
    note: 'Every derivative is bounded by 1, so |Rₙ(x)| ≤ |x|ⁿ⁺¹/(n+1)!, which tends to 0 for every x, though only after n passes |x|.',
  },
  {
    id: 'log',
    tex: '\\log(1+x)',
    f: Math.log1p,
    coeff: (k) => (k === 0 ? 0 : (k % 2 === 1 ? 1 : -1) / k),
    // f^{(n+1)}(ξ) = (−1)^n n!/(1+ξ)^{n+1}; for x ≥ 0 bound by n!, for −1 < x < 0 by n!/(1+x)^{n+1}.
    bound: (n, x) => (x >= 0 ? x ** (n + 1) / (n + 1) : (-x / (1 + x)) ** (n + 1) / (n + 1)),
    radius: 1,
    window: [-0.95, 1.6],
    view: [-3.2, 1.6],
    note: 'Radius 1. On [0, 1] the Lagrange bound xⁿ⁺¹/(n+1) → 0, which proves 1 − 1/2 + 1/3 − ⋯ = log 2. For x < −1/2 the Lagrange bound blows up although the series still converges: the method, not the function, fails.',
  },
  {
    id: 'runge',
    tex: '\\frac{1}{1+x^2}',
    f: (x) => 1 / (1 + x * x),
    coeff: (k) => (k % 2 === 1 ? 0 : (k % 4 === 0 ? 1 : -1)),
    bound: null,
    radius: 1,
    window: [-1.6, 1.6],
    view: [-1, 2],
    note: 'Smooth and bounded on all of ℝ, yet the Taylor series diverges for |x| > 1. The obstruction is invisible on ℝ: it is the pair of complex poles ±i, at distance 1 from 0.',
  },
  {
    id: 'flat',
    tex: 'e^{-1/x^2}',
    f: (x) => (x === 0 ? 0 : Math.exp(-1 / (x * x))),
    coeff: () => 0,
    bound: null,
    radius: Infinity,
    window: [-3, 3],
    view: [-0.3, 1.1],
    note: 'Every derivative at 0 vanishes, so every Taylor polynomial is 0. The series converges everywhere, but to the wrong function.',
  },
]

/** P_n(x) = Σ_{k≤n} c_k x^k by Horner's rule. */
export function taylorPolynomial(coeff: (k: number) => number, n: number, x: number): number {
  let s = 0
  for (let k = n; k >= 0; k--) s = s * x + coeff(k)
  return s
}
