import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Motion in a Central Field',
  summary: 'Conservation of angular momentum, the effective potential, Binet’s equation and closed orbits (Bertrand).',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['physics/analytical-mechanics/one-degree-of-freedom', 'physics/classical-mechanics/gravitation'],
  tags: ['central force', 'Binet equation', 'Bertrand theorem', 'Kepler problem'],
  outline: [
    'Reduction to one degree of freedom',
    'Orbit equation; Kepler problem',
    'Bertrand’s theorem (statement); precession of orbits',
  ],
})
