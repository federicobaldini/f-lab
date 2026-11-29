import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Retrosynthetic Analysis',
  summary: 'Synthons and disconnections, functional-group interconversion and planning multistep syntheses.',
  level: 'undergraduate',
  status: 'planned',
  order: 16,
  prerequisites: ['chemistry/organic-chemistry/enolate-chemistry', 'chemistry/organic-chemistry/redox-and-protecting-groups'],
  tags: ['retrosynthesis', 'synthon', 'disconnection', 'total synthesis'],
  outline: [
    'Synthons and disconnections (1,2 to 1,4)',
    'FGI and umpolung',
    'Planning a synthesis',
  ],
})
