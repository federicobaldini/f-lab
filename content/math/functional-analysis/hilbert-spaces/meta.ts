import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Hilbert Spaces',
  summary: 'Inner-product completeness, orthogonal projection onto closed subspaces, orthonormal bases and the Riesz representation theorem.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['math/functional-analysis/banach-spaces', 'math/fourier-analysis/fourier-series'],
  tags: ['Hilbert space', 'orthonormal basis', 'projection theorem', 'Riesz representation', 'L2'],
  outline: [
    'Projection theorem',
    'Orthonormal bases, Parseval, separability; ℓ² and L²',
    'Riesz representation theorem; dual space',
  ],
})
