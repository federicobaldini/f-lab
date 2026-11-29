import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Electronic Structure of Atoms',
  summary: 'Orbitals and quantum numbers, electron configurations, the aufbau principle, Hund’s rule and Pauli exclusion.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['chemistry/general-chemistry/atoms-and-moles', 'physics/quantum-mechanics/hydrogen-atom'],
  tags: ['orbital', 'quantum numbers', 'electron configuration', 'aufbau', 'Hund rule'],
  outline: [
    'Quantum numbers; orbital shapes and probability densities',
    'Many-electron atoms; aufbau, Hund, Pauli',
    'Electron configurations',
  ],
})
