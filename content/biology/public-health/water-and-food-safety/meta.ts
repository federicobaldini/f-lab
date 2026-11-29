import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Water and Food Safety',
  summary: 'Waterborne and foodborne pathogens, drinking-water treatment, water safety plans and HACCP.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['biology/public-health/infectious-disease-control', 'biology/microbiology/microbiological-techniques'],
  tags: ['water quality', 'HACCP', 'foodborne illness', 'water treatment'],
  outline: [
    'Drinking-water quality and treatment',
    'Water safety plans',
    'Food hygiene and HACCP',
  ],
})
