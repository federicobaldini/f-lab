import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Fitting Data to Models',
  summary: 'Least-squares and χ² fits, goodness of fit and residuals, as used in the lab.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['physics/experimental-methods/error-propagation', 'math/statistics/hypothesis-testing'],
  tags: ['curve fitting', 'least squares', 'chi-squared', 'residuals'],
  outline: [
    'Linear fits with uncertainties',
    'Nonlinear fits',
    'Goodness of fit; residual analysis',
  ],
})
