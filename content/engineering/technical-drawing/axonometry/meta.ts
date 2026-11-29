import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Axonometric Projection',
  summary: 'Oblique, isometric and orthogonal axonometry.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['engineering/technical-drawing/orthographic-projection'],
  tags: ['axonometry', 'isometric projection', 'oblique projection'],
  outline: [
    'Oblique (cavalier) axonometry',
    'Isometric and orthogonal axonometry',
  ],
})
