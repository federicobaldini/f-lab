import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Implicit Functions and Constrained Extrema',
  summary: 'The implicit function (Dini) theorem, regular manifolds in implicit form, tangent spaces and Lagrange multipliers.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['math/multivariable-calculus/taylor-and-extrema'],
  tags: ['implicit function theorem', 'Dini', 'Lagrange multipliers', 'manifold', 'constrained optimization'],
  outline: [
    'Implicit and inverse function theorems',
    'Regular level sets; normal and tangent spaces',
    'Lagrange multipliers; figure: level curve tangent to the constraint',
  ],
})
