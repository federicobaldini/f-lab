import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Linear Algebra: An Overview',
  summary: 'Why linearity is everywhere, and how one theory of vector spaces and linear maps solves linear systems, describes geometry and diagonalises operators.',
  level: 'introductory',
  status: 'planned',
  order: 0,
  prerequisites: [],
  tags: ['linear algebra', 'vector space', 'matrix', 'eigenvalue'],
  outline: [
    'Central question: solving linear systems and understanding linear maps',
    'History: from elimination to the abstract vector space',
    'Map of the subject',
  ],
})
