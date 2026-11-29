import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Laplace Equation',
  summary: 'Harmonic functions, mean-value property, Dirichlet problems in rectangles and discs, and Green’s functions.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['math/partial-differential-equations/classification', 'math/complex-analysis/harmonic-functions'],
  tags: ['Laplace equation', 'harmonic function', 'Dirichlet problem', 'Green function'],
  outline: [
    'Mean value property; uniqueness',
    'Rectangles and discs by separation',
    'Green’s functions',
  ],
})
