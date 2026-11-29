import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Curvature',
  summary: 'The Riemann, Ricci and scalar curvatures, the Bianchi identities and geodesic deviation.',
  level: 'graduate',
  status: 'planned',
  order: 6,
  prerequisites: ['math/differential-geometry/covariant-derivative'],
  tags: ['Riemann tensor', 'Ricci tensor', 'scalar curvature', 'Bianchi identity', 'geodesic deviation'],
  outline: [
    'Riemann tensor from commutators of covariant derivatives',
    'Ricci and scalar curvature; Bianchi identities',
    'Geodesic deviation',
  ],
})
