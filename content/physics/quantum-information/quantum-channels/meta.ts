import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Open Systems, Channels and Entropy',
  summary: 'Quantum channels, Shannon and von Neumann entropy and mutual information.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['physics/quantum-information/entanglement', 'physics/statistical-mechanics/canonical-ensemble'],
  tags: ['quantum channel', 'von Neumann entropy', 'decoherence', 'mutual information'],
  outline: [
    'Open-system evolution; Kraus operators; decoherence',
    'Shannon and von Neumann entropy; mutual information',
  ],
})
