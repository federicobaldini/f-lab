import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Databases: An Overview',
  summary: 'How a database stores shared, persistent data, and how the relational model makes querying it declarative.',
  level: 'introductory',
  status: 'planned',
  order: 0,
  prerequisites: [],
  tags: ['database', 'relational model', 'SQL', 'normalisation'],
  outline: [
    'Central question: storing and querying shared data reliably',
    'History: from file systems to Codd’s relational model',
    'Map of the subject',
  ],
})
