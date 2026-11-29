import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Kidney and Body Fluids',
  summary: 'Filtration, reabsorption and secretion, and water, electrolyte and acid–base balance.',
  level: 'undergraduate',
  status: 'planned',
  order: 9,
  prerequisites: ['biology/physiology/cardiovascular-system'],
  tags: ['kidney', 'glomerular filtration', 'osmoregulation', 'acid-base balance'],
  outline: [
    'Glomerular filtration',
    'Tubular transport; countercurrent multiplication',
    'Water, electrolyte and acid–base balance',
  ],
})
