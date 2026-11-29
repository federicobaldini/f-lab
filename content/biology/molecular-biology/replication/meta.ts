import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'DNA Replication',
  summary: 'Semiconservative replication, the replisome, origins, telomeres and fidelity.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['biology/molecular-biology/genome-organisation'],
  tags: ['DNA replication', 'DNA polymerase', 'replication fork', 'telomere', 'Meselson-Stahl'],
  outline: [
    'Meselson–Stahl; semiconservative replication',
    'Replisome; leading and lagging strands',
    'Eukaryotic origins; telomeres',
  ],
})
