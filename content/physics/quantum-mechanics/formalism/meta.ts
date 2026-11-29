import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Dirac Formalism and Representations',
  summary: 'Bras and kets, position and momentum representations, canonical commutators, Schrödinger and Heisenberg pictures and Ehrenfest’s theorem.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['physics/quantum-mechanics/postulates', 'math/functional-analysis/operators'],
  tags: ['Dirac notation', 'commutator', 'Heisenberg picture', 'Ehrenfest theorem', 'momentum representation'],
  outline: [
    'Bra-ket notation; orthonormal bases; continuous spectra',
    'Canonical quantisation; [x, p] = iħ; position and momentum representations',
    'Schrödinger, Heisenberg, interaction pictures; Ehrenfest',
  ],
})
