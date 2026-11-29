import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Quantum Information: An Overview',
  summary: 'What qubits can do that bits cannot, and what nature forbids (cloning) and allows (teleportation).',
  level: 'introductory',
  status: 'planned',
  order: 0,
  prerequisites: [],
  tags: ['quantum information', 'qubit', 'entanglement', 'quantum computing'],
  outline: [
    'Central question: computing and communicating with quantum states',
    'History: from EPR and Bell to quantum algorithms',
    'Map of the subject',
  ],
})
