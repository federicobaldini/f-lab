import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Logical Design',
  summary: 'Translating E-R schemas to relations: removing hierarchies and multivalued attributes, choosing keys and optimising for the workload.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['engineering/databases/er-modelling', 'engineering/databases/relational-model'],
  tags: ['logical design', 'schema translation', 'restructuring', 'redundancy'],
  outline: [
    'Restructuring: hierarchies, multivalued attributes, identifiers',
    'Workload-driven optimisation; redundancy; partitioning and merging',
    'Translation of entities and relationships',
  ],
})
