import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Physical Platforms',
  summary: 'Superconducting qubits, cold atoms, trapped ions, spins in solids and quantum simulators.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['physics/quantum-information/quantum-circuits', 'physics/quantum-optics/laser-cooling'],
  tags: ['superconducting qubit', 'trapped ions', 'quantum simulator', 'cold atoms'],
  outline: [
    'Superconducting circuits; trapped ions; neutral atoms; solid-state spins',
    'Digital vs analog quantum simulation',
    'Strengths and limits of each platform',
  ],
})
