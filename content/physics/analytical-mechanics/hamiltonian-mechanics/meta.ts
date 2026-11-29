import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Hamilton’s Equations',
  summary: 'The Legendre transform, Hamilton’s equations, phase space and Liouville’s theorem.',
  level: 'undergraduate',
  status: 'planned',
  order: 8,
  prerequisites: ['physics/analytical-mechanics/variational-principles'],
  tags: ['Hamiltonian', 'Legendre transform', 'phase space', 'Liouville theorem', 'Poisson bracket'],
  outline: [
    'Legendre transform; Hamilton’s equations',
    'Poisson brackets',
    'Liouville’s theorem: phase-space volume is conserved',
  ],
})
