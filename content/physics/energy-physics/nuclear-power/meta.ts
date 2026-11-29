import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Nuclear Power',
  summary: 'Fission reactors (PWR, BWR, Gen IV, SMR), the fuel cycle and waste, and the prospects of fusion.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['physics/energy-physics/energy-scales', 'physics/nuclear-and-particle-physics/fission-and-fusion'],
  tags: ['nuclear reactor', 'PWR', 'fuel cycle', 'nuclear waste', 'fusion energy'],
  outline: [
    'Reactor physics; criticality; PWR and BWR',
    'Fuel cycle and waste management',
    'Gen IV, SMR, ADS; fusion prospects',
  ],
})
