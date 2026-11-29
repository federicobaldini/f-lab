import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Axial Load and Bending',
  summary: 'Navier’s formula, neutral axis, straight and skew bending, combined axial load and bending.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['engineering/structural-mechanics/internal-actions', 'engineering/structural-mechanics/section-properties', 'engineering/structural-mechanics/stress-and-failure'],
  tags: ['Navier formula', 'neutral axis', 'bending stress', 'skew bending'],
  outline: [
    'Axial stress',
    'Straight and skew bending; neutral axis',
    'Combined load and bending',
  ],
})
