import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Arithmetic Functions',
  summary:
    'Divisor sums are Dirichlet convolutions, and the arithmetic functions form a ring in which the Möbius function inverts 1. Möbius inversion, the count of irreducible polynomials over 𝔽_p, Dirichlet’s hyperbola method for Σ d(n) = x log x + (2γ − 1)x + O(√x), the average of φ, and Euler products.',
  level: 'undergraduate',
  status: 'published',
  order: 6,
  prerequisites: ['math/number-theory/fermat-euler-wilson', 'math/real-analysis/elementary-functions'],
  tags: [
    'arithmetic function',
    'multiplicative function',
    'completely multiplicative function',
    'Dirichlet convolution',
    'Dirichlet series',
    'Möbius function',
    'Möbius inversion',
    'divisor function',
    'sum of divisors',
    'von Mangoldt function',
    'irreducible polynomials over finite fields',
    'average order',
    'Dirichlet hyperbola method',
    'Dirichlet divisor problem',
    'Euler–Mascheroni constant',
    'Euler product',
    'squarefree numbers',
  ],
  references: [
    { authors: 'T. M. Apostol', title: 'Introduction to Analytic Number Theory', note: 'Undergraduate Texts in Mathematics, Springer; chapters “Arithmetical Functions and Dirichlet Multiplication” and “Averages of Arithmetical Functions”', year: 1976 },
    { authors: 'K. Ireland, M. Rosen', title: 'A Classical Introduction to Modern Number Theory', note: '2nd ed., Graduate Texts in Mathematics 84, Springer; Chapter 7, Finite Fields', year: 1990 },
    { authors: 'A. F. Möbius', title: 'Über eine besondere Art von Umkehrung der Reihen', note: 'Journal für die reine und angewandte Mathematik 9, 105–123', year: 1832 },
    { authors: 'M. N. Huxley', title: 'Exponential sums and lattice points III', note: 'Proceedings of the London Mathematical Society (3) 87', year: 2003 },
  ],
})
