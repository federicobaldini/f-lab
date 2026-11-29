import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Trees and Binary Search Trees',
  summary: 'Binary trees, traversals and binary search trees, and why balance matters.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['engineering/algorithms-and-data-structures/linear-structures'],
  tags: ['binary tree', 'binary search tree', 'tree traversal', 'balanced tree'],
  outline: [
    'Binary trees; traversals',
    'Binary search trees: search, insert, delete',
    'Balance and height',
  ],
})
