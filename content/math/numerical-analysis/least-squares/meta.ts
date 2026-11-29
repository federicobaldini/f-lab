import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Least Squares',
  summary: 'Overdetermined systems, normal equations, QR and the SVD, and fitting experimental data.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['math/numerical-analysis/linear-systems-numerics', 'math/linear-algebra/inner-product-spaces'],
  tags: ['least squares', 'QR factorisation', 'SVD', 'normal equations', 'regression'],
  outline: [
    'Normal equations and their conditioning',
    'QR and SVD',
    'Data fitting',
  ],
})
