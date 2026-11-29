import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'DNA Repair and Recombination',
  summary: 'Mismatch, base and nucleotide excision repair, double-strand break repair and homologous recombination.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['biology/molecular-biology/replication'],
  tags: ['DNA repair', 'mismatch repair', 'homologous recombination', 'NHEJ', 'mutagenesis'],
  outline: [
    'Damage and mutagens',
    'BER, NER, mismatch repair',
    'HR and NHEJ; transposons',
  ],
})
