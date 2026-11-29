import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Random Variables and Distributions',
  summary: 'Discrete and continuous random variables, distribution functions, densities, expectation, variance and moments.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['math/probability/axioms-and-conditioning', 'math/real-analysis/improper-integrals'],
  tags: ['random variable', 'distribution function', 'density', 'expectation', 'variance'],
  outline: [
    'Distribution function, mass and density',
    'Expectation, variance, moments',
    'Markov and Chebyshev inequalities',
  ],
})
