import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Conceptual Design with E-R',
  summary: 'Entities, relationships, attributes, identifiers and hierarchies; requirements analysis and design patterns.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['engineering/databases/dbms'],
  tags: ['entity-relationship', 'conceptual design', 'cardinality', 'generalisation'],
  outline: [
    'E-R constructs; cardinalities; identifiers',
    'Generalisations and hierarchies',
    'Requirements analysis; top-down and bottom-up strategies; patterns',
  ],
})
