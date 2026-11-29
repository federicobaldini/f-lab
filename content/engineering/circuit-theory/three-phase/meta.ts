import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Three-Phase Systems',
  summary: 'Balanced and unbalanced star and delta loads, three-phase power and the neutral.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['engineering/circuit-theory/ac-power'],
  tags: ['three-phase', 'star connection', 'delta connection', 'neutral'],
  outline: [
    'Balanced three-phase sources and loads',
    'Unbalanced loads; neutral',
    'Three-phase power and its correction',
  ],
})
