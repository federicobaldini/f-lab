import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Bacterial Genetics and Gene Exchange',
  summary: 'Operons and regulons, microbial genomes, transformation, conjugation, transduction and mobile elements.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['biology/microbiology/prokaryotic-cell', 'biology/molecular-biology/prokaryotic-transcription'],
  tags: ['horizontal gene transfer', 'conjugation', 'transduction', 'plasmid', 'transposon'],
  outline: [
    'Genes, operons, regulons; genomes',
    'Transformation, conjugation, transduction',
    'Plasmids and transposons',
  ],
})
