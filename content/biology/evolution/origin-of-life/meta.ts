import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Origin of Life',
  summary: 'Prebiotic chemistry, the RNA world, the first cells, eukaryogenesis and multicellularity.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['biology/molecular-biology/nucleic-acids'],
  tags: ['origin of life', 'RNA world', 'endosymbiosis', 'prebiotic chemistry'],
  outline: [
    'Prebiotic chemistry',
    'RNA world; protocells',
    'Endosymbiosis; origin of eukaryotes and multicellularity',
  ],
})
