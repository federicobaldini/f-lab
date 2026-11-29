import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'CAD Systems and 3D Modelling',
  summary: 'CAD architecture, layers and blocks, 3D coordinates, homogeneous transformations and solid modelling.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['engineering/technical-drawing/axonometry', 'math/linear-algebra/linear-maps'],
  tags: ['CAD', 'homogeneous coordinates', 'solid modelling', '3D transformation'],
  outline: [
    '2D CAD: primitives, layers, blocks, paper space',
    'Homogeneous coordinates; translation, rotation, scaling',
    'Solid and parametric modelling; rendering',
  ],
})
