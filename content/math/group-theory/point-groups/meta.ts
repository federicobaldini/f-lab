import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Point Groups',
  summary: 'Symmetry elements and operations of molecules and crystals, and the classification of point groups.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['math/group-theory/homomorphisms-and-actions', 'math/linear-algebra/affine-euclidean-geometry'],
  tags: ['point group', 'symmetry operation', 'molecular symmetry', 'Schoenflies notation'],
  outline: [
    'Rotations, reflections, inversion, improper rotations',
    'Point-group classification flowchart; figure: symmetry elements of a molecule',
    'Crystallographic restriction',
  ],
})
