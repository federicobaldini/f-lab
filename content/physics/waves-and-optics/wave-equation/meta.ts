import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Wave Equation',
  summary: 'Travelling waves, d’Alembert’s solution, harmonic waves, phase velocity and waves on a string.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['physics/classical-mechanics/oscillations', 'math/multivariable-calculus/differential'],
  tags: ['wave equation', 'd’Alembert', 'harmonic wave', 'phase velocity'],
  outline: [
    'Propagating perturbations; d’Alembert solution',
    'Harmonic waves; wavelength, frequency, wave number',
    'Transverse waves on a string; elastic waves in solids; energy, intensity, impedance',
  ],
})
