import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Main-Group Chemistry',
  summary: 'Trends and characteristic chemistry of groups 1, 2 and 13–18.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['chemistry/inorganic-chemistry/inorganic-solids', 'chemistry/inorganic-chemistry/redox-diagrams'],
  tags: ['main group', 'alkali metals', 'halogens', 'noble gases'],
  outline: [
    's-block',
    'p-block trends: inert pair, multiple bonding',
    'Characteristic compounds',
  ],
})
