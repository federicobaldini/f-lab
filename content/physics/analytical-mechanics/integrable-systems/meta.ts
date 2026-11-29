import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Integrable Systems',
  summary: 'First integrals in involution, action–angle variables and the Liouville–Arnold theorem.',
  level: 'undergraduate',
  status: 'planned',
  order: 10,
  prerequisites: ['physics/analytical-mechanics/canonical-transformations'],
  tags: ['integrable system', 'action-angle variables', 'Liouville-Arnold', 'invariant tori'],
  outline: [
    'First integrals in involution',
    'Liouville–Arnold theorem (statement); invariant tori',
    'Action–angle variables; outlook on chaos and KAM',
  ],
})
