import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Charge, Coulomb’s Law and the Electric Field',
  summary: 'Charge quantisation and conservation, Coulomb’s law, superposition and field lines.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['physics/classical-mechanics/newton-laws', 'math/multivariable-calculus/multiple-integrals'],
  tags: ['electric charge', 'Coulomb law', 'electric field', 'superposition'],
  outline: [
    'Charge quantisation and conservation; units',
    'Coulomb’s law and superposition; continuous distributions',
    'Field lines',
  ],
})
