import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Prokaryotic Cell',
  summary: 'Cell envelope, Gram staining, appendages and microbial diversity.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['biology/cell-biology/cells-and-microscopy'],
  tags: ['prokaryote', 'Gram stain', 'cell envelope', 'archaea'],
  outline: [
    'Envelope: Gram-positive, Gram-negative, archaea',
    'Appendages, spores',
    'Microbial diversity and phylogeny',
  ],
})
