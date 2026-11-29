import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Fission and Fusion',
  summary: 'The physics of fission and fusion, chain reactions, reactors and the four-factor formula.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['physics/nuclear-and-particle-physics/radioactivity', 'physics/nuclear-and-particle-physics/nuclear-models'],
  tags: ['fission', 'fusion', 'chain reaction', 'nuclear reactor', 'four-factor formula'],
  outline: [
    'Fission physics; neutron multiplication; four-factor formula',
    'Reactor types and the fuel cycle',
    'Fusion: Lawson criterion; magnetic and inertial confinement',
  ],
})
