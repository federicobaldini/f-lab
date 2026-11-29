import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Microbial Growth',
  summary: 'Growth curves and exponential growth, measuring populations, and environmental factors.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['biology/microbiology/prokaryotic-cell', 'math/differential-equations/first-order-equations'],
  tags: ['microbial growth', 'growth curve', 'exponential growth', 'chemostat'],
  outline: [
    'Growth curve; doubling time',
    'Counting methods',
    'Temperature, pH, oxygen; chemostat',
  ],
})
