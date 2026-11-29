import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Hash Tables',
  summary: 'Hash functions, collisions, chaining and open addressing, and expected constant-time access.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['engineering/algorithms-and-data-structures/linear-structures', 'math/probability/random-variables'],
  tags: ['hash table', 'hash function', 'collision', 'load factor', 'hash map'],
  outline: [
    'Hash functions; load factor',
    'Chaining and open addressing',
    'Expected cost analysis',
  ],
})
