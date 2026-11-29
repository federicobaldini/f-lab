import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Gravity and the Shape of the Earth',
  summary: 'Multipole expansion of the gravity field, moments of inertia, gravity anomalies, isostasy and lithospheric flexure.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['physics/classical-mechanics/gravitation', 'physics/electromagnetism/dipoles'],
  tags: ['geoid', 'gravity anomaly', 'isostasy', 'flexure'],
  outline: [
    'Gravity field and its multipoles; moments of inertia',
    'Shape of the Earth; gravity anomalies',
    'Isostasy; flexure of the lithosphere',
  ],
})
