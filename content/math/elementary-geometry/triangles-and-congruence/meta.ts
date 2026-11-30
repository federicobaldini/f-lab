import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Triangles and Congruence',
  summary:
    'When two triangles are congruent: the SAS, ASA and SSS criteria, the isosceles triangle theorem, the exterior angle theorem and the triangle inequality.',
  level: 'introductory',
  status: 'planned',
  order: 2,
  prerequisites: ['math/elementary-geometry/axioms-and-basic-figures'],
  tags: ['triangle', 'congruence', 'isosceles triangle', 'triangle inequality', 'exterior angle'],
  outline: [
    'Congruence as superposition by rigid motions',
    'SAS, ASA, SSS criteria; why SSA fails (figure)',
    'Isosceles triangles: base angles and the converse',
    'Exterior angle theorem (without parallels)',
    'Larger side opposite larger angle; triangle inequality',
  ],
})
