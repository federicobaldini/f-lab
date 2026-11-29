import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Recombinant DNA Technology',
  summary: 'Restriction enzymes, vectors and cloning, PCR, sequencing (Sanger to nanopore) and heterologous expression.',
  level: 'undergraduate',
  status: 'planned',
  order: 9,
  prerequisites: ['biology/molecular-biology/replication', 'biology/molecular-biology/translation'],
  tags: ['cloning', 'PCR', 'DNA sequencing', 'restriction enzyme', 'vector'],
  outline: [
    'Restriction, ligation, transformation; vectors',
    'PCR and qPCR',
    'Sanger and next-generation sequencing',
  ],
})
