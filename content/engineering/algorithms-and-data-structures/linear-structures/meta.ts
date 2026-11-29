import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Lists, Stacks and Queues',
  summary: 'Abstract data types and their implementations with arrays and linked lists.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['engineering/algorithms-and-data-structures/complexity'],
  tags: ['abstract data type', 'linked list', 'stack', 'queue'],
  outline: [
    'ADTs: constructors, selectors, predicates, transformers',
    'Linked lists vs arrays',
    'Stacks and queues; applications',
  ],
})
