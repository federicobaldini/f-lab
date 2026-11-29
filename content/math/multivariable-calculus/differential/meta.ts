import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Differential',
  summary: 'Partial and directional derivatives, the differential as the best linear approximation, the gradient, the Jacobian and the chain rule.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['math/multivariable-calculus/limits-and-continuity', 'math/real-analysis/differentiation'],
  tags: ['differential', 'gradient', 'partial derivative', 'Jacobian', 'chain rule', 'tangent plane'],
  outline: [
    'Partial and directional derivatives; differentiability; tangent plane',
    'Partial derivatives without differentiability (counterexample); total differential theorem',
    'Jacobian and chain rule; figure: gradient orthogonal to level curves',
    'Mean value theorem in several variables; C^k functions',
  ],
})
