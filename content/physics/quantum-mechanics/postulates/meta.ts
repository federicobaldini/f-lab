import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'States, Observables and Measurement',
  summary: 'Superposition, observables as self-adjoint operators, spectra, measurement and state reduction, compatible observables and uncertainty.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['physics/quantum-mechanics/schrodinger-equation', 'math/linear-algebra/spectral-theorem'],
  tags: ['postulates', 'observable', 'measurement', 'uncertainty principle', 'superposition'],
  outline: [
    'States, superposition, observables',
    'Measurement, probabilities, state reduction; expectation values',
    'Compatible observables; Robertson uncertainty relation',
  ],
})
