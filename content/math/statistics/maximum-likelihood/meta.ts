import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Maximum Likelihood and Least Squares',
  summary: 'The likelihood function, maximum-likelihood estimators, weighted means and least-squares fitting as its Gaussian case.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['math/statistics/estimation', 'math/multivariable-calculus/taylor-and-extrema'],
  tags: ['maximum likelihood', 'least squares', 'weighted mean', 'linear regression'],
  outline: [
    'Likelihood; ML estimators and their properties',
    'Weighted mean; least squares from Gaussian likelihood',
    'Linear regression: estimators, their distribution, inference',
  ],
})
