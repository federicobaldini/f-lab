import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Accelerated Motion and Rindler Coordinates',
  summary: 'Hyperbolic motion under constant proper acceleration and the Rindler horizon.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['physics/special-relativity/relativistic-dynamics'],
  tags: ['hyperbolic motion', 'proper acceleration', 'Rindler coordinates', 'horizon'],
  outline: [
    'Constant proper acceleration; hyperbolic world-lines',
    'Rindler coordinates and horizon',
  ],
})
