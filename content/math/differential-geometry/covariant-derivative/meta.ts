import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Connections and Covariant Derivatives',
  summary: 'Affine connections, Christoffel symbols, parallel transport and geodesics; the Levi-Civita connection.',
  level: 'graduate',
  status: 'planned',
  order: 5,
  prerequisites: ['math/differential-geometry/riemannian-metric'],
  tags: ['covariant derivative', 'Christoffel symbols', 'parallel transport', 'geodesic', 'Levi-Civita connection'],
  outline: [
    'Connections and Christoffel symbols',
    'Parallel transport; figure: transporting a vector around a sphere',
    'Geodesic equation; Levi-Civita connection',
  ],
})
