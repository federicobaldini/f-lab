import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Lagrange’s Equations',
  summary: 'Holonomic constraints, generalised coordinates, d’Alembert’s principle and the Euler–Lagrange equations.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['physics/analytical-mechanics/one-degree-of-freedom', 'math/multivariable-calculus/implicit-function-theorem'],
  tags: ['Lagrangian', 'Euler-Lagrange equations', 'generalised coordinates', 'd’Alembert principle', 'holonomic constraint'],
  outline: [
    'Constraints and generalised coordinates; configuration manifold',
    'D’Alembert’s principle and virtual work',
    'Euler–Lagrange equations; examples',
  ],
})
