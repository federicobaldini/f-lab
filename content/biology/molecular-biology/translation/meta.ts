import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Genetic Code and Translation',
  summary: 'The triplet code and its deciphering, tRNA, the ribosome and protein synthesis.',
  level: 'undergraduate',
  status: 'planned',
  order: 8,
  prerequisites: ['biology/molecular-biology/nucleic-acids'],
  tags: ['genetic code', 'translation', 'ribosome', 'tRNA', 'codon'],
  outline: [
    'Code properties; deciphering experiments',
    'tRNA charging; ribosome structure',
    'Initiation, elongation, termination',
  ],
})
