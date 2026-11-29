import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Glycolysis, Gluconeogenesis and Glycogen',
  summary: 'The glycolytic pathway and its regulation, gluconeogenesis and the Cori cycle, glycogen and the pentose phosphate pathway.',
  level: 'undergraduate',
  status: 'planned',
  order: 8,
  prerequisites: ['biology/biochemistry/bioenergetics', 'biology/biochemistry/carbohydrates'],
  tags: ['glycolysis', 'gluconeogenesis', 'glycogen', 'pentose phosphate pathway', 'Cori cycle'],
  outline: [
    'Glycolysis step by step; regulation',
    'Gluconeogenesis; Cori cycle',
    'Glycogen metabolism; pentose phosphate pathway',
  ],
})
