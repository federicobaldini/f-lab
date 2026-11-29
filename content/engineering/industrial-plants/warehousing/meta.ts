import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Warehousing',
  summary: 'Storage assignment, ABC analysis, manual and automated warehouses and their throughput.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['engineering/industrial-plants/material-handling'],
  tags: ['warehouse', 'AS/RS', 'ABC analysis', 'storage assignment'],
  outline: [
    'ABC analysis; storage assignment policies',
    'Manual warehouse sizing',
    'AS/RS, shuttle and vertical systems; throughput',
  ],
})
