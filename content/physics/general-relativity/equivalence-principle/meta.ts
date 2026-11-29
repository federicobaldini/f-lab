import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Equivalence Principle',
  summary: 'Inertial and gravitational mass, free fall, local inertial frames and gravitational redshift.',
  level: 'graduate',
  status: 'planned',
  order: 1,
  prerequisites: ['physics/special-relativity/accelerated-motion', 'physics/classical-mechanics/gravitation'],
  tags: ['equivalence principle', 'free fall', 'gravitational redshift', 'local inertial frame'],
  outline: [
    'Weak and Einstein equivalence principles',
    'Local inertial frames',
    'Gravitational redshift',
  ],
})
