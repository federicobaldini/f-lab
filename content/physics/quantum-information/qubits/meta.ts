import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Qubits, Pure and Mixed States',
  summary: 'The qubit, the Bloch sphere, density matrices and measurement.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['physics/quantum-mechanics/two-state-systems'],
  tags: ['qubit', 'density matrix', 'Bloch sphere', 'mixed state'],
  outline: [
    'Pure states; Bloch sphere',
    'Density matrices; mixed states',
    'Projective and generalised measurements',
  ],
})
