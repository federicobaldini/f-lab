import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Time Response',
  summary: 'Step responses of first- and second-order systems, overshoot and settling time, and the effect of zeros.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['engineering/control-systems/transfer-functions'],
  tags: ['step response', 'overshoot', 'settling time', 'damping ratio', 'second-order system'],
  outline: [
    'First-order systems',
    'Second-order systems: damping ratio, overshoot, settling',
    'Dominant poles; effect of zeros',
  ],
})
