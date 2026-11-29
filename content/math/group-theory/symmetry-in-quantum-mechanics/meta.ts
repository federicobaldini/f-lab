import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Symmetry and Quantum Mechanics',
  summary: 'Symmetry of the Hamiltonian, degeneracy, symmetry-adapted bases and selection rules from vanishing integrals.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['math/group-theory/representations', 'physics/quantum-mechanics/formalism'],
  tags: ['selection rule', 'degeneracy', 'symmetry-adapted basis', 'direct product'],
  outline: [
    'Commuting symmetry operators; degeneracy',
    'Projection operators; symmetry-adapted combinations',
    'Direct products and selection rules',
  ],
})
