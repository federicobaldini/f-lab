import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Quantum Algorithms',
  summary: 'Grover’s search and an outline of other algorithms.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['physics/quantum-information/quantum-circuits'],
  tags: ['Grover algorithm', 'quantum algorithm', 'amplitude amplification'],
  outline: [
    'Grover’s algorithm; geometric picture',
    'Overview: Shor, simulation',
  ],
})
