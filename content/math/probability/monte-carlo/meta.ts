import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Simulation and Monte Carlo',
  summary: 'Generating random variables (inverse transform, rejection) and estimating integrals by Monte Carlo, with error bars.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['math/probability/standard-distributions', 'math/probability/random-vectors'],
  tags: ['Monte Carlo', 'pseudorandom numbers', 'inverse transform', 'rejection sampling'],
  outline: [
    'Pseudorandom generators',
    'Inverse transform and rejection methods',
    'Monte Carlo integration and its 1/√N error',
  ],
})
