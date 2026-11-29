import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Functional Genomics',
  summary: 'Measuring expression and interactions genome-wide: RNA-seq, ChIP-seq, ATAC-seq, Hi-C and genetic screens.',
  level: 'undergraduate',
  status: 'planned',
  order: 11,
  prerequisites: ['biology/molecular-biology/genome-editing'],
  tags: ['RNA-seq', 'ChIP-seq', 'Hi-C', 'genetic screen', 'functional genomics'],
  outline: [
    'Expression profiling: microarrays, RNA-seq',
    'ChIP-seq, ATAC-seq, 3C/Hi-C',
    'Pooled shRNA and sgRNA screens',
  ],
})
