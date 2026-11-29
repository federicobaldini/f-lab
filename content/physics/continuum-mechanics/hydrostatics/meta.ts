import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Hydrostatics',
  summary: 'Pressure in fluids at rest, Archimedes’ principle, compressible equilibrium and the adiabatic gradient.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['physics/continuum-mechanics/stress', 'physics/thermodynamics/first-law'],
  tags: ['hydrostatics', 'Archimedes principle', 'pressure', 'adiabatic lapse rate', 'buoyancy'],
  outline: [
    'Hydrostatic equilibrium; Archimedes; communicating vessels',
    'Compressible fluids; adiabatic gradient',
    'Gravitational stability; potential temperature',
  ],
})
