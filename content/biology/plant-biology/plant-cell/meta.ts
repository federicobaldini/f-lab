import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Plant Cell',
  summary: 'Cell wall, vacuole and plastids, and how plant cells differ from animal, fungal and algal cells.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['biology/cell-biology/organelles-and-protein-sorting'],
  tags: ['plant cell', 'cell wall', 'chloroplast', 'vacuole', 'plastid'],
  outline: [
    'Cell wall structure and growth',
    'Plastids and the chloroplast genome',
    'Vacuoles; fungal and algal cell features',
  ],
})
