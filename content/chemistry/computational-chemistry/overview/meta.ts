import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Computational Chemistry: An Overview',
  summary: 'Which approximations let us compute molecular structure, energies and motion, and how far each one can be trusted.',
  level: 'introductory',
  status: 'planned',
  order: 0,
  prerequisites: [],
  tags: ['computational chemistry', 'molecular dynamics', 'quantum chemistry'],
  outline: [
    'Central question: predicting chemistry by computation',
    'History: from Hartree–Fock to molecular dynamics and DFT',
    'Map of the subject',
  ],
})
