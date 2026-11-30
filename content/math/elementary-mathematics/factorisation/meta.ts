import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Factorisation and Rational Expressions',
  summary:
    'Writing a polynomial as a product: common factors, grouping, notable products, polynomial division, the factor theorem and Ruffini’s rule; then simplifying and operating on rational expressions.',
  level: 'introductory',
  status: 'planned',
  order: 5,
  prerequisites: ['math/elementary-mathematics/algebraic-expressions'],
  tags: ['factorisation', 'polynomial division', 'Ruffini rule', 'factor theorem', 'rational expression'],
  outline: [
    'Common factor, grouping, recognising notable products',
    'Polynomial long division; quotient and remainder',
    'Remainder theorem, factor theorem, Ruffini’s rule; rational root test',
    'Factorising trinomials',
    'Rational expressions: domain, simplification, operations, gcd and lcm of polynomials',
  ],
})
