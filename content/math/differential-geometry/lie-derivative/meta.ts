import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Lie Derivative',
  summary: 'Differentiating tensor fields along the flow of a vector field; Killing vectors and symmetries.',
  level: 'graduate',
  status: 'planned',
  order: 4,
  prerequisites: ['math/differential-geometry/tensors'],
  tags: ['Lie derivative', 'Lie bracket', 'Killing vector', 'flow'],
  outline: [
    'Lie bracket of vector fields',
    'Lie derivative of tensors',
    'Killing vectors and isometries',
  ],
})
