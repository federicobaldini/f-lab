import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Functional Dependencies and Normalisation',
  summary: 'Anomalies, functional dependencies, 3NF and BCNF, lossless decomposition and dependency preservation.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['engineering/databases/relational-model'],
  tags: ['normalisation', 'functional dependency', 'BCNF', '3NF', 'lossless join'],
  outline: [
    'Anomalies and functional dependencies; closure',
    'BCNF and 3NF; lossless and dependency-preserving decompositions',
    '3NF synthesis algorithm',
  ],
})
