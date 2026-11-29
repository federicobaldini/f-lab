import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Fourier Transform',
  summary: 'The transform on integrable functions, inversion, convolution theorem and Plancherel; the uncertainty principle.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['math/fourier-analysis/fourier-series', 'math/measure-theory/convergence-theorems'],
  tags: ['Fourier transform', 'convolution', 'Plancherel', 'uncertainty principle'],
  outline: [
    'Definition and properties (shift, scaling, derivative)',
    'Convolution theorem; inversion; Plancherel',
    'Time–frequency uncertainty; Gaussians',
  ],
})
