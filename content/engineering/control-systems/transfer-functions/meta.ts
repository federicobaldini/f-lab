import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Transfer Functions and Block Diagrams',
  summary: 'From state space to transfer functions via Laplace, poles, zeros and modes, and block-diagram algebra.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['engineering/control-systems/state-space-models', 'math/fourier-analysis/laplace-transform'],
  tags: ['transfer function', 'poles and zeros', 'block diagram', 'system modes'],
  outline: [
    'Transfer function from state space',
    'Poles, zeros, modes',
    'Series, parallel and feedback interconnections',
  ],
})
