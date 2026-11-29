import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Persistence and Object–Relational Mapping',
  summary: 'JDBC, the DAO pattern, the object–relational impedance mismatch and ORM.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['engineering/web-technologies/server-side', 'engineering/databases/transactions'],
  tags: ['ORM', 'JDBC', 'DAO pattern', 'Hibernate', 'impedance mismatch'],
  outline: [
    'Direct access with JDBC',
    'DAO pattern',
    'ORM (Hibernate, entity beans); transactions and isolation',
  ],
})
