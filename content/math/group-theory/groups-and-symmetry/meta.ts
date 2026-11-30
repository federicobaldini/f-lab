import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Groups and Symmetry',
  summary: 'Groups as sets of symmetries, multiplication tables, subgroups, cosets and Lagrange’s theorem.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['math/linear-algebra/algebraic-structures', 'math/elementary-geometry/transformations'],
  tags: ['group', 'symmetry', 'subgroup', 'Lagrange theorem', 'coset'],
  outline: [
    'Symmetries of a square; group axioms; multiplication tables',
    'Subgroups, cosets, Lagrange’s theorem',
    'Cyclic and dihedral groups',
  ],
})
