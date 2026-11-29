import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Work and Energy',
  summary: 'Work as a line integral, kinetic energy, conservative forces and potential energy, conservation of mechanical energy and power.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['physics/classical-mechanics/newton-laws', 'math/multivariable-calculus/conservative-fields'],
  tags: ['work', 'kinetic energy', 'potential energy', 'conservative force', 'power'],
  outline: [
    'Work–energy theorem',
    'Conservative forces: curl-free fields and potentials',
    'Energy diagrams; stable and unstable equilibrium',
  ],
})
