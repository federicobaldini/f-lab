import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Fermi Gas and Shell Models',
  summary: 'The nucleus as a Fermi gas, magic numbers and the shell model with spin–orbit coupling.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['physics/nuclear-and-particle-physics/nuclear-structure', 'physics/quantum-mechanics/identical-particles'],
  tags: ['shell model', 'magic numbers', 'Fermi gas', 'Woods-Saxon', 'spin-orbit'],
  outline: [
    'Fermi gas model',
    'Separation energies and magic numbers',
    'Woods–Saxon potential with spin–orbit',
  ],
})
