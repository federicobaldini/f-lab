import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'One-Degree-of-Freedom Systems',
  summary: 'Determinism and the Galilean group, conservative one-dimensional motion, phase portraits and periods.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['physics/classical-mechanics/work-and-energy', 'math/differential-equations/stability'],
  tags: ['phase portrait', 'determinism', 'Galilean group', 'period'],
  outline: [
    'Galilean group and the form of Newton’s equations',
    'Energy conservation and phase portraits',
    'Period of oscillation; separatrices; the pendulum',
  ],
})
