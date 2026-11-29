import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Chemical Bond',
  summary: 'The H₂⁺ ion, the Born–Oppenheimer approximation, LCAO molecular orbitals, covalent and ionic bonding.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['physics/atomic-and-molecular-physics/many-electron-atoms'],
  tags: ['Born-Oppenheimer', 'LCAO', 'molecular orbital', 'H2+ ion', 'covalent bond'],
  outline: [
    'Born–Oppenheimer approximation',
    'H₂⁺: bonding and antibonding orbitals',
    'H₂; ionic and covalent bonds; computational methods outlook',
  ],
})
