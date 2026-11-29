import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Identical Particles',
  summary: 'Indistinguishability, bosons and fermions, the spin–statistics connection and Pauli exclusion.',
  level: 'undergraduate',
  status: 'planned',
  order: 11,
  prerequisites: ['physics/quantum-mechanics/spin'],
  tags: ['identical particles', 'boson', 'fermion', 'Pauli exclusion principle', 'Slater determinant'],
  outline: [
    'Exchange symmetry; bosons and fermions',
    'Pauli exclusion; Slater determinants',
    'Spin–statistics (statement)',
  ],
})
