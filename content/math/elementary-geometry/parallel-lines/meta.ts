import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Parallel Lines',
  summary:
    'Angles formed by a transversal, the parallel postulate and its equivalents (Playfair), and its key consequence: the angles of a triangle sum to 180°.',
  level: 'introductory',
  status: 'planned',
  order: 3,
  prerequisites: ['math/elementary-geometry/triangles-and-congruence'],
  tags: ['parallel lines', 'parallel postulate', 'Playfair axiom', 'angle sum', 'transversal'],
  outline: [
    'Alternate, corresponding and co-interior angles',
    'Existence of parallels without the fifth postulate; uniqueness needs it',
    'Playfair’s axiom and other equivalents',
    'Angle sum of a triangle and of a convex polygon',
    'Remark: hyperbolic and spherical triangles (interactive comparison)',
  ],
})
