import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Kinematic Pairs and Mobility',
  summary: 'Kinematic pairs and chains, degrees of freedom and the Grübler–Kutzbach formula.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['physics/classical-mechanics/rigid-bodies'],
  tags: ['kinematic pair', 'degrees of freedom', 'Grübler formula', 'kinematic chain'],
  outline: [
    'Pairs: revolute, prismatic, helical, spherical',
    'Chains and mechanisms',
    'Grübler–Kutzbach mobility',
  ],
})
