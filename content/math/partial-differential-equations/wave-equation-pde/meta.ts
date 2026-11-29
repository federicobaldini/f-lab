import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Wave Equation',
  summary: 'd’Alembert’s formula, domains of dependence, energy and vibrating strings and membranes.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['math/partial-differential-equations/classification', 'math/fourier-analysis/fourier-series'],
  tags: ['wave equation', 'd’Alembert formula', 'domain of dependence', 'vibrating membrane'],
  outline: [
    'd’Alembert formula; characteristics',
    'Energy conservation',
    'Strings and rectangular membranes by separation',
  ],
})
