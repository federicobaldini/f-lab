import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Life Testing',
  summary: 'Truncated and accelerated life tests and the estimation of reliability parameters.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['engineering/reliability-and-quality/reliability-functions', 'math/statistics/maximum-likelihood'],
  tags: ['life testing', 'accelerated testing', 'censoring', 'Weibull plot'],
  outline: [
    'Truncated (censored) tests',
    'Accelerated tests',
    'Parameter estimation; Weibull plots',
  ],
})
