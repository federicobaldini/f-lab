import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Powers and Roots',
  summary:
    'The laws of exponents for integer and rational exponents, n-th roots and radicals, rationalising denominators, and scientific notation.',
  level: 'introductory',
  status: 'planned',
  order: 3,
  prerequisites: ['math/elementary-mathematics/fractions-and-rationals'],
  tags: ['power', 'exponent', 'root', 'radical', 'scientific notation'],
  outline: [
    'Integer powers and their laws; why a⁰ = 1 and a⁻ⁿ = 1/aⁿ are forced',
    'n-th roots, existence for a ≥ 0, even and odd roots of negatives',
    'Rational exponents and their laws; the trap √(a²) = |a|',
    'Operations with radicals; rationalising denominators',
    'Scientific notation and orders of magnitude',
  ],
})
