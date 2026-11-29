import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Photons, Phonons and Bose–Einstein Condensation',
  summary: 'Planck’s law, the Debye model of solids, and Bose–Einstein condensation.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['physics/statistical-mechanics/quantum-statistics'],
  tags: ['blackbody radiation', 'Planck law', 'phonon', 'Debye model', 'Bose-Einstein condensation'],
  outline: [
    'Photon gas: Planck’s law, Stefan–Boltzmann',
    'Phonons: Einstein and Debye heat capacities',
    'Bose–Einstein condensation',
  ],
})
