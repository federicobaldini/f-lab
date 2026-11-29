import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Internal Actions',
  summary: 'Axial force, shear and bending moment diagrams, and the equilibrium equations of plane beams.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['engineering/structural-mechanics/beam-statics'],
  tags: ['shear force', 'bending moment', 'internal actions', 'bending moment diagram'],
  outline: [
    'Definition of N, T, M',
    'Differential equilibrium equations',
    'Diagrams; figure: moment diagram of a loaded beam',
  ],
})
