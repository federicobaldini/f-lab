import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Determinants',
  summary: 'The determinant as the unique alternating multilinear form, its geometric meaning as signed volume, Laplace expansion and inverse matrices.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['math/linear-algebra/linear-maps'],
  tags: ['determinant', 'Laplace expansion', 'signed volume', 'inverse matrix', 'Cramer rule'],
  outline: [
    'Permutations and the alternating multilinear definition',
    'Signed volume; Binet; det A ≠ 0 iff A invertible',
    'Laplace expansion, adjugate, Cramer’s rule',
  ],
})
