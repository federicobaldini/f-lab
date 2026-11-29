import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Network Analysis',
  summary: 'Graphs, trees and cut-sets; nodal and mesh analysis; Thévenin and Norton theorems.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['engineering/circuit-theory/components-and-kirchhoff', 'math/linear-algebra/linear-systems'],
  tags: ['nodal analysis', 'mesh analysis', 'Thévenin theorem', 'Norton theorem', 'circuit graph'],
  outline: [
    'Circuit graphs, trees, co-trees, cut-sets',
    'Nodal and mesh methods',
    'Superposition; Thévenin and Norton',
  ],
})
