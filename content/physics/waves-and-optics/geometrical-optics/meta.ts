import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Geometrical Optics',
  summary: 'Rays, mirrors and refracting surfaces in the paraxial approximation, thin lenses, magnification and aberrations.',
  level: 'undergraduate',
  status: 'planned',
  order: 9,
  prerequisites: ['physics/waves-and-optics/reflection-and-refraction'],
  tags: ['geometrical optics', 'thin lens', 'mirror', 'paraxial approximation', 'aberration'],
  outline: [
    'Rays; stigmatism; paraxial approximation',
    'Spherical mirrors and refracting surfaces',
    'Thin lens equation; magnification; aberrations',
  ],
})
