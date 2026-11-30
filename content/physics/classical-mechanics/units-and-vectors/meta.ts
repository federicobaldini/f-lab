import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Physical Quantities, Units and Vectors',
  summary: 'SI units, dimensional analysis, scalars and vectors, polar and axial vectors, and the vector algebra mechanics needs.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['math/elementary-mathematics/powers-and-roots', 'math/elementary-geometry/trigonometry'],
  tags: ['SI units', 'dimensional analysis', 'vector', 'cross product', 'axial vector'],
  outline: [
    'SI units and standards; dimensional analysis',
    'Vector algebra; dot, cross and triple products',
    'Behaviour under rotations and reflections: polar vs axial vectors',
  ],
})
