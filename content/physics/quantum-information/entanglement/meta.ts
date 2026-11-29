import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Entanglement and Bell’s Theorem',
  summary: 'Composite systems, separability, the EPR argument, Bell inequalities and their experimental tests.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['physics/quantum-information/qubits'],
  tags: ['entanglement', 'Bell inequality', 'EPR', 'CHSH', 'separability'],
  outline: [
    'Tensor products; separable and entangled states; partial trace',
    'EPR argument',
    'Bell/CHSH inequality and experiments',
  ],
})
