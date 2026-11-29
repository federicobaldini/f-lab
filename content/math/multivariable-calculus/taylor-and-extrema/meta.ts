import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Taylor’s Formula and Free Extrema',
  summary: 'Second derivatives, Schwarz’s theorem, the Hessian, second-order Taylor and the classification of critical points.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['math/multivariable-calculus/differential', 'math/linear-algebra/spectral-theorem'],
  tags: ['Hessian', 'Schwarz theorem', 'critical point', 'saddle', 'local extremum'],
  outline: [
    'Schwarz’s theorem and a counterexample',
    'Second-order Taylor formula; Hessian as a quadratic form',
    'Classification of critical points; degenerate cases',
  ],
})
