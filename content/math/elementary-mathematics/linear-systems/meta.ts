import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Systems of Linear Equations',
  summary:
    'Two and three linear equations in as many unknowns: substitution, comparison and elimination, the geometric picture of intersecting lines, and when a system has no or infinitely many solutions.',
  level: 'introductory',
  status: 'planned',
  order: 8,
  prerequisites: ['math/elementary-mathematics/linear-equations'],
  tags: ['system of equations', 'substitution', 'elimination', 'Cramer rule'],
  outline: [
    'Systems as simultaneous conditions; equivalent systems',
    'Substitution, comparison, elimination (reduction)',
    '2×2 determinant and Cramer’s rule',
    'Geometric meaning: two lines meet, are parallel or coincide',
    '3×3 systems and the preview of Gaussian elimination (pointer to linear algebra)',
  ],
})
