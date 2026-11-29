import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Order Picking',
  summary: 'Picker-to-parts and parts-to-picker systems, forward-reserve allocation and clustering of products.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['engineering/industrial-plants/warehousing'],
  tags: ['order picking', 'forward-reserve', 'clustering', 'travel time'],
  outline: [
    'Picking systems',
    'Fast-pick area sizing',
    'Similarity-based clustering',
  ],
})
