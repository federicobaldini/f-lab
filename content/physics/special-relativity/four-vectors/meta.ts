import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Four-Vectors and the Lorentz Group',
  summary: 'Index notation, the Minkowski metric, four-velocity, four-acceleration, four-momentum and the Lorentz group.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['physics/special-relativity/minkowski-spacetime', 'math/linear-algebra/linear-maps'],
  tags: ['four-vector', 'Lorentz group', 'four-momentum', 'Minkowski metric', 'proper time'],
  outline: [
    'Covariant and contravariant components',
    'Four-velocity, four-acceleration, proper time',
    'Lorentz group; boosts and rotations',
  ],
})
