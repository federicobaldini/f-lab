import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Harmonic Oscillator',
  summary: 'Hermite functions and ladder operators: the spectrum ħω(n + ½) two ways.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['physics/quantum-mechanics/one-dimensional-potentials', 'physics/quantum-mechanics/formalism'],
  tags: ['harmonic oscillator', 'ladder operators', 'Hermite polynomials', 'zero-point energy'],
  outline: [
    'Analytic solution; Hermite functions',
    'Ladder operators; number operator',
    'Coherent states',
  ],
})
