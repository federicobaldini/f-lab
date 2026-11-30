import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Linear Systems and Gaussian Elimination',
  summary: 'Solving Ax = b by row reduction: echelon forms, pivots, and the structure of the solution set.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['math/linear-algebra/algebraic-structures', 'math/elementary-mathematics/linear-systems'],
  tags: ['linear system', 'Gaussian elimination', 'echelon form', 'pivot'],
  outline: [
    'Matrices and their operations; Ax = b',
    'Row reduction, echelon form, pivots and free variables',
    'Solution set = particular solution + kernel',
  ],
})
