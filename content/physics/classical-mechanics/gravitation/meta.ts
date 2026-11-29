import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Gravitation and Kepler’s Laws',
  summary: 'Newton’s law of gravitation, the two-body problem, effective potential and conic orbits.',
  level: 'undergraduate',
  status: 'planned',
  order: 9,
  prerequisites: ['physics/classical-mechanics/systems-of-particles'],
  tags: ['gravitation', 'Kepler laws', 'two-body problem', 'reduced mass', 'effective potential'],
  outline: [
    'Universal gravitation; inertial vs gravitational mass; Cavendish',
    'Two-body problem; reduced mass; central forces',
    'Effective potential; conic orbits and their eccentricity',
  ],
})
