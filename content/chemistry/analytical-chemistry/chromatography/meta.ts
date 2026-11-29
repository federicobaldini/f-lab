import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Principles of Chromatography',
  summary: 'Retention, plate theory, band broadening and the van Deemter equation, selectivity and resolution.',
  level: 'undergraduate',
  status: 'planned',
  order: 8,
  prerequisites: ['chemistry/analytical-chemistry/sampling-and-preparation'],
  tags: ['chromatography', 'van Deemter equation', 'resolution', 'theoretical plate', 'retention factor'],
  outline: [
    'Partition and retention',
    'Plates and band broadening; van Deemter; figure: plate height vs flow',
    'Resolution and its optimisation',
  ],
})
