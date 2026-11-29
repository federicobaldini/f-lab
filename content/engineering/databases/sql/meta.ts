import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'SQL',
  summary: 'DDL and constraints, select–from–where, aggregation, nested queries, views, recursion, triggers and authorisation.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['engineering/databases/relational-algebra'],
  tags: ['SQL', 'query', 'aggregation', 'view', 'trigger'],
  outline: [
    'DDL and constraints; DML',
    'Select–from–where; ordering; aggregation and grouping',
    'Nested queries; views and recursive queries; triggers; authorisation',
  ],
})
