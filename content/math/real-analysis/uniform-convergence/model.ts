/**
 * Sequences of functions with known pointwise limits, exact sup-distances where available,
 * and the integrals used to show when limits and integrals can (not) be exchanged.
 */

export interface SequencePreset {
  id: string
  tex: string
  fn: (n: number, x: number) => number
  limit: (x: number) => number
  domain: [number, number]
  view: [number, number]
  /** Exact ‖f_n − f‖∞ on the domain (sup, possibly not attained). */
  supExact: (n: number) => number
  /** ∫ f_n over the domain (exact), and ∫ f. */
  integral?: (n: number) => number
  limitIntegral?: number
  uniform: boolean
  note: string
}

const factorialPartial = (n: number, x: number) => {
  let s = 0
  let t = 1
  for (let k = 0; k <= n; k++) {
    s += t
    t *= x / (k + 1)
  }
  return s
}

export const presets: SequencePreset[] = [
  {
    id: 'power01',
    tex: 'x^n \\text{ on } [0,1]',
    fn: (n, x) => x ** n,
    limit: (x) => (x === 1 ? 1 : 0),
    domain: [0, 1],
    view: [-0.1, 1.15],
    supExact: () => 1, // sup_{[0,1)} x^n = 1, not attained
    integral: (n) => 1 / (n + 1),
    limitIntegral: 0,
    uniform: false,
    note: 'Continuous functions converging pointwise to a discontinuous limit: the convergence cannot be uniform, since ‖fₙ − f‖∞ = 1 for every n.',
  },
  {
    id: 'power09',
    tex: 'x^n \\text{ on } [0,0.9]',
    fn: (n, x) => x ** n,
    limit: () => 0,
    domain: [0, 0.9],
    view: [-0.1, 1],
    supExact: (n) => 0.9 ** n,
    integral: (n) => 0.9 ** (n + 1) / (n + 1),
    limitIntegral: 0,
    uniform: true,
    note: 'Away from the bad point x = 1 the same sequence converges uniformly: ‖fₙ‖∞ = 0.9ⁿ.',
  },
  {
    id: 'bump',
    tex: 'n x e^{-n x^2} \\text{ on } [0,2]',
    fn: (n, x) => n * x * Math.exp(-n * x * x),
    limit: () => 0,
    domain: [0, 2],
    view: [-0.3, 6],
    supExact: (n) => Math.sqrt(n / 2) * Math.exp(-0.5), // at x = 1/√(2n)
    integral: (n) => (1 - Math.exp(-4 * n)) / 2,
    limitIntegral: 0,
    uniform: false,
    note: 'fₙ(x) → 0 for every x, but ∫ fₙ → 1/2 ≠ 0 = ∫ lim fₙ: the mass escapes into an ever taller, thinner bump.',
  },
  {
    id: 'sin',
    tex: '\\tfrac{\\sin(n x)}{n} \\text{ on } [0, 2\\pi]',
    fn: (n, x) => Math.sin(n * x) / n,
    limit: () => 0,
    domain: [0, 2 * Math.PI],
    view: [-1.1, 1.1],
    supExact: (n) => 1 / n,
    uniform: true,
    note: 'Uniformly convergent to 0, yet fₙ′(x) = cos(nx): fₙ′(0) = 1 for every n while f′(0) = 0, and fₙ′(π) = (−1)ⁿ does not converge at all. Uniform convergence does not control derivatives.',
  },
  {
    id: 'exp',
    tex: '\\sum_{k\\le n} \\tfrac{x^k}{k!} \\text{ on } [-3,3]',
    fn: factorialPartial,
    limit: Math.exp,
    domain: [-3, 3],
    view: [-1, 21],
    // |R_n(x)| = |Σ_{k>n} x^k/k!| ≤ Σ_{k>n} |x|^k/k! ≤ R_n(3) for |x| ≤ 3, so the sup is attained at x = 3.
    supExact: (n) => Math.exp(3) - factorialPartial(n, 3),
    integral: (n) => {
      // ∫_{−3}^{3} Σ_{k≤n} x^k/k! = Σ_{k≤n} (3^{k+1} − (−3)^{k+1})/(k+1)!
      let s = 0
      let f = 1
      for (let k = 0; k <= n; k++) {
        f *= k + 1
        s += (3 ** (k + 1) - (-3) ** (k + 1)) / f
      }
      return s
    },
    limitIntegral: Math.exp(3) - Math.exp(-3),
    uniform: true,
    note: 'A power series converges uniformly on every compact subinterval of its interval of convergence (Weierstrass M-test), so here integrals and limits commute.',
  },
]
