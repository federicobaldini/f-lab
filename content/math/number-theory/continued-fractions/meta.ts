import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Continued Fractions',
  summary: 'The Euclidean algorithm on real numbers: convergents as best rational approximations, periodicity for quadratic irrationals, and Pell’s equation.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['math/number-theory/divisibility-and-primes', 'math/real-analysis/sequences'],
  tags: ['continued fraction', 'convergents', 'best approximation', 'Pell equation', 'quadratic irrational', 'Dirichlet approximation theorem'],
  outline: [
    'Simple continued fractions from the Euclidean algorithm; the recurrences for convergents and the determinant identity',
    'Convergence and best approximation; Dirichlet’s approximation theorem by pigeonhole',
    'Figure: Klein’s geometric picture, convergents as vertices of lattice-point hulls on either side of the line y = αx',
    'Lagrange: eventually periodic iff quadratic irrational',
    'Pell’s equation x² − dy² = 1 from the period of √d',
  ],
})
