import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Eigenvalues and Diagonalisation',
  summary: 'Eigenvalues, eigenspaces, the characteristic polynomial, and when a matrix is diagonalisable.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['math/linear-algebra/determinants'],
  tags: ['eigenvalue', 'eigenvector', 'characteristic polynomial', 'diagonalisation', 'multiplicity'],
  outline: [
    'Eigenvectors and eigenspaces; characteristic polynomial',
    'Algebraic and geometric multiplicity; criterion for diagonalisability',
    'Figure: how a 2×2 matrix deforms the unit circle; Jordan form (statement)',
  ],
})
