import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Fourier Series',
  summary: 'Trigonometric series of periodic functions, Bessel and Parseval, pointwise and uniform convergence, and the Gibbs phenomenon.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['math/real-analysis/uniform-convergence', 'math/linear-algebra/inner-product-spaces'],
  tags: ['Fourier series', 'Parseval', 'Gibbs phenomenon', 'Dirichlet kernel'],
  outline: [
    'Fourier coefficients as orthogonal projections',
    'Bessel and Parseval; L² convergence',
    'Pointwise convergence (Dirichlet) and the Gibbs phenomenon; figure: partial sums of a square wave',
  ],
})
