import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Transients',
  summary: 'RC, RL and RLC circuits, state equations, first- and second-order responses.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['engineering/circuit-theory/network-analysis', 'math/differential-equations/constant-coefficients'],
  tags: ['transient', 'RC circuit', 'RLC circuit', 'time constant', 'state equations'],
  outline: [
    'State variables and continuity',
    'First-order circuits; time constant',
    'Second-order circuits; damping',
  ],
})
