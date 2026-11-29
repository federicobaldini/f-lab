import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Principles of Electromechanical Conversion',
  summary: 'Energy and co-energy, force and torque from the magnetic field, losses and heating.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['engineering/circuit-theory/magnetic-circuits', 'physics/electromagnetism/induction'],
  tags: ['co-energy', 'electromechanical conversion', 'magnetic force', 'losses'],
  outline: [
    'Energy and co-energy; force and torque',
    'Singly and doubly excited systems',
    'Losses, heating, ratings',
  ],
})
