import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Thermodynamics of Dry and Moist Air',
  summary: 'Potential and equivalent potential temperature, moist adiabats, static stability, CAPE and thermodynamic diagrams.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['physics/atmospheric-physics/atmospheric-structure', 'physics/thermodynamics/phase-transitions'],
  tags: ['potential temperature', 'moist adiabat', 'CAPE', 'static stability', 'lapse rate'],
  outline: [
    'Dry adiabatic processes; potential temperature',
    'Moist air; saturation; equivalent potential temperature',
    'Static stability; CAPE; thermodynamic diagrams',
  ],
})
