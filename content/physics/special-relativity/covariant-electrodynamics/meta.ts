import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Covariant Electrodynamics',
  summary: 'The field tensor, transformation of E and B, Maxwell’s equations in covariant form, gauge invariance and the stress-energy tensor.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['physics/special-relativity/four-vectors', 'physics/electromagnetism/maxwell-equations'],
  tags: ['field tensor', 'covariant formulation', 'gauge invariance', 'stress-energy tensor', 'four-potential'],
  outline: [
    'Four-potential and field tensor F^{μν}; transformation of E and B',
    'Maxwell’s equations and the Lorentz force in covariant form',
    'Gauge invariance; retarded potentials; stress-energy tensor',
  ],
})
