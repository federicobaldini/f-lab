import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Quantum Model Systems for Chemistry',
  summary: 'Particle in a box, on a ring and on a sphere, rigid rotor and harmonic oscillator as models of molecular motion; numerical solution.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['physics/quantum-mechanics/one-dimensional-potentials', 'math/partial-differential-equations/special-functions'],
  tags: ['particle in a box', 'particle on a ring', 'rigid rotor', 'quantum chemistry'],
  outline: [
    'Box, ring, sphere; conjugated dyes as boxes',
    'Rigid rotor and harmonic oscillator',
    'Numerical solution of the 1D Schrödinger equation',
  ],
})
