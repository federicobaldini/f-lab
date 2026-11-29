import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Alkanes and Conformations',
  summary: 'Conformations of ethane, butane and cyclohexane, ring strain, and cis–trans isomerism in rings.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['chemistry/organic-chemistry/functional-groups'],
  tags: ['conformation', 'cyclohexane', 'Newman projection', 'ring strain'],
  outline: [
    'Newman projections; torsional strain',
    'Cyclohexane chair; axial and equatorial',
    'Ring strain; cis–trans rings',
  ],
})
