import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Two-State Systems',
  summary: 'Spin ½ in a magnetic field, Rabi oscillations, and the particle in an electromagnetic field.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['physics/quantum-mechanics/formalism'],
  tags: ['two-level system', 'Rabi oscillation', 'Pauli matrices', 'gauge'],
  outline: [
    'Two-level Hamiltonians; Pauli matrices',
    'Precession and Rabi oscillations',
    'Charged particle in an EM field; gauge invariance',
  ],
})
