import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Power Systems and Electrical Safety',
  summary: 'Generation and transmission, DC vs AC, overcurrent and protection devices, earthing and differential protection.',
  level: 'undergraduate',
  status: 'planned',
  order: 8,
  prerequisites: ['engineering/circuit-theory/three-phase'],
  tags: ['power grid', 'fuse', 'circuit breaker', 'earthing', 'residual current device'],
  outline: [
    'Generation and transmission; DC vs AC lines',
    'Overcurrents, overvoltages; fuses and relays',
    'Earthing and residual-current protection',
  ],
})
