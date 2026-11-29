import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Elementary Functions',
  summary: 'Rigorous definitions of exp, log, real powers and the trigonometric functions, and the properties every later module uses.',
  level: 'undergraduate',
  status: 'planned',
  order: 12,
  prerequisites: ['math/real-analysis/uniform-convergence', 'math/real-analysis/taylor'],
  tags: ['exponential', 'logarithm', 'trigonometric functions', 'real powers', 'hyperbolic functions'],
  outline: [
    'exp as a power series; the functional equation and log as its inverse',
    'Real powers a^x; sin and cos from the series; π as twice the first positive zero of cos',
    'Inverse trigonometric and hyperbolic functions',
  ],
})
