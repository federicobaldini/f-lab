import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Virtual Memory',
  summary: 'Demand paging, page replacement and thrashing.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['engineering/operating-systems/memory-management'],
  tags: ['virtual memory', 'demand paging', 'page replacement', 'thrashing', 'LRU'],
  outline: [
    'Demand paging; page faults',
    'FIFO, optimal, LRU replacement',
    'Working set and thrashing',
  ],
})
