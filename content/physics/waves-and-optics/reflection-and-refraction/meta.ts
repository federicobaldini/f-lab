import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Reflection and Refraction',
  summary: 'Refractive index, Snell’s law, Fresnel equations, Brewster angle, total internal reflection and evanescent waves.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['physics/waves-and-optics/electromagnetic-waves'],
  tags: ['Snell law', 'Fresnel equations', 'Brewster angle', 'total internal reflection', 'refractive index'],
  outline: [
    'Dielectric dispersion and absorption; complex refractive index',
    'Snell’s law and Fermat’s principle',
    'Fresnel equations; Brewster angle; total internal reflection',
  ],
})
