import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Memory Systems and Address Decoding',
  summary: 'Memory chips, address decoding, the memory hierarchy and caches.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['engineering/computer-architecture/instruction-sets'],
  tags: ['memory', 'address decoding', 'cache', 'memory hierarchy'],
  outline: [
    'Memory organisation; address decoding',
    'Memory hierarchy and locality',
    'Caches: mapping, replacement, write policies',
  ],
})
