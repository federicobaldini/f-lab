import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Relational Algebra',
  summary: 'Selection, projection, join, set operations and division; three-valued logic and outer joins; equivalence rules.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['engineering/databases/relational-model'],
  tags: ['relational algebra', 'join', 'selection', 'projection', 'outer join'],
  outline: [
    'Selection, projection, renaming; natural and theta join',
    'Union, difference, intersection, division',
    'Nulls and three-valued logic; outer joins; equivalence rules',
  ],
})
