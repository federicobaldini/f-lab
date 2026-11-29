import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Hypothesis Tests and Goodness of Fit',
  summary: 'Null hypothesis, significance and p-values, the χ² test of goodness of fit and its degrees of freedom.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['math/statistics/maximum-likelihood'],
  tags: ['hypothesis test', 'p-value', 'chi-squared test', 'significance level'],
  outline: [
    'Null hypothesis, significance level, type I and II errors',
    'χ² test for a distribution and for a fitted function',
    'Rejecting outliers and its dangers',
  ],
})
