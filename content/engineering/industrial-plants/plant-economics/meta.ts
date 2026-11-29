import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Plant Classification and Techno-Economic Optimisation',
  summary: 'Classifying plants and choosing designs that minimise total production cost.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['engineering/engineering-economics/investment-appraisal'],
  tags: ['plant design', 'cost optimisation', 'economic optimum'],
  outline: [
    'Plant types',
    'Minimum total cost: investment vs operating costs',
    'Economic pipe diameter as an example',
  ],
})
