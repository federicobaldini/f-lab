import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Stem Cells and Differentiation',
  summary: 'Potency, stem-cell niches and how cells acquire specialised fates.',
  level: 'undergraduate',
  status: 'planned',
  order: 9,
  prerequisites: ['biology/cell-biology/cell-cycle', 'biology/cell-biology/cell-signalling'],
  tags: ['stem cell', 'differentiation', 'potency', 'niche'],
  outline: [
    'Totipotency to unipotency',
    'Niches and asymmetric division',
    'Differentiation and reprogramming',
  ],
})
