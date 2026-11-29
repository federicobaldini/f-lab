import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Transcription and Gene Regulation in Prokaryotes',
  summary: 'RNA polymerase and σ factors, operons, the lac and trp systems, and the λ switch.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['biology/molecular-biology/genome-organisation'],
  tags: ['transcription', 'operon', 'lac operon', 'repressor', 'lambda phage'],
  outline: [
    'RNA polymerase; promoters; termination',
    'lac and trp operons; attenuation',
    'Bacteriophage λ lysis–lysogeny switch',
  ],
})
