import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Section Properties',
  summary: 'Centroid, static and second moments of area, Huygens–Steiner and principal axes.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['engineering/structural-mechanics/beam-statics', 'math/multivariable-calculus/multiple-integrals'],
  tags: ['second moment of area', 'centroid', 'principal axes', 'section modulus'],
  outline: [
    'Centroid and first moments',
    'Second moments; Huygens–Steiner',
    'Principal axes and Mohr circle of inertia',
  ],
})
