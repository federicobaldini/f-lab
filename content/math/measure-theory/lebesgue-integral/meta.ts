import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Lebesgue Integral',
  summary: 'Measurable and simple functions, the integral as a supremum over simple functions, and its relation to the Riemann integral.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['math/measure-theory/lebesgue-measure'],
  tags: ['Lebesgue integral', 'measurable function', 'simple function', 'almost everywhere'],
  outline: [
    'Measurable and simple functions',
    'Integral of non-negative and integrable functions',
    'Riemann integrable implies Lebesgue integrable with the same integral',
    'Summable functions; Lebesgue integrals and improper Riemann integrals',
  ],
})
