import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Plane Waves, Polarisation and Interfaces',
  summary: 'TEM plane waves in lossy media, polarisation, reflection and transmission at interfaces, and total reflection.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['engineering/electromagnetic-engineering/phasor-maxwell', 'physics/waves-and-optics/reflection-and-refraction'],
  tags: ['plane wave', 'skin depth', 'polarisation', 'reflection coefficient'],
  outline: [
    'Plane waves in lossy media; skin depth',
    'Polarisation',
    'Reflection, refraction, total reflection',
  ],
})
