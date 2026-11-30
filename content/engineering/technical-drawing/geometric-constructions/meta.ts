import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Geometric Constructions',
  summary: 'Constructions with straightedge and compass, tangencies, conics and the involute; snapping in CAD.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['math/linear-algebra/affine-euclidean-geometry', 'math/elementary-geometry/constructions', 'math/elementary-geometry/conic-sections'],
  tags: ['geometric construction', 'tangent', 'conic', 'involute'],
  outline: [
    'Bisectors, perpendiculars, tangents, fillets',
    'Regular polygons; conics; involute',
    'Object snapping in CAD',
  ],
})
