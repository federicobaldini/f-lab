import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Standard Distributions',
  summary: 'Bernoulli, binomial, Poisson, uniform, exponential and normal, how they arise and how they are related; χ², t and F.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['math/probability/random-variables'],
  tags: ['binomial', 'Poisson', 'normal distribution', 'exponential distribution', 'chi-squared'],
  outline: [
    'Bernoulli scheme, binomial, Poisson as a limit',
    'Uniform, exponential (memorylessness), normal',
    'Distributions derived from the normal: χ², Student t, Fisher F',
  ],
})
