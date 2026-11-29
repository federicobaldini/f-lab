import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Spectral Theorem and Quadratic Forms',
  summary: 'Real symmetric matrices are orthogonally diagonalisable; classification of quadratic forms and Sylvester’s law of inertia.',
  level: 'undergraduate',
  status: 'planned',
  order: 9,
  prerequisites: ['math/linear-algebra/eigenvalues', 'math/linear-algebra/inner-product-spaces'],
  tags: ['spectral theorem', 'symmetric matrix', 'quadratic form', 'Sylvester', 'conics'],
  outline: [
    'Spectral theorem for symmetric (and Hermitian) matrices',
    'Signature and Sylvester’s law; definiteness tests',
    'Classification of conics and quadrics',
  ],
})
