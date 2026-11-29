import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Magnetism, Superconductivity and Superfluidity',
  summary: 'A qualitative tour of collective quantum phenomena and the materials behind quantum technologies.',
  level: 'undergraduate',
  status: 'planned',
  order: 9,
  prerequisites: ['physics/condensed-matter/band-theory', 'physics/statistical-mechanics/ising-model'],
  tags: ['ferromagnetism', 'superconductivity', 'superfluidity', 'quantum materials'],
  outline: [
    'Ferromagnets and exchange',
    'Superconductors and superfluids: phenomenology',
    'Quantum materials for computing and sensing',
  ],
})
