import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Floating-Point Arithmetic',
  summary: 'Machine numbers, rounding, machine epsilon, cancellation, and conditioning versus stability.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['engineering/digital-logic/number-representation', 'math/real-analysis/taylor'],
  tags: ['floating point', 'machine epsilon', 'rounding error', 'conditioning', 'numerical stability'],
  outline: [
    'Machine numbers; rounding; ε',
    'Catastrophic cancellation',
    'Condition number vs algorithmic stability',
  ],
})
