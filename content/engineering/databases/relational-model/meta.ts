import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Relational Model',
  summary: 'Domains, tuples, relations, null values, keys and integrity constraints.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['engineering/databases/dbms', 'math/foundations/sets-functions-relations'],
  tags: ['relational model', 'relation', 'primary key', 'foreign key', 'integrity constraint'],
  outline: [
    'Relations, attributes, tuples; first normal form',
    'Null values',
    'Keys and referential integrity',
  ],
})
