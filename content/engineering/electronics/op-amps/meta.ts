import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Operational Amplifiers and Active Filters',
  summary: 'The ideal op-amp, inverting and non-inverting circuits, integrators, active filters and non-idealities.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['engineering/electronics/amplifiers', 'engineering/circuit-theory/sinusoidal-steady-state'],
  tags: ['operational amplifier', 'active filter', 'integrator', 'negative feedback'],
  outline: [
    'Ideal op-amp and virtual short',
    'Inverting, non-inverting, summing, integrator',
    'Active filters; non-idealities',
  ],
})
