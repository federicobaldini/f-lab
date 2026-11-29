import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Molecular Symmetry',
  summary: 'Applying point groups and character tables to molecular orbitals, vibrations and selection rules.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['math/group-theory/symmetry-in-quantum-mechanics'],
  tags: ['molecular symmetry', 'character table', 'normal modes', 'selection rule'],
  outline: [
    'Assigning point groups to molecules',
    'Symmetry of normal modes; IR and Raman activity',
    'Symmetry-adapted orbitals',
  ],
})
