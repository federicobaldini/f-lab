import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Estimators and Confidence Intervals',
  summary: 'Sampling distributions, unbiased and efficient estimators, and confidence intervals for means with known and unknown variance.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['math/probability/limit-theorems', 'math/probability/standard-distributions'],
  tags: ['estimator', 'confidence interval', 'bias', 'Student t'],
  outline: [
    'Sample mean and variance as estimators; bias and efficiency',
    'Confidence intervals: normal and Student t',
    'Small samples',
  ],
})
