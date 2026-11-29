import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Balancing and Vibrations',
  summary: 'Balancing of rotors and reciprocating machines, free and forced vibration, isolation, and rotor critical speeds.',
  level: 'undergraduate',
  status: 'planned',
  order: 10,
  prerequisites: ['engineering/mechanisms-and-machines/machine-dynamics', 'physics/classical-mechanics/oscillations'],
  tags: ['balancing', 'vibration isolation', 'critical speed', 'Jeffcott rotor'],
  outline: [
    'Static and dynamic balancing; slider-crank inertia forces',
    'One-DOF vibrations; isolation; transmissibility',
    'Jeffcott rotor and critical speed',
  ],
})
