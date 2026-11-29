import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Gene Silencing and Genome Editing',
  summary: 'RNAi, knockouts and Cre/lox, TALENs and CRISPR–Cas9, base and prime editing.',
  level: 'undergraduate',
  status: 'planned',
  order: 10,
  prerequisites: ['biology/molecular-biology/recombinant-dna', 'biology/molecular-biology/rna-processing'],
  tags: ['CRISPR', 'genome editing', 'RNAi', 'knockout', 'Cre-lox'],
  outline: [
    'RNAi and antisense',
    'Cre/lox; transgenics; inducible systems',
    'CRISPR–Cas9; base and prime editing',
  ],
})
