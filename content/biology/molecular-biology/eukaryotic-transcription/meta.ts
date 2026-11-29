import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Eukaryotic Transcription and Its Regulation',
  summary: 'RNA polymerases, promoters, enhancers, transcription factors and chromatin-based regulation.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['biology/molecular-biology/prokaryotic-transcription'],
  tags: ['transcription factor', 'enhancer', 'promoter', 'epigenetics', 'chromatin remodelling'],
  outline: [
    'Polymerases I, II, III; general factors',
    'Enhancers, activators, mediator',
    'Histone modifications and DNA methylation',
  ],
})
