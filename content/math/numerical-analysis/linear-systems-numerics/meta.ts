import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Direct Methods for Linear Systems',
  summary: 'LU and Cholesky factorisation, pivoting, and the condition number of a matrix.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['math/numerical-analysis/floating-point', 'math/linear-algebra/linear-systems'],
  tags: ['LU factorisation', 'pivoting', 'Cholesky', 'condition number'],
  outline: [
    'LU and partial pivoting',
    'Cholesky',
    'Condition number and error bounds',
  ],
})
