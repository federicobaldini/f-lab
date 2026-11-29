import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Linkage and Genetic Mapping',
  summary: 'Recombination frequency, three-point crosses, interference and map functions.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['biology/genetics/chromosome-theory'],
  tags: ['linkage', 'recombination frequency', 'genetic map', 'three-point cross', 'interference'],
  outline: [
    'Recombination and map distance',
    'Three-point crosses; coincidence and interference',
    'Map functions',
  ],
})
