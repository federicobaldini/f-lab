import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Electronic Structure of Molecules',
  summary: 'The molecular Hamiltonian, H₂⁺ and H₂, LCAO and variational principle, configuration interaction, and Walsh diagrams for triatomics.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['physics/atomic-and-molecular-physics/chemical-bond', 'chemistry/physical-chemistry/molecular-symmetry'],
  tags: ['LCAO', 'variational principle', 'Walsh diagram', 'potential energy surface', 'configuration interaction'],
  outline: [
    'Born–Oppenheimer; potential energy surfaces',
    'H₂: MO vs VB; configuration interaction',
    'Diatomic MO diagrams; Walsh diagrams for AH₂',
  ],
})
