import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Arithmetic Functions',
  summary: 'Multiplicative functions, Dirichlet convolution as the multiplication of formal Dirichlet series, Möbius inversion, and average orders.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['math/number-theory/fermat-euler-wilson'],
  tags: ['arithmetic function', 'multiplicative function', 'Dirichlet convolution', 'Möbius function', 'Möbius inversion', 'divisor function', 'average order'],
  outline: [
    'Multiplicative and completely multiplicative functions: d(n), σ(n), φ(n), μ(n), Λ(n)',
    'Dirichlet convolution, its ring of arithmetic functions, and μ as the inverse of 1',
    'Möbius inversion; Σ_{d|n} φ(d) = n; counting irreducible polynomials over 𝔽_p',
    'Average orders by the hyperbola method: Σ d(n) = x log x + (2γ − 1)x + O(√x); figure: lattice points under xy = N',
    'Link to Euler products and ζ(s) in the Gamma and zeta module',
  ],
})
