import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Virology',
  summary: 'Virus structure and classification, entry, replication strategies of DNA, RNA and retroviruses, and cultivation and quantification.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['biology/molecular-biology/translation', 'biology/microbiology/prokaryotic-cell'],
  tags: ['virus', 'bacteriophage', 'retrovirus', 'viral replication', 'capsid'],
  outline: [
    'Capsid, envelope, genome; classification',
    'Entry and replication cycle; Baltimore classes',
    'Cultivation and plaque assays; the virosphere',
  ],
})
