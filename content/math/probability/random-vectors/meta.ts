import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Random Vectors and Covariance',
  summary: 'Joint, marginal and conditional distributions, independence, covariance and correlation, and functions of random variables.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['math/probability/random-variables', 'math/multivariable-calculus/multiple-integrals'],
  tags: ['joint distribution', 'covariance', 'correlation', 'independence', 'change of variables'],
  outline: [
    'Joint and marginal distributions; independence',
    'Covariance matrix; correlation vs dependence',
    'Distribution of functions of random variables; sums and convolution',
  ],
})
