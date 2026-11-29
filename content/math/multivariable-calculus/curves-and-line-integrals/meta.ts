import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Curves and Line Integrals',
  summary: 'Regular curves, arc length, line integrals of scalar functions and the work of a vector field.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['math/multivariable-calculus/differential', 'math/real-analysis/riemann-integral'],
  tags: ['curve', 'arc length', 'line integral', 'work'],
  outline: [
    'Parametric curves, regularity, orientation, reparametrisation',
    'Arc length; scalar line integrals (mass, centroid)',
    'Work of a vector field along a curve',
  ],
})
