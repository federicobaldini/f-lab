import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Quantum Gates and Circuits',
  summary: 'Single- and two-qubit gates, universality and quantum parallelism.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['physics/quantum-information/entanglement'],
  tags: ['quantum gate', 'quantum circuit', 'CNOT', 'Hadamard', 'universality'],
  outline: [
    'Single-qubit gates; CNOT',
    'Universal gate sets',
    'Quantum parallelism; Deutsch–Jozsa',
  ],
})
