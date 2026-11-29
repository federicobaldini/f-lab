import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Propagation of Uncertainties',
  summary: 'Linear and quadrature combination of uncertainties for indirect measurements, with correlations.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['physics/experimental-methods/measurement-and-uncertainty', 'math/probability/random-vectors', 'math/multivariable-calculus/differential'],
  tags: ['error propagation', 'uncertainty', 'covariance', 'indirect measurement'],
  outline: [
    'Worst-case (linear) propagation',
    'Quadrature propagation from the differential',
    'Correlated uncertainties',
  ],
})
