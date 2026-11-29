import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Bipolar Junction Transistors',
  summary: 'BJT operation, characteristics in CB, CE and CC configurations, biasing and small-signal models.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['engineering/electronics/diodes'],
  tags: ['BJT', 'transistor', 'common emitter', 'small-signal model'],
  outline: [
    'Operation and regions',
    'CE, CB, CC characteristics',
    'Biasing; small-signal model',
  ],
})
