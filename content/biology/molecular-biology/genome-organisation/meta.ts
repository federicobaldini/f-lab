import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Genes, Genomes and Chromatin',
  summary: 'Gene structure, genome size and content, nucleosomes and higher-order chromatin.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['biology/molecular-biology/nucleic-acids'],
  tags: ['genome', 'gene', 'chromatin', 'nucleosome', 'chromosome'],
  outline: [
    'Gene structure in prokaryotes and eukaryotes',
    'Genome content; repeats; C-value paradox',
    'Nucleosomes and chromatin compaction',
  ],
})
