import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Schrödinger Equation',
  summary: 'From the wave equation and Hamilton–Jacobi to Schrödinger, the probabilistic interpretation, stationary states and time evolution.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['physics/quantum-mechanics/old-quantum-theory', 'physics/analytical-mechanics/canonical-transformations'],
  tags: ['Schrödinger equation', 'wave function', 'Born rule', 'stationary state'],
  outline: [
    'Geometrical optics ↔ Hamilton–Jacobi; semiclassical limit',
    'Born rule; probability current',
    'Stationary states and time evolution',
  ],
})
