import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Lipids and Membranes',
  summary: 'Fatty acids, triglycerides, phospholipids, sphingolipids, steroids and the assembly of membranes.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['chemistry/organic-chemistry/functional-groups'],
  tags: ['lipid', 'fatty acid', 'phospholipid', 'cholesterol', 'membrane'],
  outline: [
    'Fatty acids and triglycerides',
    'Phospholipids, sphingolipids, cholesterol, terpenes',
    'Self-assembly into bilayers',
  ],
})
