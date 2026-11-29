import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Crystal Symmetry and Space Groups',
  summary: 'Crystal systems and classes, Bravais lattices, screw axes and glide planes, space groups and the International Tables.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['physics/condensed-matter/crystal-lattices', 'math/group-theory/point-groups'],
  tags: ['space group', 'crystal system', 'screw axis', 'glide plane', 'International Tables'],
  outline: [
    'Crystal systems and the 32 classes',
    'Screw axes and glide planes; space groups',
    'Asymmetric unit; reading the International Tables',
  ],
})
