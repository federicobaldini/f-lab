import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Redox Stability Diagrams',
  summary: 'Latimer, Frost, Pourbaix and Ellingham diagrams and what they predict.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['chemistry/general-chemistry/electrochemistry'],
  tags: ['Latimer diagram', 'Frost diagram', 'Pourbaix diagram', 'Ellingham diagram', 'disproportionation'],
  outline: [
    'Latimer and Frost diagrams; disproportionation',
    'Pourbaix diagrams; figure: iron in water',
    'Ellingham diagrams and metal extraction',
  ],
})
