import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'No-Cloning and Teleportation',
  summary: 'Distinguishability and fidelity, the no-cloning theorem, teleportation and dense coding.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['physics/quantum-information/entanglement'],
  tags: ['no-cloning theorem', 'teleportation', 'dense coding', 'fidelity'],
  outline: [
    'Fidelity and distinguishability',
    'No-cloning theorem',
    'Teleportation; dense coding; quantum key distribution',
  ],
})
