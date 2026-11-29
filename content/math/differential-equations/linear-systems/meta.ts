import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Linear Systems and the Matrix Exponential',
  summary: 'x′ = Ax solved by e^{tA}; phase portraits of planar systems classified by eigenvalues.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['math/differential-equations/linear-equations', 'math/linear-algebra/eigenvalues'],
  tags: ['matrix exponential', 'linear system', 'phase portrait', 'node', 'saddle', 'focus'],
  outline: [
    'Matrix exponential and its computation',
    'Planar phase portraits: nodes, saddles, foci, centres',
    'Non-homogeneous systems; Duhamel formula',
  ],
})
