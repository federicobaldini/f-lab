import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Wind, Geothermal and Biological Sources',
  summary: 'Wind turbines and the Betz limit, geothermal energy and biomass.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['physics/energy-physics/energy-scales', 'physics/continuum-mechanics/ideal-fluids'],
  tags: ['wind energy', 'Betz limit', 'geothermal energy', 'biomass'],
  outline: [
    'Wind power and the Betz limit',
    'Geothermal energy',
    'Energy from biological sources',
  ],
})
