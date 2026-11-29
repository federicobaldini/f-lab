import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Product Measures and Fubini’s Theorem',
  summary: 'Product measures, Tonelli and Fubini, and when the order of integration can be swapped.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['math/measure-theory/convergence-theorems'],
  tags: ['Fubini', 'Tonelli', 'product measure', 'iterated integral'],
  outline: [
    'Product σ-algebra and product measure',
    'Tonelli (non-negative) and Fubini (integrable)',
    'A counterexample with unequal iterated integrals',
  ],
})
