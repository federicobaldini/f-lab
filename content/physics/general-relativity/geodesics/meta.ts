import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Geodesic Motion',
  summary: 'Free test particles follow geodesics; the Newtonian limit of the geodesic equation.',
  level: 'graduate',
  status: 'planned',
  order: 2,
  prerequisites: ['physics/general-relativity/equivalence-principle', 'math/differential-geometry/covariant-derivative'],
  tags: ['geodesic', 'test particle', 'Newtonian limit'],
  outline: [
    'Geodesic equation from the action',
    'Newtonian limit: g₀₀ and the potential',
  ],
})
