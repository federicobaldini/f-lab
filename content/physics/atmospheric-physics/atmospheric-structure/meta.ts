import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Structure of the Atmosphere',
  summary: 'Composition, mean temperature profile, layers, zonal-mean temperature and wind, and observing systems.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['physics/continuum-mechanics/hydrostatics'],
  tags: ['atmosphere', 'troposphere', 'temperature profile', 'remote sensing'],
  outline: [
    'Composition and mean molecular weight',
    'Vertical temperature profile and layers',
    'Observing systems: in situ and remote sensing',
  ],
})
