import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Statics',
  summary: 'Equilibrium of particles and rigid bodies: resultant force and moment, centre of gravity, and constraint reactions.',
  level: 'undergraduate',
  status: 'planned',
  order: 11,
  prerequisites: ['physics/classical-mechanics/rigid-bodies'],
  tags: ['statics', 'equilibrium', 'torque', 'centre of gravity', 'couple'],
  outline: [
    'Applied vectors, resultant and moment; couples; equivalent systems',
    'Cardinal equations of statics; centre of gravity',
    'Constraint reactions and friction thresholds',
  ],
})
