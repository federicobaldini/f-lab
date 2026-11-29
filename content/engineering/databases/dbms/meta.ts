import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Database Management Systems',
  summary: 'Information systems, the role of a DBMS, the three-level architecture, data independence, concurrency and recovery.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: [],
  tags: ['DBMS', 'data independence', 'three-level architecture', 'information system'],
  outline: [
    'Information systems and the DBMS',
    'Three-level architecture; data independence',
    'Languages, access control, concurrency, failure protection',
  ],
})
