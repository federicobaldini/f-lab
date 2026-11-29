import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Laser Cooling and Trapping',
  summary: 'Doppler cooling and its limit, sub-Doppler cooling, ion traps, magneto-optical, magnetic and optical traps.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['physics/quantum-optics/bloch-equations'],
  tags: ['laser cooling', 'Doppler limit', 'magneto-optical trap', 'Paul trap', 'optical lattice'],
  outline: [
    'Radiation pressure; Doppler cooling and limit',
    'Paul and Penning ion traps',
    'MOT, magnetic and optical traps; optical lattices',
  ],
})
