import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'RNA Processing and Splicing',
  summary: 'Capping, polyadenylation, splicing and alternative splicing, and RNA-mediated regulation.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['biology/molecular-biology/eukaryotic-transcription'],
  tags: ['splicing', 'alternative splicing', 'mRNA processing', 'microRNA', 'RNA interference'],
  outline: [
    'Capping and polyadenylation',
    'Spliceosome; alternative splicing',
    'miRNA, siRNA and regulatory RNAs',
  ],
})
