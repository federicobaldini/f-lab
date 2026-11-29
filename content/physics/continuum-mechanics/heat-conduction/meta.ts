import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Heat Conduction in Continua',
  summary: 'The heat transport equation with advection and internal sources, and geotherms.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['physics/continuum-mechanics/stress', 'physics/thermodynamics/heat-transfer'],
  tags: ['heat equation', 'advection', 'geotherm', 'radiogenic heat'],
  outline: [
    'Heat transport equation (Eulerian form)',
    'Radiogenic heat; continental and oceanic geotherms',
  ],
})
