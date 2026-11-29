import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Transactions and Isolation',
  summary: 'ACID properties, isolation levels, concurrency control and recovery.',
  level: 'undergraduate',
  status: 'planned',
  order: 8,
  prerequisites: ['engineering/databases/sql'],
  tags: ['transaction', 'ACID', 'isolation level', 'concurrency control', 'serialisability'],
  outline: [
    'ACID properties',
    'Anomalies and isolation levels',
    'Locking and two-phase locking; logging and recovery',
  ],
})
